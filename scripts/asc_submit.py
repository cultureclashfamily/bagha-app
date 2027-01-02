# Creates App Store version 1.2.1, attaches the newest 1.2.1 build, copies the review details from the
# live version, sets "What's new" and sends it to App Review (released automatically once approved).
import json, os, sys, time, urllib.request, urllib.error, jwt
KEY = open(os.environ['ASC_KEY_PATH']).read()
APP, VER = '6850563488', '1.2.1'
NEW = ("Learn together as a family! Add everyone who's learning, and each person gets their own pet Bagha. "
       "A quicker start straight into your first lesson, plus brand-new Bagha videos all the way through.")
NOTES = ("Bagha teaches Sylheti (a language spoken in Sylhet, Bangladesh and by the UK Bangladeshi community).\n"
         "No account or sign-in is needed. Open the app, tap \"Let's go\" and follow the short setup, then the first lesson is free.\n"
         "After the first lesson you can add family members, then the subscription screen appears (Bagha Pro yearly with a 7-day free trial, or monthly). "
         "A subscription or free trial is needed to carry on; the sandbox free trial works for review.\n"
         "A simple sum is shown before purchase as a grown-up check.\n"
         "After the trial starts, each family member you added is set up, then you choose who learns first. Switch person any time from the top right of the home screen.\n"
         "Ask Bagha answers questions about Sylheti words using our own phrase list, with an AI model for words not in the list; answers can be reported in the app.\n"
         "Some later lessons are still being recorded; those phrases show as written text until audio is added.")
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
    new = call('/v1/appStoreVersions', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VER, 'releaseType': 'AFTER_APPROVAL'},
               'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
    print('created version', new['id'])
# 3. Build, encryption answer
if build['attributes'].get('usesNonExemptEncryption') is None:
    call(f"/v1/builds/{build['id']}", {'data': {'type': 'builds', 'id': build['id'], 'attributes': {'usesNonExemptEncryption': False}}}, 'PATCH')
call(f"/v1/appStoreVersions/{new['id']}", {'data': {'type': 'appStoreVersions', 'id': new['id'], 'attributes': {'releaseType': 'AFTER_APPROVAL'},
     'relationships': {'build': {'data': {'type': 'builds', 'id': build['id']}}}}}, 'PATCH')
print('build attached')
# 4. What's new, every language
for loc in call(f"/v1/appStoreVersions/{new['id']}/appStoreVersionLocalizations")['data']:
    call(f"/v1/appStoreVersionLocalizations/{loc['id']}", {'data': {'type': 'appStoreVersionLocalizations', 'id': loc['id'], 'attributes': {'whatsNew': NEW}}}, 'PATCH')
    print('whatsNew set', loc['attributes']['locale'])
# 5. Review details (contact, reviewer sign-in) copied from the live version, with up-to-date notes
if rd:
    a = {k: v for k, v in rd['attributes'].items() if v is not None}
    a['notes'] = NOTES
    have = call(f"/v1/appStoreVersions/{new['id']}/appStoreReviewDetail").get('data')
    if have: call(f"/v1/appStoreReviewDetails/{have['id']}", {'data': {'type': 'appStoreReviewDetails', 'id': have['id'], 'attributes': a}}, 'PATCH')
    else: call('/v1/appStoreReviewDetails', {'data': {'type': 'appStoreReviewDetails', 'attributes': a, 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': new['id']}}}}})
    print('review details copied')
# 6. Submit
sub = call('/v1/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
call('/v1/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sub['id']}}, 'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': new['id']}}}}})
r = call(f"/v1/reviewSubmissions/{sub['id']}", {'data': {'type': 'reviewSubmissions', 'id': sub['id'], 'attributes': {'submitted': True}}}, 'PATCH')
print('SUBMITTED', r['data']['attributes'].get('state'))
