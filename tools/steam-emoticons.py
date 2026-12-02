# Fetches Steam emoticons (Steam's own and a set of popular games') from the Steam Points Shop and saves them as WebP
# in public/emoticons/, with public/emoticons/index.json listing them. StaticDelivr won't serve .png, hence WebP.
# Run: python3 tools/steam-emoticons.py
import json, os, urllib.request, urllib.parse, concurrent.futures, io
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'emoticons')
API = 'https://api.steampowered.com/ILoyaltyRewardsService/QueryRewardItems/v1/'
GAMES = {
    'Steam': None, 'Counter-Strike': 730, 'Team Fortress 2': 440, 'Dota 2': 570, 'Portal 2': 620, 'Portal': 400,
    'Half-Life 2': 220, "Garry's Mod": 4000, 'Left 4 Dead 2': 550, 'Terraria': 105600, 'Stardew Valley': 413150,
    'Hollow Knight': 367520, 'Hades': 1145360, 'Rust': 252490, 'Among Us': 945360, 'Undertale': 391540,
    'Celeste': 504230, 'Deep Rock Galactic': 548430, 'Phasmophobia': 739630, 'Rocket League': 252950,
    'Factorio': 427520, 'RimWorld': 294100, 'Warframe': 230410, 'Dead by Daylight': 381210, 'Valheim': 892970,
    'Euro Truck Simulator 2': 227300, 'Payday 2': 218620, 'Borderlands 2': 49520, 'Cuphead': 268910,
    'Slay the Spire': 646570, 'Risk of Rain 2': 632360, 'Lethal Company': 1966720, 'Hollow Knight: Silksong': 1030300,
}

def query(params):
    url = API + '?' + urllib.parse.urlencode(params, doseq=True)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return json.load(urllib.request.urlopen(req, timeout=30))['response']

def all_items(params, limit=400):
    out, cursor = [], None
    while len(out) < limit:
        p = dict(params, count=100, language='english', **{'community_item_classes[0]': 4})
        if cursor:
            p['cursor'] = cursor
        r = query(p)
        out += r.get('definitions', [])
        cursor = r.get('next_cursor')
        if not cursor or not r.get('definitions'):
            break
    return out

# Steam's own emoticons. The classics (steamhappy and friends) aren't in the shop: they're added by hand from
# https://community.steamstatic.com/economy/emoticonlarge/<name>.
STEAM = ['steamdance', 'steamdeadpan', 'steamhearteyes', 'steamlaughcry', 'steamsunny', 'SteamHammerSmile', 'SteamHammerLaugh', 'SteamHammerSad', 'SteamHammerAngry', 'SteamHammerPretty', 'SteamHammerSpeechless']
picked = {}
steam = all_items({'search_term': 'steam'}) + all_items({'appids[0]': 1263950})
for d in steam:
    n = d['community_item_data']['item_name'].strip(':')
    if n in STEAM:
        picked.setdefault(n, ('Steam', d))
for game, app in GAMES.items():
    if app is None:
        continue
    for d in all_items({'appids[0]': app}, limit=60)[:24]:
        picked.setdefault(d['community_item_data']['item_name'].strip(':'), (game, d))

os.makedirs(OUT, exist_ok=True)
def save(item):
    name, (game, d) = item
    img = d['community_item_data'].get('item_image_large') or d['community_item_data'].get('item_image_small')
    if not img:
        return None
    url = f"https://cdn.akamai.steamstatic.com/steamcommunity/public/images/items/{d['appid']}/{img}"
    try:
        b = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read()
        im = Image.open(io.BytesIO(b)).convert('RGBA')
        im.thumbnail((64, 64))
        im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=90, method=6)
        return {'name': name, 'game': game}
    except Exception:
        return None

with concurrent.futures.ThreadPoolExecutor(12) as ex:
    got = [x for x in ex.map(save, sorted(picked.items(), key=lambda kv: (kv[1][0] != 'Steam', kv[1][0], kv[0].lower()))) if x]
json.dump(got, open(os.path.join(OUT, 'index.json'), 'w'), separators=(',', ':'))
print(len(got), 'emoticons from', len({g['game'] for g in got}), 'sets')
