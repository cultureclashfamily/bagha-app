# Creates App Store version 1.2.0, attaches the newest 1.2.0 build, copies the review details from the
# live version, sets "What's new" and sends it to App Review (manual release).
import json, os, sys, time, urllib.request, urllib.error, jwt
KEY = open(os.environ['ASC_KEY_PATH']).read()
APP, VER = '6850563488', '1.2.0'
NEW = ("Bagha now lives on your Home Screen! Add the new widget to see how he's feeling through the day, keep your streak going "
       "and get a new Sylheti phrase every day. He's on your Lock Screen too. Plus, say each phrase 3 times to really remember it.")
DRY = os.environ.get('DRY') == '1'
def tok():
    return jwt.encode({'iss': os.environ['ASC_ISSUER'], 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'},
                      KEY, algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
def call(path, body=None, method=None):
    req = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'},
                                 method=method or ('POST' if body else 'GET'))
    try:
        with urllib.request.urlopen(req) as r: return json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:
        print('HTTP', e.code, method or ('POST' if body else 'GET'), path, e.read().decode()[:900]); raise
# 1. Newest processed 1.2.0 build
builds = call(f'/v1/builds?filter[app]={APP}&filter[preReleaseVersion.version]={VER}&sort=-uploadedDate&limit=5')['data']
for b in builds: print('build', b['attributes']['version'], b['attributes']['processingState'], b['attributes'].get('usesNonExemptEncryption'))
build = next(b for b in builds if b['attributes']['processingState'] == 'VALID')
print('using build', build['attributes']['version'])
# 2. Versions
vers = call(f'/v1/apps/{APP}/appStoreVersions?limit=10')['data']
for v in vers: print('version', v['attributes']['versionString'], v['attributes']['appStoreState'])
live = next(v for v in vers if v['attributes']['versionString'] != VER and v['attributes']['appStoreState'] in ('READY_FOR_SALE', 'READY_FOR_DISTRIBUTION', 'PENDING_DEVELOPER_RELEASE'))
rd = call(f"/v1/appStoreVersions/{live['id']}/appStoreReviewDetail").get('data')
print('review detail from', live['attributes']['versionString'], {k: (v if k not in ('demoAccountPassword',) else '***') for k, v in (rd or {}).get('attributes', {}).items()})
if DRY: sys.exit(0)
new = next((v for v in vers if v['attributes']['versionString'] == VER), None)
if not new:
    new = call('/v1/appStoreVersions', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VER, 'releaseType': 'MANUAL'},
               'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
    print('created version', new['id'])
# 3. Build, encryption answer
if build['attributes'].get('usesNonExemptEncryption') is None:
    call(f"/v1/builds/{build['id']}", {'data': {'type': 'builds', 'id': build['id'], 'attributes': {'usesNonExemptEncryption': False}}}, 'PATCH')
call(f"/v1/appStoreVersions/{new['id']}", {'data': {'type': 'appStoreVersions', 'id': new['id'], 'attributes': {'releaseType': 'MANUAL'},
     'relationships': {'build': {'data': {'type': 'builds', 'id': build['id']}}}}}, 'PATCH')
print('build attached')
# 4. What's new, every language
for loc in call(f"/v1/appStoreVersions/{new['id']}/appStoreVersionLocalizations")['data']:
    call(f"/v1/appStoreVersionLocalizations/{loc['id']}", {'data': {'type': 'appStoreVersionLocalizations', 'id': loc['id'], 'attributes': {'whatsNew': NEW}}}, 'PATCH')
    print('whatsNew set', loc['attributes']['locale'])
# 5. Review details (contact, notes, reviewer sign-in) copied from the live version
if rd:
    a = {k: v for k, v in rd['attributes'].items() if v is not None}
    have = call(f"/v1/appStoreVersions/{new['id']}/appStoreReviewDetail").get('data')
    if have: call(f"/v1/appStoreReviewDetails/{have['id']}", {'data': {'type': 'appStoreReviewDetails', 'id': have['id'], 'attributes': a}}, 'PATCH')
    else: call('/v1/appStoreReviewDetails', {'data': {'type': 'appStoreReviewDetails', 'attributes': a, 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': new['id']}}}}})
    print('review details copied')
# 6. Submit
sub = call('/v1/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
call('/v1/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sub['id']}}, 'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': new['id']}}}}})
r = call(f"/v1/reviewSubmissions/{sub['id']}", {'data': {'type': 'reviewSubmissions', 'id': sub['id'], 'attributes': {'submitted': True}}}, 'PATCH')
print('SUBMITTED', r['data']['attributes'].get('state'))
