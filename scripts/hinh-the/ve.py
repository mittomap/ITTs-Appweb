#!/usr/bin/env python3
"""Vẽ hình thẻ từ (flashcard) cho bài tự soạn: python3 scripts/hinh-the/ve.py <thư mục ra>
Mỗi hình là một dòng H['ten'] = V(...) (cặp trái nghĩa thêm ,1 ở cuối để có vạch chia đôi). Ra ten.svg và ten.webp 960x720.
Kiểu hình, màu, cách gắn vào thẻ: docs/06, mục "Hình thẻ từ". full-empty, old-new là hình OLMS đảo hai nửa, không vẽ ở đây."""
import os, subprocess, sys
R,G,S,Y,N='#E0443A','#5DBB7B','#90D3F3','#F4C542','#2B3A5C'
SK,HA,OR,PU,GR,W,LB='#F4C9A2','#2B2D35','#F29A3A','#9B7FC7','#B9B9B9','#FFFFFF','#DDF3FB'
BR,DB='#C68B55','#A8713D'
def r(x,y,w,h,f,q=0,e=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{q}" fill="{f}" {e}/>'
def c(x,y,q,f,e=''):return f'<circle cx="{x}" cy="{y}" r="{q}" fill="{f}" {e}/>'
def el(x,y,a,b,f):return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}"/>'
def p(d,f='none',s='none',w=0,e=''):return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {e}/>'
def t(x,y,z,s,f):return f'<text x="{x}" y="{y}" font-family="Liberation Sans,Arial" font-weight="700" font-size="{z}" text-anchor="middle" fill="{f}">{s}</text>'
def g(x,y,k,s,rot=0):return f'<g transform="translate({x} {y}) scale({k}) rotate({rot})">{s}</g>'
def sao(x,y,q=30):return p(f'M{x} {y-q}Q{x+q*.18} {y-q*.18} {x+q} {y}Q{x+q*.18} {y+q*.18} {x} {y+q}Q{x-q*.18} {y+q*.18} {x-q} {y}Q{x-q*.18} {y-q*.18} {x} {y-q}Z',Y)
bong=el(480,640,360,28,'#EFE6E5')
vach=p('M480 130V600',s='#DAD9D5',w=5)
def mat(m='cuoi',toc='nam',mau=HA):
    s=''
    if toc=='nu':s+=p('M-58 -10C-72 -92 72 -92 58 -10L66 62Q64 82 44 74L-44 74Q-64 82 -66 62Z',mau)
    s+=c(0,0,57,SK)
    if toc!='hoi':s+=p('M-59 -8C-62 -100 62 -100 59 -8C46 -40 26 -50 0 -50C-26 -50 -46 -40 -59 -8Z',mau)
    else:s+=p('M-60 4C-68 -28 -50 -40 -46 -34C-50 -14 -52 -2 -60 4ZM60 4C68 -28 50 -40 46 -34C50 -14 52 -2 60 4Z',mau)
    s+=c(-20,3,6.5,'#222')+c(20,3,6.5,'#222')+c(-35,21,9,'#F3AE9E')+c(35,21,9,'#F3AE9E')
    s+={'cuoi':p('M-14 24Q0 40 14 24',s='#9C4436',w=5),'buon':p('M-13 35Q0 21 13 35',s='#9C4436',w=5),'to':p('M-21 21H21C20 54 -20 54 -21 21Z','#9C4436')+r(-15,21,30,6,W,2)}[m]
    return s
def ng(x,y,k,ao=R,m='cuoi',toc='nam',mau=HA,tay='xuoi',quan=N,them=''):
    # gốc (0,0) là tâm đầu; chân ở y=330
    s=r(-55,205,49,115,quan,18)+r(6,205,49,115,quan,18)+el(-31,331,37,15,'#333')+el(31,331,37,15,'#333')
    A={'xuoi':p('M-50 82Q-78 130 -72 188',s=ao,w=32)+c(-72,196,18,SK)+p('M50 82Q78 130 72 188',s=ao,w=32)+c(72,196,18,SK),
       'len':p('M-48 86Q-84 30 -98 -40',s=ao,w=32)+c(-99,-56,20,SK)+p('M48 86Q84 30 98 -40',s=ao,w=32)+c(99,-56,20,SK),
       'phai':p('M-50 82Q-78 130 -72 188',s=ao,w=32)+c(-72,196,18,SK)+p('M48 86L112 84',s=ao,w=32)+c(128,84,19,SK),
       'chi':p('M-50 82Q-78 130 -72 188',s=ao,w=32)+c(-72,196,18,SK)+p('M48 90Q84 60 92 6',s=ao,w=32)+c(93,-8,19,SK)}[tay]
    s+=A+r(-63,50,126,182,ao,46)+mat(m,toc,mau)+them
    return g(x,y,k,s)
def V(b,cap=False):return f'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="720" viewBox="0 0 960 720"><rect width="960" height="720" fill="#fff"/>{bong}{vach if cap else ""}{b}</svg>'
def aothun(x,y,k,f,them=''):return g(x,y,k,p('M-45 -90L-120 -50L-95 15L-62 0V110H62V0L95 15L120 -50L45 -90Q0 -55 -45 -90Z',f)+them)
def balo(x,y,k,f,phu):return g(x,y,k,p('M-45 -120C-45 -175 45 -175 45 -120',s=N,w=16)+r(-105,-130,210,250,f,60)+r(-70,0,140,95,phu,22)+r(-14,28,28,14,Y,6)+p('M-72 -40H72',s=N,w=8))
def dt(x,y,k):return g(x,y,k,r(-70,-130,140,260,N,24)+r(-56,-104,112,200,S,8)+c(0,113,9,W))
def cot(x,y,k,f):return g(x,y,k,f)
H={}
tron=lambda x,y:r(x,y,44,110,'#EDB83A',8,'stroke="#D79F24" stroke-width="4"')
H['so-22']=V(r(302,111,356,336,W,44,f'stroke="{G}" stroke-width="13"')+t(480,360,215,'22',G)+tron(385,490)+tron(439,490)+c(520,575,21,OR)+c(572,575,21,OR))
# cờ Anh
uk=r(160,170,360,220,'#1F3A7A')+'<clipPath id="k"><rect x="160" y="170" width="360" height="220"/></clipPath><g clip-path="url(#k)">'+p('M160 170L520 390M520 170L160 390',s=W,w=44)+p('M160 170L520 390M520 170L160 390',s='#CF2B37',w=16)+p('M340 170V390M160 280H520',s=W,w=74)+p('M340 170V390M160 280H520',s='#CF2B37',w=44)+'</g>'+r(160,170,360,220,'none',0,'stroke="#C9C9C9" stroke-width="4"')
H['uk']=V(p('M144 150V574',s='#777',w=12)+c(144,144,12,Y)+uk+r(690,300,96,320,'#DDB57A')+r(678,296,120,20,DB)+r(678,420,120,14,DB)+p('M678 296L738 180L798 296Z',N)+c(738,362,40,W,f'stroke="{N}" stroke-width="7"')+p('M738 362V338M738 362L756 370',s=N,w=6)+p('M716 456V596M738 456V596M760 456V596',s='#C4985A',w=7))
H['bag']=V(p('M370 250C370 110 590 110 590 250',s='#A9342C',w=24)+p('M280 240H680L720 580Q722 612 690 612H270Q238 612 240 580Z',R)+p('M280 240H680L686 290H274Z','#C93A31')+c(370,265,13,Y)+c(590,265,13,Y)+r(360,390,240,140,'#EC6A60',22)+p('M360 430H600',s='#C93A31',w=8)+r(462,418,36,26,Y,8))
H['bank-card']=V(r(210,190,540,340,N,36)+r(210,250,540,62,'#1B2540')+r(262,350,86,64,Y,12)+p('M262 382H348M305 350V414',s='#D79F24',w=5)+r(262,456,70,20,W,8)+r(350,456,70,20,W,8)+r(438,456,70,20,W,8)+p('M640 372Q662 392 640 412M664 358Q700 392 664 426',s=W,w=9)+r(610,452,92,34,Y,17))
o=''.join(r(262+j*76,330+i*62,54,42,(R if (i,j)==(1,3) else '#E9ECEF'),8) for i in range(4) for j in range(6) if not(i==0 and j<1) and not(i==3 and j>3))
H['calendar']=V(r(220,170,520,430,W,30,f'stroke="{N}" stroke-width="10"')+p('M225 292V200Q225 175 250 175H710Q735 175 735 200V292Z',R)+r(330,130,26,86,N,13)+r(604,130,26,86,N,13)+o)
H['coin']=V(c(480,350,200,'#D79F24')+c(480,350,184,Y)+c(480,350,146,'none','stroke="#D79F24" stroke-width="10"')+p('M480 240L508 312L585 316L525 364L545 438L480 396L415 438L435 364L375 316L452 312Z','#D79F24')+p('M345 270Q370 220 418 196',s='#FBE6A0',w=14))
def tai(x,m):return g(x,0,1,f'<g transform="scale({m} 1)">'+p('M-20 250C-20 190 80 180 90 250C96 300 60 330 30 326L24 470Q22 490 4 490Q-16 490 -16 470Z',W,'#AEB4BC',9)+el(62,250,17,28,'#6B7280')+p('M-14 440H22',s='#AEB4BC',w=8)+'</g>')
H['earphones']=V(p('M356 488C356 600 480 540 480 610M604 488C604 600 480 540 480 610M480 604V652',s='#AEB4BC',w=11)+tai(360,1)+tai(600,-1)+r(466,560,28,54,N,10))
H['file']=V(r(300,150,350,430,'#2F6FB5',22)+g(480,365,1,r(-140,-200,300,390,W,10,'stroke="#C9C9C9" stroke-width="5"')+p('M-100 -140H120M-100 -95H120',s=GR,w=12),6)+p('M262 220H560Q580 220 586 240L596 290H690Q714 290 710 314L676 582Q672 606 648 606H290Q266 606 264 582L240 244Q238 220 262 220Z',S)+r(320,360,230,90,W,14)+p('M350 390H520M350 420H470',s=GR,w=11))
H['key']=V(g(480,350,1,c(-170,0,105,Y,'stroke="#D79F24" stroke-width="8"')+c(-195,0,38,W,'stroke="#D79F24" stroke-width="8"')+p('M-70 -24H270L300 0L270 24H230V74H190V24H160V58H120V24H-70Z',Y,'#D79F24',8)+p('M-60 -4H262',s='#FBE6A0',w=8),-24))
H['lamp']=V(p('M330 330L210 600H750L630 330Z','#FFF4CC')+p('M390 150H570L650 340H310Z',R)+p('M345 256H615L650 340H310Z','#C93A31')+el(480,342,60,14,'#FFE27A')+r(466,340,28,230,N,8)+p('M370 612Q370 560 480 560Q590 560 590 612Z',N)+p('M560 342V410',s='#8C93A0',w=6)+c(560,418,11,Y))
H['magazine']=V(g(520,365,1,r(-150,-215,310,430,'#2F9FB0',12),8)+g(470,365,1,r(-160,-220,320,440,PU,12)+r(-160,-220,320,96,R,12)+t(0,-150,58,'SPORTS',W)+c(0,60,104,'#B9A4DB')+g(0,-6,.8,mat('to'))+p('M-90 150Q-90 60 0 60Q90 60 90 150V176H-90Z',Y)+c(74,118,42,W,f'stroke="{N}" stroke-width="6"')+p('M74 98L94 112L86 136H62L54 112Z',N)+r(-140,190,130,14,W,7)))
H['newspaper']=V(g(480,365,1,r(-240,-205,500,410,'#D8D3C6',10,'transform="translate(14 14)"')+r(-250,-215,500,430,'#FAF7EE',10,'stroke="#BDB7A8" stroke-width="6"')+t(0,-138,74,'NEWS',N)+p('M-215 -112H215',s=N,w=8)+r(-215,-84,215,160,S)+p('M-215 76L-150 0L-100 44L-60 10L0 76Z',G)+c(-45,-46,22,Y)+''.join(p(f'M28 {y}H215',s=GR,w=11) for y in(-74,-44,-14,16,46,72))+''.join(p(f'M-215 {y}H-12M28 {y}H{215 if y<170 else 130}',s=GR,w=11) for y in(110,140,170)),-4))
A='';cols=[R,G,Y,PU,OR,'#2F9FB0',N,'#F08BB0',R,G,Y,PU]
for i in range(12):A+=r(382+(i%3)*72,206+(i//3)*78,52,52,cols[i] if cols[i]!=N else '#2F6FB5',13)
H['phone']=V(r(336,110,288,500,N,44)+r(352,150,256,406,LB,12)+r(440,124,80,11,'#5B6A8C',6)+c(480,584,15,'#5B6A8C')+A)
H['photo']=V(g(480,350,1,r(-250,-205,500,420,W,8,'stroke="#C9C9C9" stroke-width="6"')+r(-222,-178,444,300,S)+p('M-222 122V70Q0 20 222 70V122Z',G)+c(165,-125,30,Y)+'<clipPath id="a"><rect x="-222" y="-178" width="444" height="300"/></clipPath><g clip-path="url(#a)">'+ng(-105,-60,.95,R,toc='nu')+ng(105,-65,1,N)+ng(0,12,.72,Y)+'</g>',-5))
H['paper']=V(g(480,360,1,p('M-165 -225H95L165 -155V225H-165Z',W,'#AEB4BC',8)+p('M95 -225V-155H165Z','#E3E7EB','#AEB4BC',8)+''.join(p(f'M-115 {y}H115',s=S,w=8) for y in(-90,-35,20,75,130))+p('M-115 -160H20',s=S,w=8),4))
luoi='M-13 0L-22 -245Q-4 -262 14 -232L20 0Z'
H['scissors']=V(g(480,345,1.05,g(0,0,1,p('M-16 20L-20 -230Q6 -250 18 -210L20 20Z','#C5CBD3','#98A0AB',5)+p('M0 20L10 110',s=R,w=30)+el(20,170,50,66,'none').replace('fill="none"',f'fill="none" stroke="{R}" stroke-width="28"'),-24)+g(0,0,1,p('M16 20L20 -230Q-6 -250 -18 -210L-20 20Z','#DDE1E6','#98A0AB',5)+p('M0 20L-10 110',s=R,w=30)+el(-20,170,50,66,'none').replace('fill="none"',f'fill="none" stroke="{R}" stroke-width="28"'),24)+c(0,8,13,N)))
H['sunglasses']=V(p('M196 300L140 262M764 300L820 262',s=HA,w=24)+p('M440 312Q480 280 520 312',s=HA,w=22)+p('M190 280H446V360Q440 470 326 470Q200 470 190 340Z',HA)+p('M770 280H514V360Q520 470 634 470Q760 470 770 340Z',HA)+p('M240 320L290 400M284 318L330 392M566 320L616 400M610 318L656 392',s='#6B7280',w=13))
# cặp trái nghĩa
ban=''.join([el(-40,30,26,20,'#8A6B45'),el(35,65,32,22,'#8A6B45'),c(30,-25,13,'#8A6B45'),c(-28,85,11,'#8A6B45'),p('M-80 -40L-60 -25',s='#8A6B45',w=12)])
H['clean-dirty']=V(aothun(255,370,1.45,S)+sao(120,210)+sao(390,220,26)+sao(400,500,22)+aothun(705,370,1.45,'#D9CDB2',ban)+p('M590 210q14 -14 0 -30q-14 -14 0 -30M820 210q14 -14 0 -30q-14 -14 0 -30',s='#A08A5E',w=7),1)
def nha(x,y,w,h,f):return r(x,y,w,h,f,6)
H['high-low']=V(p('M70 610L250 170L430 610Z','#8FA3BF')+p('M250 170L304 302L276 284L250 312L222 284L196 302Z',W,'#D5DDE8',3)+p('M250 170V112',s=N,w=7)+p('M250 112L300 130L250 148Z',R)+''.join(r(548+i*68,540,60,30,'#D97A4A',4)+r(530+i*68 if i else 548,576,60,34,'#C9683A',4) for i in range(5))+p('M890 540V610',s='#5DBB7B',w=0),1)
def phong(x,toi):
    f='#2E3550' if toi else '#FFF3C4';s=r(x,170,340,400,f,20)
    s+=p(f'M{x+170} 170V230',s='#777' ,w=6)+p(f'M{x+120} 280Q{x+120} 226 {x+170} 226Q{x+220} 226 {x+220} 280Z','#4B5575' if toi else R)
    if not toi:s+=c(x+170,288,22,Y)+p(f'M{x+110} 330L{x+80} 362M{x+170} 340V384M{x+230} 330L{x+260} 362',s=Y,w=9)
    k='#454E6E' if toi else BR;s+=r(x+70,470,200,18,k,5)+r(x+84,486,16,84,k)+r(x+240,486,16,84,k)
    s+=r(x+150,430,40,42,'#525C80' if toi else S,6)
    if toi:s+=''
    return s
H['light-dark']=V(phong(90,0)+phong(530,1),1)
rau=p('M-34 26Q0 14 34 26Q46 80 0 92Q-46 80 -34 26Z','#D9DCE0')+p('M-13 36Q0 47 13 36',s='#9C4436',w=5)
gay=p('M108 330V150Q108 122 84 128',s=DB,w=13)
H['old-young']=V(ng(250,285,1,'#8FA3BF','cuoi','hoi','#C9CDD2',them=rau+c(-20,3,16,'none',f'stroke="{N}" stroke-width="4"')+c(20,3,16,'none',f'stroke="{N}" stroke-width="4"')+gay)+ng(710,285,1,G,'to',tay='len'),1)
xu=lambda x,y:el(x,y,34,13,'#D79F24')+el(x,y-6,34,13,Y)
tien=''.join(xu(395,612-i*17) for i in range(7))+''.join(xu(110,612-i*17) for i in range(5))
bao=g(0,0,1,'')
H['rich-poor']=V(ng(250,285,1,PU,'to',them=p('M-14 62L14 62L0 84Z',Y)+p('M0 84V140',s=Y,w=12))+tien+sao(120,220)+sao(390,210)+ng(710,285,1,'#B4A083','buon',quan='#7A6A55',them=r(12,150,42,38,'#D3C4A8',5)+p('M-52 214L-94 226L-84 176ZM52 214L94 226L84 176Z',W,'#BDB7A8',4)),1)
def mui(x,y,d,f):return g(x,y,1,f'<g transform="scale({d} 1)">'+p('M-120 -34H20V-92L130 0L20 92V34H-120Z',f)+'</g>')
def bien(x,d,f):return r(x-12,430,24,190,'#8C93A0',6)+r(x-165,190,330,250,f,26)+r(x-151,204,302,222,'none',18,f'stroke="{W}" stroke-width="7"')+mui(x,315,d,W)
H['right-left']=V(bien(250,1,'#2F6FB5')+bien(710,-1,'#2F6FB5'),1)
def bai(x,b,ok):
    s=r(x-150,170,300,350,W,18,'stroke="#C9C9C9" stroke-width="6"')+t(x,290,84,b,N)+p(f'M{x-100} 335H{x+100}',s='#E3E7EB',w=9)
    s+=c(x,430,62,G if ok else R)+(p(f'M{x-28} 432L{x-6} 454L{x+32} 410',s=W,w=16) if ok else p(f'M{x-24} 406L{x+24} 454M{x+24} 406L{x-24} 454',s=W,w=16))
    return s
H['right-wrong']=V(bai(250,'2 + 2 = 4',1).replace('font-size="84"','font-size="58"')+bai(710,'2 + 2 = 5',0).replace('font-size="84"','font-size="58"'),1)
H['safe-dangerous']=V(ng(200,330,.85,Y,'cuoi',them=p('M-64 -14C-70 -100 70 -100 64 -14Z',R)+p('M-70 -14H70',s='#C93A31',w=12))+p('M365 230Q405 224 430 200Q455 224 465 230' ,s='none')+g(375,300,.62,p('M0 -120Q60 -84 110 -84Q116 60 0 124Q-116 60 -110 -84Q-60 -84 0 -120Z',G)+p('M-46 0L-10 36L52 -34',s=W,w=26))+
 p('M700 150L880 460Q890 480 866 480H534Q510 480 520 460Z',Y,N,14,'stroke-linejoin="round"')+r(686,245,28,120,N,14)+c(700,415,18,N)+g(630,566,1,p('M0 54C-44 54 -46 4 -18 -22C-16 -4 -4 -4 -4 -14C-4 -34 2 -44 14 -56C14 -28 44 -14 40 16C38 42 22 54 0 54Z',R)+p('M0 54C-20 54 -20 28 0 10C20 28 20 54 0 54Z',Y))+g(770,566,1,p('M0 54C-44 54 -46 4 -18 -22C-16 -4 -4 -4 -4 -14C-4 -34 2 -44 14 -56C14 -28 44 -14 40 16C38 42 22 54 0 54Z',R)+p('M0 54C-20 54 -20 28 0 10C20 28 20 54 0 54Z',Y)),1)
def tui(x,y,k,f,q):return g(x,y,k,p('M-44 -100C-44 -170 44 -170 44 -100',s=DB,w=15)+p('M-90 -100H90L108 100Q108 120 88 120H-88Q-108 120 -108 100Z',f)+q)
H['same-different']=V(dt(160,350,1)+dt(345,350,1)+p('M236 334H270M236 366H270',s=G,w=12)+tui(600,370,.82,R,c(0,10,30,Y))+g(815,375,.82,p('M-40 -120C-40 -175 40 -175 40 -120',s=N,w=15)+r(-90,-125,180,245,S,56)+r(-58,0,116,84,W,18))+p('M692 334H726M692 366H726M722 316L696 384',s=R,w=10),1)
ta=p('M-190 -92H190',s='#6B7280',w=14)+''.join(r(x,-160,34,136,N,10) for x in(-196,162))+''.join(r(x,-138,24,92,R,8) for x in(-222,198))
H['strong-weak']=V(ng(250,310,.95,R,'to',tay='len',them=ta.replace('-92','-66').replace('y="-160"','y="-134"').replace('y="-138"','y="-112"'))+
 ng(690,310,.95,S,'buon',tay='xuoi',them=p('M-78 -66l-14 -22M-92 -36l-24 -8',s=S,w=9)+p('M78 -66l14 -22M92 -36l24 -8',s=S,w=9))+p('M590 604H790',s='#6B7280',w=14)+r(566,556,36,96,N,10)+r(778,556,36,96,N,10)+r(548,574,22,60,R,7)+r(810,574,22,60,R,7),1)
thuoc=lambda x,a:p(f'M{x} {a}V612M{x-16} {a+18}L{x} {a}L{x+16} {a+18}M{x-16} 594L{x} 612L{x+16} 594',s=R,w=7)
H['tall-short']=V(ng(270,185,1.32,G)+thuoc(120,90)+ng(730,440,.56,R,'cuoi','nu')+thuoc(620,396),1)
if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    O = os.path.abspath(sys.argv[1]); os.makedirs(O, exist_ok=True)
    for k, v in H.items(): open(f'{O}/{k}.svg', 'w').write(v)
    JS = """const{chromium}=require('playwright'),fs=require('fs'),O=process.argv[1];(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:720}});
for(const f of fs.readdirSync(O).filter(f=>f.endsWith('.svg'))){await p.setContent('<style>body{margin:0}svg{display:block}</style>'+fs.readFileSync(O+'/'+f,'utf8'));await p.screenshot({path:O+'/'+f.replace('.svg','.png')})}await b.close()})()"""
    subprocess.check_call(['node', '-e', JS, O])
    from PIL import Image
    for k in H: Image.open(f'{O}/{k}.png').convert('RGB').save(f'{O}/{k}.webp', quality=86, method=6); os.remove(f'{O}/{k}.png')
    print(len(H), 'hình ở', O)
