"""Meldet geänderte Seiten per IndexNow an Bing, Yandex, Seznam & Co. (Google nutzt IndexNow nicht).

Aufruf: python3 tools/indexnow.py <geänderte Dateien …>
Der Schlüssel liegt als <schlüssel>.txt im Hauptordner der Website; die Suchmaschinen prüfen ihn dort.
Fehler brechen nichts ab – im schlimmsten Fall findet die Suchmaschine die Seite eben später selbst.
"""
import glob, json, os, sys, urllib.request

BASE = "https://www.rate-my-throne.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC = {"index.html": ["/", "/?lang=en"], "karte.html": ["/karte.html"],
          "impressum.html": ["/impressum.html", "/impressum.html?lang=en"],
          "datenschutz.html": ["/datenschutz.html", "/datenschutz.html?lang=en"]}

def key():
    for f in glob.glob(os.path.join(ROOT, "*.txt")):
        name = os.path.basename(f)[:-4]
        if len(name) == 32 and all(c in "0123456789abcdef" for c in name):
            return name
    sys.exit("kein IndexNow-Schlüssel gefunden")

def urls(files):
    out = []
    for f in files:
        f = f.strip().lstrip("./")
        if f in STATIC:
            out += STATIC[f]
        elif f.startswith(("toiletten/", "toilets/")) and f.endswith(".html"):
            out.append("/" + (f[:-len("index.html")] if f.endswith("/index.html") else f))
    return sorted({BASE + u for u in out})

def main():
    todo = urls(sys.argv[1:])
    if not todo:
        print("IndexNow: nichts zu melden"); return
    k = key()
    body = json.dumps({"host": "www.rate-my-throne.com", "key": k, "keyLocation": f"{BASE}/{k}.txt",
                       "urlList": todo[:10000]}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, method="POST",
                                 headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print(f"IndexNow: {len(todo)} Adressen gemeldet, Antwort {r.status}")
    except Exception as e:   # z. B. 422 (Adresse passt nicht) oder 429 (zu oft) – nicht schlimm
        print(f"IndexNow: Meldung fehlgeschlagen ({e}), {len(todo)} Adressen")

if __name__ == "__main__":
    main()
