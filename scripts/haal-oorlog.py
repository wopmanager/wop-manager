"""Haalt de openbare oorlogsstand en stedenlijst van de spelwebsite (geen login nodig). Schrijft oorlog.js.
Draait automatisch via GitHub Actions (.github/workflows/wop-data.yml) - zelfde logica als Danny's eigen
meekijker/oorlog.py, maar dan eenmalig (geen oneindige lus) en zonder tkinter.
"""
import json
import os
import subprocess
import sys
import time

SITE = 'https://worldofpirates.org'
MAP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UITVOER = os.path.join(MAP, 'oorlog.js')
STEDEN_ELKE = 60 * 60   # stedenlijst is groot (2,5 MB): elk uur


def haal(pad):
    uit = subprocess.run(['curl', '--silent', '--show-error', '--fail', '--max-time', '60', '--compressed',
                          '--user-agent', 'WoP-manager-bot', SITE + pad], capture_output=True)
    if uit.returncode:
        raise OSError(uit.stderr.decode('utf-8', 'replace').strip())
    return uit.stdout.decode('utf-8')


def lees_oud():
    try:
        with open(UITVOER, encoding='utf-8') as f:
            return json.loads(f.read().split('=', 1)[1].strip().rstrip(';'))
    except (OSError, ValueError, IndexError):
        return {}


def steden():
    """Per stad [land, aantal forten] uit de zeekaart van de website."""
    tekst = haal('/weltkarte-en.html')
    begin = tekst.index('[', tekst.index('const CITIES ='))
    lijst = json.JSONDecoder().raw_decode(tekst, begin)[0]
    uit = {s['name']: [int(s['nation']), int(s['forts'])] for s in lijst}
    if len(uit) < 100:
        raise ValueError('stedenlijst is onvolledig')
    return uit


def noteer_wijziging(data, nieuw, nu):
    """Houdt bij wanneer een oorlog begon of stopte: ergens tussen de vorige controle en nu."""
    if 'kriege' not in data:
        return
    oud = {tuple(sorted(k)) for k in data['kriege']}
    straks = {tuple(sorted(k)) for k in nieuw}
    if oud == straks:
        return
    regel = {'van': data.get('gehaald', nu), 'tot': nu,
             'erbij': [list(k) for k in sorted(straks - oud)], 'weg': [list(k) for k in sorted(oud - straks)]}
    data['wijzigingen'] = (data.get('wijzigingen', []) + [regel])[-200:]


def main():
    data = lees_oud()
    kriege = json.loads(haal('/api/status'))['kriege']
    kriege = [[int(a), int(b)] for a, b in kriege]
    nu = int(time.time() * 1000)
    noteer_wijziging(data, kriege, nu)
    data['kriege'] = kriege
    data['gehaald'] = nu
    if time.time() * 1000 - data.get('stedenGehaald', 0) >= STEDEN_ELKE * 1000 - 60000:
        try:
            data['steden'] = steden()
            data['stedenGehaald'] = data['gehaald']
        except Exception as e:                      # oude lijst houden
            print('Stedenlijst ophalen niet gelukt:', e, file=sys.stderr)
    with open(UITVOER, 'w', encoding='utf-8') as f:
        f.write('window.OORLOG = ' + json.dumps(data) + ';\n')
    print('Oorlog bijgewerkt:', len(kriege), 'paren in oorlog')


if __name__ == '__main__':
    main()
