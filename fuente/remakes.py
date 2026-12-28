"""Mide qué versión de cada tema junta más reproducciones: normal, slowed, super slowed, ultra slowed o sped up.

Uso: guardar en una carpeta las páginas de canciones de Kworb de cada artista
(https://kworb.net/spotify/artist/ID_songs.html) con nombre s_ARTISTA.html y correr
    python3 remakes.py CARPETA
Los números van a la constante RMK de garganta-phonk.html. La medición de diciembre de 2026 usó:
Ariis 09cKncAQn28NqTUORLMwSR, ATLXS 5SCDfg1YoEfI5gFtXqEWah, Dj Samir 6U0dJxYVB41L8WDZ02Nwuk,
INTERWORLD 5hKGLu4Ik88FzWcTPhWNTN, Kordhell 2W6WP4pHQTFlbr2z9S4n54, MXZI 7kk9ucvRJim0NMM89Lml2Y,
Sayfalse 6s4LSwgbzTAfnN6OUfegJB, Scythermane 5dDNNq04RjKXFOADdHd6VX, ZXKAI 5tIkxADHN80ca0K6HCpWIt.
"""
import re,sys,html,glob,collections
W=sys.argv[1];T={}
for f in sorted(glob.glob(W+'/s_*.html')):
    t=open(f,encoding='utf8',errors='replace').read()
    for r in re.findall(r'<tr[^>]*>(.*?)</tr>',t,re.S):
        c=[html.unescape(re.sub('<[^>]+>','',x)).strip() for x in re.findall(r'<td[^>]*>(.*?)</td>',r,re.S)]
        if len(c)==3 and re.fullmatch(r'[\d,]+',c[1]):
            n=c[0].lstrip('* ').strip();v=(int(c[1].replace(',','')),int((c[2] or '0').replace(',','')))
            k=n.lower()
            if k not in T or v[0]>T[k][1]:T[k]=(n,*v)
def ver(n):
    l=n.lower()
    if re.search(r'remix|hardstyle|8d|extended|instrumental|mix\b|edit|tiktok|rock|vocal|acapella|version',l):return 'otro'
    if 'ultra' in l and 'slow' in l or 'mega' in l and 'slow' in l or 'extreme' in l and 'slow' in l:return 'ultra'
    if 'super' in l and 'slow' in l:return 'super'
    if 'slow' in l:return 'slowed'
    if re.search(r'sped|speed',l):return 'sped'
    return 'normal'
def fam(n):
    l=re.split(r'\s+[-–]\s+(?=[^-]*(?:slow|sped|speed))|\s*\((?=[^)]*(?:slow|sped|speed))',n.lower())[0]
    return re.sub(r'[^\wà-ÿ!?]+',' ',l).strip()
F=collections.defaultdict(dict)
for n,s,d in T.values():
    v=ver(n)
    if v!='otro':
        o=F[fam(n)].get(v);F[fam(n)][v]=(s+(o[0] if o else 0),d+(o[1] if o else 0))
G={k:v for k,v in F.items() if 'normal' in v and 'slowed' in v and sum(x[0] for x in v.values())>5e6}
print('temas',len(T),'familias con normal y slowed >5M',len(G))
V=['normal','slowed','super','ultra','sped']
for i,l in((0,'total'),(1,'por dia')):
    w=collections.Counter();sh=collections.defaultdict(list);tot=collections.Counter()
    for v in G.values():
        z=sum(x[i] for x in v.values())
        if not z:continue
        w[max(v,key=lambda q:v[q][i])]+=1
        for q in V:
            if q in v:sh[q].append(v[q][i]/z);tot[q]+=v[q][i]
    s=sum(tot.values());print(l,'gana:',dict(w));print('   suma:',{q:f'{tot[q]/s:.1%}' for q in V});print('   parte media cuando existe:',{q:(f'{sum(sh[q])/len(sh[q]):.1%}',len(sh[q])) for q in V if sh[q]})
for k,v in sorted(G.items(),key=lambda x:-sum(y[0] for y in x[1].values()))[:22]:print(k,{q:(f'{v[q][0]/1e6:.0f}M',v[q][1]) for q in V if q in v})
