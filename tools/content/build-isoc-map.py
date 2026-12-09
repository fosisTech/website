"""Builds src/content/isoc-map.json, the point data for the map on /home-2/.

Inputs are two Natural Earth v5.1.2 GeoJSON files (public domain), from
https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson:
ne_10m_admin_0_countries.geojson and ne_10m_populated_places_simple.geojson.

Usage: python3 tools/content/build-isoc-map.py <countries.geojson> <places.geojson>
"""

import base64
import json
import math
import random
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
COUNTRIES = {"GBR", "IRL", "IMN"}
LON0, LAT0 = -4.2, 55.0
KX = math.cos(math.radians(LAT0))
SCALE = 30000

CITIES = {
    "Aberdeen": (57.150, -2.094, "university-of-aberdeen robert-gordon-university-rgu"),
    "Aberystwyth": (52.415, -4.083, "aberystwyth-university"),
    "Bangor": (53.228, -4.129, "bangor-university"),
    "Bath": (51.381, -2.359, "university-of-bath"),
    "Belfast": (54.597, -5.930, "queens-university-belfast ulster-university"),
    "Birmingham": (52.480, -1.898, "aston-university birmingham-city-university islamic-medical-society-birmingham newman-university university-of-birmingham"),
    "Bolton": (53.578, -2.429, "bolton-university"),
    "Bradford": (53.796, -1.759, "university-of-bradford"),
    "Brighton": (50.823, -0.137, "university-of-brighton university-of-sussex"),
    "Bristol": (51.455, -2.588, "university-of-bristol university-of-the-west-of-england-uwe"),
    "Cambridge": (52.205, 0.122, "anglia-ruskin-university cambridge-university"),
    "Canterbury": (51.280, 1.079, "university-of-kent"),
    "Cardiff": (51.482, -3.179, "cardiff-metropolitan-university cardiff-university"),
    "Cheltenham": (51.899, -2.078, "university-of-gloucestershire"),
    "Chester": (53.193, -2.893, "university-of-chester"),
    "Colchester": (51.896, 0.892, "university-of-essex"),
    "Cork": (51.899, -8.470, "university-college-cork-ucc"),
    "Coventry": (52.408, -1.511, "coventry-university warwick-university"),
    "Derby": (52.923, -1.476, "university-of-derby"),
    "Dublin": (53.350, -6.260, "dublin-city-university-dcu royal-college-of-surgeons-in-ireland-rcsi trinity-college-dublin university-college-dublin-ucd"),
    "Dundee": (56.462, -2.971, "abertay-university university-of-dundee"),
    "Durham": (54.776, -1.575, "durham-university"),
    "Edinburgh": (55.953, -3.188, "heriot-watt-university university-of-edinburgh"),
    "Egham": (51.431, -0.552, "royal-holloway"),
    "Exeter": (50.718, -3.534, "university-of-exeter"),
    "Galway": (53.271, -9.057, "university-of-galway"),
    "Glasgow": (55.861, -4.250, "glasgow-caledonian-university strathclyde-university university-of-glasgow"),
    "Guildford": (51.236, -0.570, "university-of-surrey"),
    "Hatfield": (51.763, -0.225, "hertfordshire-university"),
    "High Wycombe": (51.629, -0.748, "bucks-new-university"),
    "Huddersfield": (53.646, -1.785, "university-of-huddersfield"),
    "Hull": (53.746, -0.337, "university-of-hull"),
    "Lancaster": (54.047, -2.801, "lancaster-university"),
    "Leeds": (53.801, -1.549, "leeds-beckett-university leeds-trinity-university university-of-leeds"),
    "Leicester": (52.637, -1.135, "de-montfort-university university-of-leicester"),
    "Lincoln": (53.231, -0.541, "university-of-lincoln"),
    "Liverpool": (53.408, -2.992, "liverpool-john-moores-university university-of-liverpool"),
    "London": (51.507, -0.128, "barts-and-the-london birkbeck brunel-university city-university-of-london goldsmiths imperial-college-london kingston-university kings-college-london london-metropolitan-university london-south-bank-university-lsbu lse middlesex-university queen-mary-university-of-london roehampton-university royal-veterinary-college-rvc soas st-georges-university-of-london ucl university-of-east-london university-of-greenwich university-of-the-arts-london-ual university-of-west-london-uwl university-of-westminster"),
    "Loughborough": (52.772, -1.206, "loughborough-university"),
    "Manchester": (53.481, -2.243, "manchester-metropolitan-university university-of-manchester university-of-salford"),
    "Middlesbrough": (54.574, -1.235, "teesside-university"),
    "Newcastle": (54.978, -1.618, "newcastle-university northumbria-university"),
    "Nottingham": (52.955, -1.150, "nottingham-trent-university university-of-nottingham"),
    "Ormskirk": (53.568, -2.886, "edge-hill-university"),
    "Oxford": (51.752, -1.258, "oxford-university"),
    "Paisley": (55.846, -4.424, "university-of-the-west-of-scotland-uws"),
    "Plymouth": (50.375, -4.143, "university-of-plymouth"),
    "Pontypridd": (51.600, -3.342, "university-of-south-wales-usw"),
    "Portsmouth": (50.820, -1.088, "university-of-portsmouth"),
    "Preston": (53.763, -2.703, "university-of-central-lancashire-uclan"),
    "Reading": (51.454, -0.978, "university-of-reading"),
    "Sheffield": (53.381, -1.470, "sheffield-hallam-university university-of-sheffield"),
    "Southampton": (50.909, -1.404, "solent-university university-of-southampton"),
    "St Andrews": (56.340, -2.796, "university-of-st-andrews"),
    "Stirling": (56.117, -3.937, "university-of-stirling"),
    "Stoke-on-Trent": (53.003, -2.180, "keele-university staffordshire-university"),
    "Sunderland": (54.906, -1.381, "university-of-sunderland"),
    "Swansea": (51.621, -3.944, "swansea-university"),
    "Wolverhampton": (52.587, -2.129, "university-of-wolverhampton"),
    "York": (53.960, -1.087, "university-of-york york-st-john-university"),
}


def project(lon, lat):
    return (lon - LON0) * KX / 8, -(lat - LAT0) / 8


def pack(points):
    values = [round(v * SCALE) for point in points for v in point]
    return base64.b64encode(struct.pack(f"<{len(values)}h", *values)).decode()


def rings_of(feature):
    geometry = feature["geometry"]
    polygons = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
    return [ring for polygon in polygons for ring in polygon]


def spans(rings, lat):
    """Longitude intervals that are land at this latitude (even-odd scanline)."""
    hits = sorted(
        x1 + (lat - y1) / (y2 - y1) * (x2 - x1)
        for ring in rings
        for (x1, y1), (x2, y2) in zip(ring, ring[1:])
        if (y1 > lat) != (y2 > lat)
    )
    return list(zip(hits[::2], hits[1::2]))


def land_grid(rings, step=0.055):
    points = []
    row, lat = 0, 49.8
    while lat < 61:
        lon_step = step / KX
        for start, end in spans(rings, lat):
            offset = (row % 2) / 2
            k = math.ceil((start - LON0) / lon_step - offset)
            while (lon := LON0 + (k + offset) * lon_step) <= end:
                points.append(project(lon, lat))
                k += 1
        row, lat = row + 1, lat + step * 0.87
    return points


def lights(places, rings, rng):
    """Decorative night lights: clusters around real towns, sized by population."""

    def on_land(lon, lat):
        return any(start <= lon <= end for start, end in spans(rings, lat))

    def cluster(lon, lat, count, radius):
        made = []
        for _ in range(count * 2):
            if len(made) == count:
                break
            x, y = lon + rng.gauss(0, radius) / KX, lat + rng.gauss(0, radius)
            if on_land(x, y):
                made.append(project(x, y))
        return made

    points = []
    for feature in places:
        if feature["properties"]["adm0_a3"] not in COUNTRIES:
            continue
        lon, lat = feature["geometry"]["coordinates"]
        population = max(feature["properties"]["pop_max"], 5000)
        count = min(900, int(math.sqrt(population) / 4))
        points += cluster(lon, lat, count, 0.025 + math.sqrt(population) / 28000)
    for lat, lon, slugs in CITIES.values():
        points += cluster(lon, lat, 45 + 8 * len(slugs.split()), 0.05)
    return points


def match_slugs(slugs):
    """Maps each short key above to exactly one ISoc slug, and checks every ISoc is placed once."""
    isocs = [isoc["slug"] for isoc in json.loads((ROOT / "src/content/isocs.json").read_text())]
    placed = {}
    cities = {}
    for name, (_, _, keys) in slugs.items():
        cities[name] = []
        for key in keys.split():
            found = [s for s in isocs if s == key or s == f"{key}-islamic-society"] or [
                s for s in isocs if s.startswith(f"{key}-")
            ]
            if len(found) != 1 or found[0] in placed:
                sys.exit(f"{name}: key {key!r} matched {found}")
            placed[found[0]] = name
            cities[name].append(found[0])
    if missing := set(isocs) - set(placed):
        sys.exit(f"ISocs without a city: {sorted(missing)}")
    return cities


def main():
    countries_path, places_path = sys.argv[1:3]
    countries = json.loads(Path(countries_path).read_text())["features"]
    places = json.loads(Path(places_path).read_text())["features"]
    rings = [ring for f in countries if f["properties"]["ADM0_A3"] in COUNTRIES for ring in rings_of(f)]
    rng = random.Random(1963)
    cities = match_slugs(CITIES)

    land = land_grid(rings)
    glow = lights(places, rings, rng)
    output = {
        "scale": SCALE,
        "land": pack(land),
        "lights": pack(glow),
        "cities": [
            {
                "name": name,
                "x": round(project(lon, lat)[0], 5),
                "z": round(project(lon, lat)[1], 5),
                "isocs": cities[name],
            }
            for name, (lat, lon, _) in CITIES.items()
        ],
    }
    target = ROOT / "src/content/isoc-map.json"
    target.write_text(json.dumps(output, separators=(",", ":")) + "\n")
    print(f"{len(land)} land, {len(glow)} lights, {len(output['cities'])} cities, {target.stat().st_size} bytes")


if __name__ == "__main__":
    main()
