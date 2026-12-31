# @ Author: Ibra Le Jorgo
# @ Email: ibralejorgo@gmail.com
# @ Create Time: Jeudi 31 Décembre 2026 11:45
# @ Description: Fabrique les deux fichiers de police : Andika (SIL, licence OFL) réduite aux lettres latines africaines avec leurs tons. Renommée Lafia Sans, car la licence réserve le nom Andika. Usage : python build-font.py regular.ttf bold.ttf dossier (demande fonttools et brotli).

import sys
from fontTools import subset
from fontTools.ttLib import TTFont
U=[*range(0x20,0x7f),*range(0xa0,0x180),*range(0x180,0x250),0x253,0x254,0x256,0x257,0x25b,0x260,0x263,0x268,0x269,0x26a,0x26f,0x272,0x275,0x283,0x289,0x28a,0x28b,0x292,0x2bc,*range(0x300,0x305),0x306,0x307,0x308,0x30a,0x30b,0x30c,0x30d,0x323,0x327,0x328,0x329,0x330,0x331,*range(0x1e00,0x1f00),*range(0x2010,0x2016),*range(0x2018,0x201f),0x2020,0x2022,0x2026,0x202f,0x2039,0x203a,0x20ac,0x2122,0x2190,0x2192,0x2212]
for src,out,style in ((sys.argv[1],'regular','Regular'),(sys.argv[2],'bold','Bold')):
    f=TTFont(src); print(out,'glyphes source',len(f.getGlyphOrder()))
    o=subset.Options(); o.layout_features=['ccmp','mark','mkmk','kern','liga','locl','calt']; o.name_IDs=['*']; o.hinting=False; o.flavor='woff2'
    s=subset.Subsetter(o); s.populate(unicodes=U); s.subset(f)
    for n in f['name'].names:
        if n.nameID in (1,16): n.string='Lafia Sans'
        elif n.nameID==4: n.string='Lafia Sans '+style
        elif n.nameID==6: n.string='LafiaSans-'+style
        elif n.nameID==3: n.string='LafiaSans-'+style+'-1'
    f.flavor='woff2'; f.save(f'{sys.argv[3]}/lafia-sans-{out}.woff2'); c=f.getBestCmap(); print('absents',[hex(u) for u in U if u not in c and u not in(0x7f,)][:40])
