# Shows the App Store state of 1.2.0, and releases it to the public only when RELEASE=1 and it is waiting for release.
import json, os, sys, time, urllib.request, urllib.error, jwt
KEY = open(os.environ['ASC_KEY_PATH']).read(); APP, VER = '6850563488', '1.2.0'
def tok():
    return jwt.encode({'iss': os.environ['ASC_ISSUER'], 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'},
                      KEY, algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
def call(path, body=None):
    req = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    try:
        with urllib.request.urlopen(req) as r: return json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e: print('HTTP', e.code, path, e.read().decode()[:600]); raise
vers = call(f'/v1/apps/{APP}/appStoreVersions?limit=10')['data']
for v in vers: print('version', v['attributes']['versionString'], v['attributes']['appStoreState'])
v = next(v for v in vers if v['attributes']['versionString'] == VER)
if os.environ.get('RELEASE') == '1':
    if v['attributes']['appStoreState'] != 'PENDING_DEVELOPER_RELEASE': sys.exit('not waiting for release: ' + v['attributes']['appStoreState'])
    call('/v1/appStoreVersionReleaseRequests', {'data': {'type': 'appStoreVersionReleaseRequests', 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
    print('RELEASED', VER)
