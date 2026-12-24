# Prints the App Store status of Bagha: app version, subscriptions, countries (read only).
import json, os, time, urllib.request, jwt
KEY = open(os.environ['ASC_KEY_PATH']).read()
APP = '6850563488'
def tok():
    return jwt.encode({'iss': os.environ['ASC_ISSUER'], 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'},
                      KEY, algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
def get(path):
    req = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, headers={'Authorization': 'Bearer ' + tok()})
    with urllib.request.urlopen(req) as r: return json.loads(r.read())
for v in get(f'/v1/apps/{APP}/appStoreVersions?limit=5')['data']:
    a = v['attributes']; print('VERSION', a['versionString'], a.get('appStoreState'), a.get('appVersionState'), 'releaseType=', a.get('releaseType'))
for g in get(f'/v1/apps/{APP}/subscriptionGroups')['data']:
    for s in get(f"/v1/subscriptionGroups/{g['id']}/subscriptions")['data']:
        print('SUB', s['attributes']['productId'], s['attributes'].get('state'))
