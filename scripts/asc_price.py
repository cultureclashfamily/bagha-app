# Sets the monthly subscription to £7.99 in the UK, with Apple's matching price in every other country.
# Existing subscribers keep their current price (preserveCurrentPrice), so nobody is asked to accept a rise.
import json, os, sys, time, urllib.request, urllib.error, jwt
KEY = open(os.environ['ASC_KEY_PATH']).read()
APP, PRODUCT, GBP = '6850563488', 'bagha_pro_monthly', '7.99'
DRY = os.environ.get('DRY') == '1'
import datetime
START = (datetime.date.today() + datetime.timedelta(days=1)).isoformat()   # Apple needs a future date for a change
def tok():
    return jwt.encode({'iss': os.environ['ASC_ISSUER'], 'iat': int(time.time()), 'exp': int(time.time()) + 900, 'aud': 'appstoreconnect-v1'},
                      KEY, algorithm='ES256', headers={'kid': os.environ['ASC_KEY_ID'], 'typ': 'JWT'})
def call(path, body=None):
    req = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': 'Bearer ' + tok(), 'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    try:
        with urllib.request.urlopen(req) as r: return json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:
        print('HTTP', e.code, path, e.read().decode()[:400]); raise
sub = None
for g in call(f'/v1/apps/{APP}/subscriptionGroups')['data']:
    for s in call(f"/v1/subscriptionGroups/{g['id']}/subscriptions")['data']:
        if s['attributes']['productId'] == PRODUCT: sub = s['id']
print('subscription', sub)
# Find the UK £7.99 price point
uk, url = None, f'/v1/subscriptions/{sub}/pricePoints?filter[territory]=GBR&limit=200'
while url and not uk:
    r = call(url)
    uk = next((p for p in r['data'] if p['attributes']['customerPrice'] == GBP), None)
    url = r.get('links', {}).get('next', '').replace('https://api.appstoreconnect.apple.com', '') or None
print('UK point', uk['id'], uk['attributes'])
points = [uk]
url = f"/v1/subscriptionPricePoints/{uk['id']}/equalizations?limit=200&include=territory"
while url:
    r = call(url); points += r['data']
    url = r.get('links', {}).get('next', '').replace('https://api.appstoreconnect.apple.com', '') or None
print('territories', len(points))
for p in points:
    if p['id'] != uk['id'] and p['relationships'].get('territory', {}).get('data', {}).get('id') == 'USA': print('USA', p['attributes'])
if DRY: sys.exit(0)
ok = 0
for p in points:
    body = {'data': {'type': 'subscriptionPrices', 'attributes': {'preserveCurrentPrice': True, 'startDate': START},
            'relationships': {'subscription': {'data': {'type': 'subscriptions', 'id': sub}},
                              'subscriptionPricePoint': {'data': {'type': 'subscriptionPricePoints', 'id': p['id']}}}}}
    try: call('/v1/subscriptionPrices', body); ok += 1
    except Exception: pass
print('prices set', ok, 'of', len(points))
