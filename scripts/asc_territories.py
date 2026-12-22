# Makes the app available in extra App Store countries (App Store Connect API).
import json, os, sys, time, urllib.request, jwt
KEY = open(os.environ['ASC_KEY_PATH']).read()
APP = '6850563488'
WANT = set(sys.argv[1].split(','))
def tok():
    return jwt.encode({'iss': os.environ['ASC_ISSUER'], 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'},
                      KEY, algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
def call(method, path, body=None):
    req = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, method=method,
                                 data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as r: return json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:
        print(method, path, e.code, e.read().decode()[:600]); raise
av = call('GET', f'/v1/apps/{APP}/appAvailabilityV2')['data']['id']
items, url = [], f'/v2/appAvailabilities/{av}/territoryAvailabilities?limit=200&include=territory'
while url:
    r = call('GET', url); items += r['data']
    nxt = r.get('links', {}).get('next'); url = nxt.replace('https://api.appstoreconnect.apple.com', '') if nxt else None
for ta in items:
    code = ta['relationships']['territory']['data']['id']
    if code in WANT:
        if ta['attributes'].get('available'): print(code, 'already available'); continue
        call('PATCH', f"/v1/territoryAvailabilities/{ta['id']}", {'data': {'type': 'territoryAvailabilities', 'id': ta['id'], 'attributes': {'available': True}}})
        print(code, 'now available')
print('Available now:', sorted(t['relationships']['territory']['data']['id'] for t in items if t['attributes'].get('available')) , '+ changes above')
