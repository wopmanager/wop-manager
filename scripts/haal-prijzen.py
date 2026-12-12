"""Haalt de stadsprijzen van de spelwebsite (alleen voor ingelogde spelers). Schrijft siteprijzen.js.
Draait automatisch via GitHub Actions (.github/workflows/wop-data.yml), met een inlogbewijs (cookie) dat
Danny zelf af en toe bijwerkt in de repository-secret WOP_COOKIE - zelfde logica als Danny's eigen
meekijker/siteprijzen.py, maar dan eenmalig (geen oneindige lus, geen inlogvenstertje).
"""
import json
import os
import subprocess
import sys
import time

SITE = 'https://worldofpirates.org'
MAP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UITVOER = os.path.join(MAP, 'siteprijzen.js')
COOKIES = os.path.join(MAP, 'cookies.txt')
# volgorde in het logboek
SPEL = ['Food', 'Sugar', 'Tobacco', 'Cotton', 'Coffee', 'Wood', 'Gems', 'Iron', 'Stone', 'Rum', 'Cigars', 'Cloth', 'Luxuries']


class NietIngelogd(Exception):
    pass


def curl(pad):
    uit = subprocess.run(['curl', '--silent', '--show-error', '--max-time', '60', '--compressed',
                          '--user-agent', 'WoP-manager-bot', '--cookie', COOKIES,
                          '--write-out', '\n%{http_code}', SITE + pad], capture_output=True)
    if uit.returncode:
        raise OSError(uit.stderr.decode('utf-8', 'replace').strip())
    tekst, _, status = uit.stdout.decode('utf-8', 'replace').rpartition('\n')
    return int(status), tekst


def ververs():
    status, tekst = curl('/api/stadtpreise')
    if status == 401:
        raise NietIngelogd()
    if status != 200:
        raise OSError(f'site gaf {status}')
    d = json.loads(tekst)
    _, st = curl('/api/status')
    st = json.loads(st)
    plek = {w['key'].capitalize(): i for i, w in enumerate(d['waren'])}
    steden = {}
    for s in d['staedte']:
        goederen = {}
        for g in SPEL:
            kauf, verkauf, bestand = s['preise'][plek[g]]
            goederen[g] = [bestand or 0, kauf or 0, verkauf or 0]     # zoals prijzen.js: [voorraad, koop, verkoop]
        steden[s['name']] = {'land': s['nation'], 'goederen': goederen}
    if len(steden) < 100:
        raise ValueError('prijzenlijst is onvolledig')
    data = {'gehaald': int(time.time() * 1000), 'stand': d.get('zeit'), 'datum': st['datum'], 'tijd': st['zeit'],
            'steden': steden}
    with open(UITVOER, 'w', encoding='utf-8') as f:
        f.write('window.SITEPRIJZEN = ' + json.dumps(data, ensure_ascii=False) + ';\n')
    return data


def main():
    try:
        data = ververs()
    except NietIngelogd:
        print('Niet ingelogd: het inlogbewijs (secret WOP_COOKIE) is verlopen. '
              'Prijzen worden niet bijgewerkt tot Danny opnieuw inlogt en het bewijs bijwerkt.', file=sys.stderr)
        return 1
    print('Prijzen bijgewerkt:', len(data['steden']), 'steden')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
