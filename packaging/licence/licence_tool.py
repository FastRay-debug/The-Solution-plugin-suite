#!/usr/bin/env python3
"""Billet Audio Works licence keys for The Solution - run on Fast Ray's own computer, never on a server you don't control.

  make-keys --out FOLDER        makes a new RSA-2048 key pair. FOLDER/solution_private_key.txt is the PRIVATE key:
                                keep it safe and backed up, never put it in the repo, never e-mail it. The PUBLIC key
                                line is printed: paste it into Source/LicenceKey.h (publicKey = "...") and rebuild.
  sign --key PRIVATE_FILE --licensee "Name" [--id ID] [--edition full] [--expires YYYY-MM-DD]
                                prints a licence key for one customer.
  verify --public "e,n" KEY     checks a key the same way the plug-in does.
  selftest-json                 (used by the test program) a throw-away pair + a signed key, as JSON.

Format (same maths as Source/Business.h): payload = "key=value" lines; signature = RSA over
00 01 FF..FF 00 "BAW1" SHA-256(payload); key = "BAW1-" + base64url(payload) + "." + base64url(signature).
Only the Python standard library is used.
"""
import argparse, base64, datetime, hashlib, json, os, secrets, sys

def _probable_prime(n, rounds=40):
    if n < 4: return n in (2, 3)
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0: return n == p
    d, r = n - 1, 0
    while d % 2 == 0: d //= 2; r += 1
    for _ in range(rounds):
        a = secrets.randbelow(n - 3) + 2
        x = pow(a, d, n)
        if x in (1, n - 1): continue
        for _ in range(r - 1):
            x = pow(x, 2, n)
            if x == n - 1: break
        else: return False
    return True

def _prime(bits):
    while True:
        c = secrets.randbits(bits) | (1 << (bits - 1)) | (1 << (bits - 2)) | 1
        if _probable_prime(c): return c

def make_pair(bits=2048):
    e = 65537
    while True:
        p, q = _prime(bits // 2), _prime(bits // 2)
        if p == q: continue
        phi = (p - 1) * (q - 1)
        if phi % e == 0: continue
        n = p * q
        if n.bit_length() != bits: continue
        d = pow(e, -1, phi)
        return (e, n), (d, n)

def b64u(b): return base64.urlsafe_b64encode(b).decode().rstrip('=')
def unb64u(s): return base64.urlsafe_b64decode(s + '=' * (-len(s) % 4))
def klen(n): return (n.bit_length() + 7) // 8

def signed_value(payload, k):
    digest = hashlib.sha256(payload).digest(); tail = b'BAW1' + digest
    pad = k - 3 - len(tail)
    if pad < 8: raise ValueError('key too small')
    return int.from_bytes(b'\x00\x01' + b'\xff' * pad + b'\x00' + tail, 'big')

def sign(payload_text, priv):
    d, n = priv; k = klen(n); payload = payload_text.encode('utf-8')
    sig = pow(signed_value(payload, k), d, n).to_bytes(k, 'big')
    return 'BAW1-' + b64u(payload) + '.' + b64u(sig)

def verify(key, pub):
    e, n = pub; key = ''.join(key.split())
    if not key.startswith('BAW1-') or '.' not in key: return False, 'not a licence key'
    body = key[5:]; p, s = body.rsplit('.', 1); payload, sig = unb64u(p), unb64u(s)
    k = klen(n)
    if len(sig) != k: return False, 'wrong key length'
    if pow(int.from_bytes(sig, 'big'), e, n) != signed_value(payload, k): return False, 'bad signature'
    return True, payload.decode('utf-8')

def key_str(pair): return '%x,%x' % pair
def parse_key(s): a, b = s.strip().split(','); return int(a, 16), int(b, 16)

def payload_for(licensee, lid, edition, expires):
    issued = datetime.date.today().isoformat()
    lines = ['v=1', 'product=The Solution', 'licensee=' + licensee.replace('\n', ' '), 'id=' + lid, 'edition=' + edition, 'issued=' + issued, 'expires=' + (expires or '')]
    return '\n'.join(lines) + '\n'

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    m = sub.add_parser('make-keys'); m.add_argument('--out', required=True); m.add_argument('--bits', type=int, default=2048)
    s = sub.add_parser('sign'); s.add_argument('--key', required=True); s.add_argument('--licensee', required=True)
    s.add_argument('--id', default=''); s.add_argument('--edition', default='full'); s.add_argument('--expires', default='')
    v = sub.add_parser('verify'); v.add_argument('--public', required=True); v.add_argument('key')
    sub.add_parser('selftest-json')
    a = ap.parse_args()
    if a.cmd == 'make-keys':
        repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        out = os.path.abspath(a.out)
        if out == repo or out.startswith(repo + os.sep): sys.exit('Refusing: --out is inside the repo. Pick a private folder outside it.')
        os.makedirs(out, exist_ok=True)
        pub, priv = make_pair(a.bits)
        f = os.path.join(out, 'solution_private_key.txt')
        if os.path.exists(f): sys.exit('Refusing to overwrite ' + f + ' (keys already made there)')
        with open(f, 'w') as fh: fh.write(key_str(priv) + '\n')
        with open(os.path.join(out, 'solution_public_key.txt'), 'w') as fh: fh.write(key_str(pub) + '\n')
        print('Private key written to', f, '- keep it safe, never commit it.')
        print('Paste this into Source/LicenceKey.h as publicKey:'); print(key_str(pub))
    elif a.cmd == 'sign':
        priv = parse_key(open(a.key).read())
        print(sign(payload_for(a.licensee, a.id or secrets.token_hex(6), a.edition, a.expires), priv))
    elif a.cmd == 'verify':
        ok, info = verify(a.key, parse_key(a.public)); print('VALID' if ok else 'INVALID', '-', info); sys.exit(0 if ok else 1)
    elif a.cmd == 'selftest-json':
        pub, priv = make_pair(1024)
        key = sign(payload_for('Test Studio', 'T-1', 'full', ''), priv)
        print(json.dumps({'public': key_str(pub), 'key': key}))

if __name__ == '__main__': main()
