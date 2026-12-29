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
# nghề nghiệp, gia đình, việc hằng ngày (Bài 6, 8, 9, 12)
TR='#E9ECEF'
def ao_hai(f):return p('M-22 52L0 92L22 52Z',f)
def ban2(x,y,w):return r(x,y,w,20,BR,6)+r(x+22,y+18,18,620-y-18,DB)+r(x+w-40,y+18,18,620-y-18,DB)
mu_bep=c(-34,-78,30,W,f'stroke="{GR}" stroke-width="4"')+c(34,-78,30,W,f'stroke="{GR}" stroke-width="4"')+c(0,-92,36,W,f'stroke="{GR}" stroke-width="4"')+r(-52,-74,104,34,W,6,f'stroke="{GR}" stroke-width="4"')
def cuc(f):return ''.join(c(0,y,6,f) for y in(105,135,165))
H['architect']=V(ng(300,290,1,W.replace('#FFFFFF','#8FA3BF'),them=c(-20,3,16,'none',f'stroke="{N}" stroke-width="4"')+c(20,3,16,'none',f'stroke="{N}" stroke-width="4"')+p('M-4 3H4',s=N,w=4),tay='phai')+ban2(440,480,400)+r(560,300,60,180,S)+r(630,240,74,240,W,4,f'stroke="{N}" stroke-width="6"')+''.join(r(644+i*28,262+j*42,18,24,S) for i in range(2) for j in range(5))+''.join(r(572+i*22,320+j*40,13,22,W) for i in range(2) for j in range(4))+p('M716 480V360L760 320L804 360V480Z',Y)+r(748,420,24,60,DB)+g(470,430,.9,r(-70,-10,130,24,'#2F6FB5',12)+c(60,2,12,W)))
H['chef']=V(ng(330,290,1,W.replace('#FFFFFF','#EDF1F5'),tay='phai',them=mu_bep+p('M-30 54Q0 74 30 54L18 86H-18Z',R)+cuc(GR))+ban2(470,480,350)+p('M560 380H740V440Q740 480 700 480H600Q560 480 560 440Z','#8C93A0')+r(544,366,212,20,N,8)+r(638,346,24,22,N,6)+p('M600 330q14 -16 0 -34q-14 -16 0 -34M700 330q14 -16 0 -34q-14 -16 0 -34',s=GR,w=8))
H['cleaner']=V(ng(360,290,1,G,tay='phai',toc='nu',them=r(-40,92,80,120,'#EAF7EE',14)+p('M-60 -22Q0 -62 60 -22L58 -40Q0 -84 -58 -40Z',R))+p('M500 210L560 570',s=BR,w=16)+p('M520 560H616L640 624H500Z',S)+p('M680 500H820L800 622H700Z','#2F6FB5')+p('M690 500Q750 400 810 500',s=N,w=8)+c(710,488,20,LB,f'stroke="{S}" stroke-width="4"')+c(746,474,26,LB,f'stroke="{S}" stroke-width="4"')+c(786,488,20,LB,f'stroke="{S}" stroke-width="4"')+sao(640,250)+sao(740,330,22))
rang=lambda x,y,k:g(x,y,k,p('M-60 -70C-20 -96 20 -60 0 -62C20 -96 70 -86 70 -30C70 20 50 30 44 74C38 104 18 100 14 60Q4 30 -8 60C-14 100 -36 104 -42 74C-48 30 -68 20 -68 -26Q-70 -58 -60 -70Z',W,'#AEB4BC',8))
H['dentist']=V(ng(340,290,1,W.replace('#FFFFFF','#EDF1F5'),tay='phai',them=ao_hai(S)+cuc(GR)+r(-34,14,68,40,LB,14,f'stroke="{S}" stroke-width="4"')+c(0,-62,18,GR,f'stroke="{N}" stroke-width="5"'))+p('M462 372L520 316',s='#8C93A0',w=9)+c(532,302,20,LB,'stroke="#8C93A0" stroke-width="8"')+rang(680,390,1.5)+sao(790,270)+sao(600,540,22))
H['factory-worker']=V(ng(270,290,1,'#2F6FB5',tay='phai',them=p('M-62 -12C-66 -98 66 -98 62 -12Z',Y)+p('M-72 -12H72',s='#D79F24',w=11)+p('M-30 54V232M30 54V232',s=Y,w=13))+r(430,520,410,40,N,20)+''.join(c(456+i*72,540,13,GR) for i in range(6))+r(460,560,20,62,'#8C93A0')+r(790,560,20,62,'#8C93A0')+''.join(r(460+i*130,440,88,80,BR,6)+r(495+i*130,440,18,80,'#EBD2B0') for i in range(3))+p('M520 360V250L580 290V250L640 290V250L700 290V200H740V360Z','#8FA3BF')+''.join(r(545+i*52,312,28,28,Y,4) for i in range(3))+p('M720 180q-20 -20 4 -36q24 -14 6 -36',s=GR,w=10))
H['fashion-model']=V(p('M330 620L400 470H560L630 620Z',TR)+p('M470 210C420 250 420 300 480 300',s='none')+ng(480,240,1,R,'cuoi','nu',DB,tay='xuoi',quan=SK,them=p('M-62 180L-96 262H96L62 180Z',R)+r(-63,150,126,22,Y))+g(220,440,1,r(-62,-44,124,88,N,14)+c(0,0,28,S,f'stroke="{W}" stroke-width="7"')+r(-24,-60,48,20,N,6))+g(740,440,1,r(-62,-44,124,88,N,14)+c(0,0,28,S,f'stroke="{W}" stroke-width="7"')+r(-24,-60,48,20,N,6))+sao(280,320,36)+sao(680,320,36))
H['flight-attendant']=V(ng(300,290,1,N,tay='phai',toc='nu',them=p('M-52 -34Q0 -100 52 -34Q0 -58 -52 -34Z','#2F6FB5')+c(20,-62,7,Y)+p('M-28 54L0 84L28 54L36 74L0 104L-36 74Z',R)+c(-30,130,8,Y))+r(400,356,110,14,GR,6)+p('M424 300H464L458 354H430Z',S)+g(690,330,1.25,p('M-150 10C-150 -20 -100 -26 -70 -26H100C150 -26 170 10 170 20C170 34 150 36 100 36H-90C-130 36 -150 30 -150 10Z',W,'#8FA3BF',7)+p('M-130 -14L-160 -78H-126L-86 -26Z',R)+p('M-10 14L-64 100H-26L62 14Z','#8FA3BF')+''.join(c(-50+i*34,-2,8,S) for i in range(5))+p('M122 -14H152',s=S,w=12))+p('M470 520H560M520 556H650',s=S,w=10))
bong_da=lambda x,y,q:c(x,y,q,W,f'stroke="{HA}" stroke-width="6"')+g(x,y,q/60,p('M0 -26L25 -8L15 21H-15L-25 -8Z',HA)+p('M0 -26V-56M25 -8L54 -18M15 21L34 47M-15 21L-34 47M-25 -8L-54 -18',s=HA,w=6))
H['footballer']=V(p('M560 580V300H860V580M560 300L600 340M610 300V580M660 300V580M710 300V580M760 300V580M810 300V580M560 356H860M560 412H860M560 468H860M560 524H860',s='#D5DDE8',w=5)+p('M560 584V300H860V584',s=GR,w=13)+ng(300,290,1,R,'to',tay='len',quan=SK,them=t(0,170,74,'10',W)+r(-58,212,116,56,W,12)+r(-56,280,42,44,R,8)+r(14,280,42,44,R,8))+bong_da(470,580,44))
H['tour-guide']=V(ng(280,290,1,G,tay='chi',them=r(-36,110,72,50,W,8)+p('M-36 112L-20 52M36 112L20 52',s=Y,w=8)+t(0,146,30,'GUIDE',N).replace('font-size="30"','font-size="20"'))+p('M373 300V150',s=DB,w=11)+p('M373 150H480L455 184L480 218H373Z',R)+ng(560,400,.66,S,tay='xuoi')+ng(690,400,.66,Y,'to','nu')+ng(820,400,.66,PU,tay='xuoi')+g(690,250,1,p('M-70 40V-10H70V40Z',W,'#AEB4BC',6)+p('M-86 -10L0 -56L86 -10Z',R)+r(-14,8,28,32,DB)))
H['manager']=V(r(560,150,270,190,W,12,f'stroke="{N}" stroke-width="9"')+p('M596 300L660 250L710 274L790 194',s=G,w=12)+p('M790 194L752 200M790 194L786 232',s=G,w=12)+ng(330,290,1.02,N,tay='phai',them=p('M-24 52L0 92L24 52Z',W)+p('M0 66L12 84L0 150L-12 84Z',R))+ng(560,410,.64,'#8FA3BF',them=p('M0 60L10 78L0 130L-10 78Z',N))+ng(690,410,.64,G,toc='nu')+ng(820,410,.64,'#8FA3BF',them=p('M0 60L10 78L0 130L-10 78Z',R)))
not_nhac=lambda x,y,f,k=1:g(x,y,k,el(-26,40,20,15,f)+el(44,26,20,15,f)+p('M-9 40V-40L61 -54V26',s=f,w=9)+p('M-9 -34L61 -48',s=f,w=17))
H['musician']=V(ng(430,290,1,PU,'to',tay='xuoi')+g(440,455,1,p('M60 -22L250 -100',s=DB,w=22)+r(240,-126,50,34,DB,8)+c(-58,24,72,BR)+c(28,-10,54,BR)+c(-10,6,20,'#5B3A1E')+p('M-70 30L250 -100',s=W,w=4)+r(-86,4,16,52,'#5B3A1E',5),0)+c(362,470,18,SK)+c(566,408,18,SK)+p('M480 382Q560 380 566 408',s=PU,w=32)+not_nhac(230,240,N)+not_nhac(700,220,R)+not_nhac(790,470,G,.8))
H['pilot']=V(ng(290,290,1,N,tay='xuoi',them=p('M-62 -40C-66 -92 66 -92 62 -40Z',N)+p('M-60 -34Q0 -16 60 -34L66 -20Q0 0 -66 -20Z',HA)+c(0,-56,10,Y)+p('M-24 52L0 88L24 52Z',W)+p('M0 66L9 80L0 124L-9 80Z',HA)+p('M-60 74H-34M-60 88H-34M34 74H60M34 88H60',s=Y,w=6))+g(660,350,1.35,p('M-150 10C-150 -20 -100 -26 -70 -26H100C150 -26 170 10 170 20C170 34 150 36 100 36H-90C-130 36 -150 30 -150 10Z',W,'#8FA3BF',7)+p('M-130 -14L-160 -78H-126L-86 -26Z','#2F6FB5')+p('M-10 14L-64 100H-26L62 14Z','#8FA3BF')+''.join(c(-50+i*34,-2,8,S) for i in range(5))+p('M122 -14H152',s=S,w=12))+el(600,190,62,20,LB)+el(790,200,48,16,LB))
cho=lambda x,y,k:g(x,y,k,p('M92 -10Q136 -30 128 -70',s=DB,w=20)+r(-70,-30,170,84,BR,40)+r(-58,30,28,80,BR,12)+r(-18,30,28,80,DB,12)+r(40,30,28,80,DB,12)+r(70,30,28,80,BR,12)+c(-76,-58,52,BR)+el(-106,-40,26,20,'#EBD2B0')+c(-124,-46,9,HA)+c(-82,-68,7,HA)+p('M-60 -100Q-20 -96 -30 -36Q-60 -40 -60 -100Z',DB))
H['vet']=V(ng(290,290,1,W.replace('#FFFFFF','#EDF1F5'),tay='phai',toc='nu',them=ao_hai(G)+p('M-28 56Q-30 130 0 134Q30 130 28 56',s=N,w=7)+c(0,146,13,GR,f'stroke="{N}" stroke-width="5"'))+ban2(450,500,390)+cho(640,390,1)+c(690,200,46,G)+p('M690 176V224M666 200H714',s=W,w=16))
H['soldier']=V(p('M690 170V620',s='#777',w=12)+c(690,164,12,Y)+r(696,180,190,126,R)+p('M790 206L800 232L828 232L806 249L814 276L790 260L766 276L774 249L752 232L780 232Z',Y)+ng(400,290,1.02,'#5E7F4A',quan='#4E6B3D',tay='xuoi',them=p('M-72 -22C-66 -96 66 -96 72 -22Z','#4E6B3D')+p('M-78 -22H78',s='#3E5630',w=12)+p('M0 -72L6 -56L22 -56L9 -46L14 -31L0 -40L-14 -31L-9 -46L-22 -56L-6 -56Z',Y)+r(-63,196,126,20,'#6B4A2B')+r(-14,194,28,24,Y,4)+r(-46,96,34,34,'#4E6B3D',5)+r(12,96,34,34,'#4E6B3D',5)))
def xetaxi(x,y,k):return g(x,y,k,p('M-190 20Q-190 -30 -130 -34L-84 -96Q-76 -108 -60 -108H52Q66 -108 76 -96L124 -34Q186 -30 190 20V66H-190Z',Y)+p('M-104 -36L-66 -88H-10V-36ZM8 -36V-88H48L90 -36Z',LB)+''.join(r(-184+i*46,0,23,16,HA) for i in range(8))+r(-50,-140,96,34,HA,8)+t(-2,-115,24,'TAXI',W)+c(-104,68,38,HA)+c(-104,68,16,GR)+c(104,68,38,HA)+c(104,68,16,GR))
H['taxi-driver']=V(ng(230,290,1,'#2F6FB5',tay='phai',them=p('M-60 -36C-60 -88 60 -88 60 -36Z',HA)+p('M-58 -34Q20 -30 84 -22',s=HA,w=13))+xetaxi(630,490,1.12)+p('M372 380V410',s=N,w=6)+c(366,370,14,'none',f'stroke="{Y}" stroke-width="8"'))
# gia đình: người được hỏi mặc màu, có mũi tên đỏ chỉ vào
XA,XB='#C7CBD6','#DAD5E0'
def chi(x,y):return p(f'M{x} {y-92}V{y-20}',s=R,w=13)+p(f'M{x-19} {y-34}L{x} {y}L{x+19} {y-34}Z',R)
def nha_ta(b,m,x=480):return ng(x-130,300,.96,R if b else XA)+ng(x+130,300,.96,R if m else XB,toc='nu')+ng(x,470,.45,Y,'to',tay='len')
H['father']=V(nha_ta(1,0)+chi(350,205));H['mother']=V(nha_ta(0,1)+chi(610,205))
def anhem(bx):return ng(170,300,.94,XA)+ng(330,300,.94,XB,toc='nu')+ng(530,430,.58,G,'to')+c(530,430,58,'none',f'stroke="{G}" stroke-width="7"')+(ng(710,410,.63,R) if bx=='b' else ng(710,410,.63,R,toc='nu'))+chi(710,340)
H['brother']=V(anhem('b'));H['sister']=V(anhem('s'))
# cây gia đình: vòng xanh là "tôi", vòng đỏ là người được hỏi
def dau(x,y,toc='nam',mau=HA,v=None,k=.62,**a):return c(x,y,49,W,f'stroke="{v or "#D5D5D5"}" stroke-width="{9 if v else 5}"')+g(x,y+2,k,mat('cuoi',toc,mau)+a.get('them',''))
kinh=c(-20,3,16,'none',f'stroke="{N}" stroke-width="4"')+c(20,3,16,'none',f'stroke="{N}" stroke-width="4"')
def cay(*d):return p(' '.join(d),s='#A9B0BA',w=6)
def chau(v):return cay('M425 190H535','M480 190V330','M480 330V450M380 510V450H580V510')+dau(425,190,'hoi','#C9CDD2',G)+dau(545,190,'nu','#C9CDD2',G)+dau(480,340)+dau(380,520,'nam',HA,R if v=='b' else None)+dau(580,520,'nu',HA,R if v=='g' else None)
to=lambda b:f'<g transform="translate(480 345) scale(1.24) translate(-480 -355)">{b}</g>'
H['grandson']=V(to(chau('b')));H['granddaughter']=V(to(chau('g')))
def ke(v):
    b,m=(ng(610,300,.96,R,mau='#8A4B2A'),ng(350,300,.96,XB,toc='nu')) if v=='b' else (ng(350,300,.96,XA),ng(610,300,.96,R,toc='nu',mau='#8A4B2A'))
    return b+m+ng(480,470,.45,Y,'cuoi')+chi(610,205)+r(672,120,170,76,Y,38)+t(757,174,48,'NEW',N)+p('M480 252C452 230 446 214 460 206Q472 200 480 214Q488 200 500 206Q514 214 480 252Z',R)
H['stepfather']=V(ke('b'));H['stepmother']=V(ke('g'))
nhan=lambda x,y:c(x-13,y,17,'none',f'stroke="{Y}" stroke-width="7"')+c(x+13,y,17,'none',f'stroke="{Y}" stroke-width="7"')
def thong(b,m):return cay('M370 220H590','M480 220V350H400V440M400 450H640')+dau(370,220,'hoi','#C9CDD2',R if b else None)+dau(590,220,'nu','#C9CDD2',R if m else None)+dau(400,450,'nu')+nhan(520,450)+dau(640,450,'nam',HA,G)
toi=t(735,462,34,'ME',G)
H['father-in-law']=V(to(thong(1,0)+toi));H['mother-in-law']=V(to(thong(0,1)+toi));H['parents-in-law']=V(to(thong(1,1)+toi))
tim=lambda x,y,k:g(x,y,k,p('M0 40C-54 4 -52 -36 -26 -38Q-6 -38 0 -16Q6 -38 26 -38C52 -36 54 4 0 40Z',R))
H['couple']=V(ng(385,300,.98,'#2F6FB5',tay='xuoi')+ng(575,300,.98,'#F08BB0',toc='nu',tay='xuoi')+c(480,492,24,SK)+tim(480,190,1.3)+tim(410,140,.6)+tim(560,130,.6))
H['partner']=V(r(250,440,460,110,'#8FA3BF',30)+r(270,340,420,130,'#A9BAD0',30)+ng(400,300,.86,G,quan='none')+ng(560,300,.86,Y,toc='nu',quan='none')+r(230,420,60,170,'#7D92B0',24)+r(670,420,60,170,'#7D92B0',24)+r(290,480,380,90,'#8FA3BF',20)+r(270,585,26,36,DB)+r(664,585,26,36,DB)+chi(560,205)+tim(480,250,.7)+p('M150 330V620',s='#777',w=9)+p('M110 330L128 250H172L190 330Z',Y))
# hoạt động
H['brush-your-teeth']=V(r(560,170,220,250,LB,24,f'stroke="{S}" stroke-width="10"')+p('M600 260L660 200M610 310L710 210',s=W,w=13)+ng(340,290,1,S,'to',tay='xuoi')+p('M390 376Q440 380 418 332',s=S,w=32)+c(414,326,18,SK)+p('M470 322H352',s=G,w=11)+r(338,304,34,20,W,4,f'stroke="{GR}" stroke-width="3"')+c(330,346,9,W,f'stroke="{S}" stroke-width="3"')+c(362,352,11,W,f'stroke="{S}" stroke-width="3"')+r(530,480,280,26,TR,10,f'stroke="{GR}" stroke-width="4"')+p('M560 506H780Q774 570 700 574H640Q566 570 560 506Z',W,GR,5)+r(648,574,44,48,TR)+p('M670 480V440H706',s='#8C93A0',w=12)+r(556,432,42,48,Y,6)+p('M568 432L556 392M586 432L594 388',s=R,w=8))
H['dance-at-a-wedding']=V(p('M150 130Q315 200 480 130Q645 200 810 130',s=GR,w=5)+''.join(p(f'M{x} {y}h46l-23 44Z',f) for x,y,f in((200,152,R),(290,164,Y),(380,152,G),(530,152,PU),(620,164,OR),(710,152,S)))+ng(370,300,.96,N,'to',tay='phai',them=p('M-22 52L0 88L22 52Z',W)+p('M-16 74L0 84L16 74V96L0 86L-16 96Z',R))+ng(600,300,.96,'#F6F3F8','to','nu',tay='xuoi',quan='#F6F3F8',them=p('M-63 150L-112 322H112L63 150Z','#F6F3F8','#D5CFDC',4)+''.join(c(x,-52,11,'#F08BB0') for x in(-30,0,30)))+c(500,384,18,SK)+p('M552 380L502 384',s='#E7E1EC',w=26)+c(498,384,18,SK)+not_nhac(190,350,R,.9)+not_nhac(790,340,N,.9)+tim(485,235,.7))
hoa=lambda x,y,f:''.join(c(x+a,y+b,13,f) for a,b in((0,-15),(14,-4),(9,13),(-9,13),(-14,-4)))+c(x,y,9,Y)
H['give-flowers']=V(ng(290,290,1,'#2F6FB5',tay='phai')+ng(690,290,1,Y,'to','nu',tay='xuoi')+p('M432 380L500 270M446 384L540 280M452 392L560 320',s=G,w=8)+p('M424 356L500 352L470 446H420Z','#F6D9A8')+hoa(496,250,R)+hoa(548,264,'#F08BB0')+hoa(572,316,PU)+hoa(516,304,R)+c(438,376,18,SK)+tim(640,170,.8))
H['help-your-friend']=V(ng(300,290,1,G,tay='phai')+ng(690,290,1,OR,'to',tay='xuoi')+r(400,330,190,130,BR,8)+r(480,330,30,130,'#EBD2B0')+p('M400 372L590 372',s=DB,w=4)+c(420,400,19,SK)+p('M646 376L600 404',s=OR,w=32)+c(584,408,19,SK)+r(424,486,150,134,BR,8)+r(486,486,28,134,'#EBD2B0'))
kinhto=lambda x,y,k,f=R:g(x,y,k,c(-46,0,36,LB,f'stroke="{f}" stroke-width="11"')+c(46,0,36,LB,f'stroke="{f}" stroke-width="11"')+p('M-12 -6Q0 -16 12 -6M-82 -6L-104 -20M82 -6L104 -20',s=f,w=10))
H['look-for-your-glasses']=V(ng(330,290,1,PU,'buon',tay='chi')+t(250,190,110,'?',R)+c(620,230,104,W,f'stroke="{N}" stroke-width="7"')+c(500,310,16,W,f'stroke="{N}" stroke-width="6"')+c(470,340,9,W,f'stroke="{N}" stroke-width="5"')+kinhto(620,232,.76)+ban2(560,510,280)+r(600,470,90,20,R,4)+r(608,490,90,20,'#2F6FB5',4)+p('M742 510V462H790V510Z',G))
H['talk-to-a-friend']=V(ng(290,320,.92,S,'to',tay='phai')+ng(680,320,.92,R,'to','nu',tay='xuoi')+p('M330 130H470Q500 130 500 160V206Q500 236 470 236H400L364 268L368 236H330Q300 236 300 206V160Q300 130 330 130Z',W,N,8)+''.join(c(x,184,11,N) for x in(360,400,440))+p('M540 100H670Q700 100 700 130V170Q700 200 670 200H660L664 232L624 200H540Q510 200 510 170V130Q510 100 540 100Z',Y,N,8)+p('M560 136H650M560 164H620',s=N,w=9))
H['tell-a-secret']=V(ng(385,300,1,G,'to',tay='xuoi')+ng(610,300,1,'#F08BB0','to','nu',tay='xuoi')+p('M436 384Q520 390 514 322',s=G,w=30)+c(512,310,20,SK)+p('M690 130H800Q826 130 826 156V196Q826 222 800 222H740L704 252L710 222H690Q664 222 664 196V156Q664 130 690 130Z',W,N,8)+r(718,168,56,42,Y,8)+p('M730 168V156Q730 142 746 142Q762 142 762 156V168',s=N,w=7)+c(746,188,6,N)+t(270,220,54,'Psst!',R))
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
