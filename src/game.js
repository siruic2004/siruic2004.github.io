/* ---------- languages ---------- */
let lang='en';try{const q=new URLSearchParams(location.search).get('lang')||localStorage.getItem('raquel-lang');if(q=='zh')lang='zh'}catch{}
const say=(en,zh)=>lang=='zh'?zh:en,tt=x=>x&&typeof x=='object'?x[lang]:x,bk_=(b,k)=>lang=='zh'&&b.zh?.[k]||b[k];
const $=s=>document.querySelector(s), cv=$('#game'), g=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK='#3a1f3d';
/* ---------- sprites: every picture is drawn here from letters or shapes ---------- */
const PAL={Y:'#ffcf24',y:'#e59a08',K:'#231a2e',h:'#5a4a78',S:'#ffd3a8',E:'#2b1830',P:'#ff8f86',M:'#c4403a',R:'#f4553d',W:'#ffffff',B:'#2f6fe0',b:'#1f4fae',G:'#ffe27a',N:'#8a4520',O:'#ff8a1f',T:'#12a594'};
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function outline(src){const w=src.width,h=src.height,c=mk(w+2,h+2),x=c.getContext('2d');
  for(const[a,b]of[[0,1],[2,1],[1,0],[1,2]])x.drawImage(src,a,b);
  x.globalCompositeOperation='source-in';x.fillStyle=INK;x.fillRect(0,0,w+2,h+2);
  x.globalCompositeOperation='source-over';x.drawImage(src,1,1);return c}
function art(rows,pal=PAL,line=true){const c=mk(rows[0].length,rows.length),x=c.getContext('2d');
  rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(pal[k]){x.fillStyle=pal[k];x.fillRect(i,j,1,1)}}));return line?outline(c):c}
function shape(w,h,f,line=true){const c=mk(w,h),x=c.getContext('2d');for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=f(i,j);if(k){x.fillStyle=k;x.fillRect(i,j,1,1)}}return line?outline(c):c}
const HEAD=[
"......YYYYY.....","....YYYYYYYY....","...YYYYYYPYYY...","...YYYYYPWPYY...","..YYYYYYYPYYYY..","..yyyyyyyyyyyyyy",
".KKKKKSSSSSSS...","KKKKKSSSESSES...","KKhKKSSSESSES...","KKhKKSSSESSES...","KKKKKSPPSSSPP...","KK.KKKSSSMMS....","K...KKSSSSS....."];
const TORSO=["....RRBRRBR.....","...WWWBWWBWW....","...RRRBBBBRRR...","...WWBGBBGBWW...","...SSBBBBBBSS...",".....BBBBBB.....",".....BBBBBb....."];
const LEGS={
idle:[".....BBBBBb.....",".....BB..Bb.....",".....BB..Bb.....",".....WW..WW.....","....NNNN.NNNN...","....NNNN.NNNN..."],
a:["....BBBBBBBB....","...BBB...BBBB...","..WBB.....BBW...",".NNN.......NNN..",".NN........NNN..","................"],
b:[".....BBBBBb.....",".....BBBBb......","....BBBBb.......","....WW.WW.......","....NNNNNNN.....","....NNNNNNN....."],
j:[".....BBBBBb.....","....BBB.BBBB....","....BB....BBW...","...WB......NNN..","..NNN......NN...","..NN............"]};
const up=[...HEAD.slice(0,11),"KK.KKKSSSMMS.SS.","K...KKSSSSS.WW..","....RRBRRBRRR...",...TORSO.slice(1)];
const shut=HEAD.map((r,i)=>i==7||i==8?r.replaceAll('E','S'):r);
const GIRL={idle:art([...HEAD,...TORSO,...LEGS.idle]),blink:art([...shut,...TORSO,...LEGS.idle]),a:art([...HEAD,...TORSO,...LEGS.a]),b:art([...HEAD,...TORSO,...LEGS.b]),j:art([...up,...LEGS.j])};
const ICON={
tv:["..W...W..","...W.W...","WWWWWWWWW","W.....W.W","W.....WWW","W.....W.W","WWWWWWWWW",".WW...WW."],
plane:["....W....","....W....","...WWW...",".WWWWWWW.","WWWWWWWWW","....W....","...WWW...","..W...W.."],
heart:[".WW...WW.","WWWW.WWWW","WWWWWWWWW","WWWWWWWWW",".WWWWWWW.","..WWWWW..","...WWW...","....W...."],
star:["....W....","...WWW...","...WWW...","WWWWWWWWW",".WWWWWWW.","..WWWWW..",".WWWWWWW.",".WW...WW."],
bolt:[".....WW..","....WW...","...WW....","..WWWWWW.",".....WW..","....WW...","...WW....","..WW....."],
note:["...WWWWWW","...WWWWWW","...W....W","...W....W","...W....W",".WWW..WWW","WWWW.WWWW",".WW...WW."],
cap:["....W....","..WWWWW..","WWWWWWWWW","..WWWWW.W","..WWWWW.W","..WWWWW.W","...WWW..W","........W"],
bag:["...WWW...","...W.W...","WWWWWWWWW","WWWWWWWWW","WWW...WWW",".........","WWWWWWWWW","WWWWWWWWW"],
mail:["WWWWWWWWW",".WWWWWWW.","W.WWWWW.W","WW.WWW.WW","WWW.W.WWW","WWWW.WWWW","WWWWWWWWW","WWWWWWWWW"],
people:[".WW...WW.",".WW...WW.",".........","WWWW.WWWW","WWWW.WWWW","WWWW.WWWW","WWWW.WWWW","WWWW.WWWW"],
code:["...W.W...","..W...W..",".W.....W.","W.......W","W.......W",".W.....W.","..W...W..","...W.W..."],
home:["....W....","...WWW...","..WWWWW..",".WWWWWWW.","WWWWWWWWW",".WW...WW.",".WW...WW.",".WW...WW."],
bowl:["..W..W...","...W..W..","..W..W...",".........","WWWWWWWWW",".WWWWWWW.","..WWWWW..","...WWW..."],
leaf:["....W....","..W.W.W..",".WWWWWWW.","WWWWWWWWW",".WWWWWWW.","..WWWWW..","....W....","....W...."],
peak:["...W.....","..WWW....","..W.W..W.",".WW.WWWWW",".WWWWWWWW","WWWWWWWWW","WWWWWWWWW","........."],
camera:["...WWW...","WWWWWWWWW","WWW...WWW","WW.WWW.WW","WW.WWW.WW","WWW...WWW","WWWWWWWWW","........."],
sun:["....W....",".W.....W.","...WWW...","..WWWWW..","W.WWWWW.W","..WWWWW..","...WWW...",".W..W..W."],
book:["WWWW.WWWW","WWWWWWWWW","W..WWW..W","WWWWWWWWW","W..WWW..W","WWWWWWWWW","WWWW.WWWW","....W...."],
doc:[".WWWWW...",".WWWWWW..",".W...WWW.",".WWWWWWW.",".W.....W.",".WWWWWWW.",".W.....W.",".WWWWWWW."]};
const TINT={coral:['#ff7d5c','#ffc2a8','#cf4a2c'],pink:['#ff7a93','#ffb3c0','#d94a6b'],gold:['#ffb01f','#ffe07a','#dd7d00'],teal:['#1cbfa9','#8cf0dc','#0b8576'],done:['#fff0b8','#ffffff','#e6c56f']};
function block(tint,icon){const[t,l,d]=TINT[tint];const c=shape(22,22,(i,j)=>{const e=Math.min(i,21-i)+Math.min(j,21-j);if(e<2)return 0;if(j>18||i>19)return d;if(j<2||i<2)return l;return t});
  const x=c.getContext('2d');
  if(icon){const m={W:d};x.drawImage(art(ICON[icon],m,false),8,9);x.drawImage(art(ICON[icon],PAL,false),7,8)}
  else{x.fillStyle=INK;x.fillRect(7,8,2,4);x.fillRect(15,8,2,4);x.fillRect(9,14,6,2);x.fillRect(8,13,1,2);x.fillRect(15,13,1,2);x.fillStyle='#ff9d8f';x.fillRect(4,12,3,2);x.fillRect(17,12,3,2)}
  return c}
const COIN=[9,6,2,6].map(w=>shape(w,10,(i,j)=>{const a=(i+.5-w/2)/(w/2),b=(j+.5-5)/5;if(a*a+b*b>1.08)return 0;if(w>5&&Math.abs(i+.5-w/2)<1.2&&j>2&&j<7)return '#fff3b0';return i>w*.65||j>7?'#f09000':'#ffd02e'}));
const circ=(i,j,x,y,r)=>(i-x)**2+(j-y)**2<r*r;
const CLOUD=[0,1].map(k=>shape(k?34:50,20,(i,j)=>{const C=k?[[9,13,7],[18,9,9],[26,13,7]]:[[9,13,7],[20,9,9],[32,10,8],[41,14,6]];if(j>17)return 0;return C.some(c=>circ(i,j,...c))?(C.some(c=>circ(i,j+4,...c)&&j<14)?'#fff':'#cfeaff'):0},false));
const hill=(w,h,a,b,c)=>shape(w,h,(i,j)=>{const x=(i+.5-w/2)/(w/2),y=(h-j)/h;if(x*x+y*y>1)return 0;const x2=(i+.5-w/2+3)/(w/2),y2=(h-j+3)/h;if(x2*x2+y2*y2>1)return b;return (((i+j*2)%22<3)&&((j+i)%14<4))?c:a},false);
const HILLS=[hill(120,62,'#3fbf5a','#8be36a','#2fa34e'),hill(80,38,'#55cf5f','#a5ee73','#3cb554')];
const DARK=HILLS.map(s=>{const c=mk(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#3b2f8a';x.fillRect(0,0,c.width,c.height);return c});
const TREE=shape(30,46,(i,j)=>{if(circ(i,j,15,14,14)){return circ(i,j,12,11,10)?(circ(i,j,9,8,3)?'#c8f77e':'#5fd35a'):'#2fa84f'}if(j>26&&i>12&&i<18)return i<15?'#b4662e':'#8a4520';return 0});
const BUSH=shape(34,13,(i,j)=>[[7,10,6],[17,7,7.5],[27,10,6]].some(c=>circ(i,j,...c))?([[7,10,6],[17,7,7.5],[27,10,6]].some(c=>circ(i+1,j+3,...c))?'#36b04e':'#b6f57c'):0);
const FLOWER=['#ff7a93','#ffffff','#ffcf24'].map(c=>art([".C.C.","CCGCC",".CGC.","..T..",".TT..","..TT.","..T.."],{C:c,G:'#ff8a1f',T:'#1c8a43'},false));
const HOUSE=shape(58,54,(i,j)=>{
  if(i>40&&i<47&&j>3&&j<20&&j<Math.abs(i-29)*.8+10)return j<7?'#fff':'#c4603c';
  const roof=Math.abs(i+.5-29);if(j>4&&j<27&&roof<(j-4)*1.3)return j>23?'#ffb3a4':((i+(j>>2)*3)%7<1||j%4==0)?'#cf3b2a':'#f4553d';
  if(j>=27&&i>4&&i<53){if(i>23&&i<35&&j>35){if(i==33-1&&j==45)return '#ffcf24';return circ(i,j,29,41,7)||j>40?'#2f6fe0':'#fff1cf'}
    for(const X of[9,40])if(i>=X&&i<X+9&&j>33&&j<43)return i==X+4||j==38?'#fff':'#8fdcff';
    return j>50?'#d9b98a':'#fff1cf'}return 0});
const CHICK=[0,1].map(k=>art(["..YYY..",".YYEYO.",".YYYYO.","YYYYY..","yYYYY..",".yyy...",k?"..O....":".O.O..."]));
const BIGSTAR=k=>shape(46,46,(i,j)=>{const x=i-22.5,y=j-24,a=Math.atan2(y,x)+Math.PI/2+Math.PI/5+Math.PI*2,r=Math.hypot(x,y),s=2*Math.PI/5,t=Math.abs(((a%s)+s*1.5)%s-s/2);const edge=11+11.5*Math.pow(t/(s/2),1.35);if(r>edge+1)return 0;
  if((i==18||i==27)&&j>(k?19:22)&&j<26)return INK;if(k&&((j==29&&i>19&&i<26)||(j==28&&(i==19||i==26))))return INK;if(k&&j>26&&j<29&&((i>13&&i<17)||(i>28&&i<32)))return '#ff8f86';
  const[c,l,d]=k?['#ffd02e','#fff3a8','#f09a00']:['#b9b4cf','#d9d6ea','#8f89ad'];return r>edge-2&&y>0?d:x<-2&&y<-3&&r>edge-4?l:c});
const STARS=[BIGSTAR(0),BIGSTAR(1)];
const SOIL=shape(24,24,(i,j)=>{const a=circ(i,j,6,6,4.5),b=circ(i,j,18,17,4.5),c=circ(i,j,18,5,2.3),d=circ(i,j,6,18,2.3);return a||b||c||d?((j+i)%24<12?'#f29a52':'#e98842'):'#d96a30'},false);
const GRASS=shape(16,9,(i,j)=>{const lip=6+Math.round(2*Math.sin((i+.5)/16*Math.PI*2));if(j>lip)return 0;return j==0?'#d4ff8a':j<3?'#8ee04e':j==lip?'#1f8a45':'#4cc552'},false);

/* ---------- four cities, four seasons ---------- */
const tree=(a,b,c)=>shape(30,46,(i,j)=>{if(circ(i,j,15,14,14))return circ(i,j,12,11,10)?(circ(i,j,9,8,3)?a:b):c;if(j>26&&i>12&&i<18)return i<15?'#b4662e':'#8a4520';return 0});
const WILLOW=shape(34,46,(i,j)=>{const d=Math.abs(i-16.5),len=30+((i*7)%5)*2+(d<5?-9:d*.35);if(circ(i,j,17,14,14)&&j<15)return circ(i,j,14,11,8)?'#c9ee7a':'#8fd158';if(d<16&&j>=14&&j<len)return i%3==0?'#4fa348':i%3==1?'#8fd158':'#6fbd4e';if(d<2.5&&j>14)return i<16?'#a5743f':'#7d5228';return 0});
const PALM=(()=>{const m={},q=(x,y,c)=>{m[Math.round(x)+','+Math.round(y)]=c};for(let j=13;j<48;j++){const x=17+Math.sin((j-13)/35*1.5)*-3;for(let w=-1;w<3;w++)q(x+w,j,j%4==0?'#8a5a2c':w>0?'#b57f43':'#d6a05c')}
  for(const[dx,u]of[[-1,.35],[-.85,.95],[-.35,1.35],[.4,1.35],[.9,.9],[1,.3],[-.7,-.1],[.7,-.1]])for(let k=0;k<17;k++){const x=18+dx*k,y=13-u*k+k*k*.075;for(let w=0;w<(k>13?1:k>8?2:3);w++)q(x,y+w,w==0?'#7fe07a':w==1?'#38b45c':'#1f8a4c')}
  q(16,15,'#8a4520');q(19,16,'#8a4520');q(17,17,'#8a4520');return shape(36,48,(i,j)=>m[i+','+j]||0)})();
const PINE=shape(28,46,(i,j)=>{const d=Math.abs(i-13.5);for(const[a,b,w]of[[0,14,.62],[9,25,.62],[20,38,.68]])if(j>=a&&j<b&&d<(j-a)*w+1&&(j<b-1||i%3)){if(j-a<5||(d>(j-a)*w-2&&j<b-3&&i<14))return '#fff';return i<14?'#3f8f7c':'#2b6b66'}if(j>=37&&d<2.5)return '#7d4a2a';return 0});
const rnd=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const paint=(w,h,f)=>{const c=mk(w,h),x=c.getContext('2d');f((col,a,b,ww=1,hh=1)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),ww,hh)},x);return c};
const lobed=(w,C,cols,trunk)=>shape(w,46,(i,j)=>{const hit=(a,b)=>C.some(q=>circ(i+a,j+b,...q));if(hit(0,0))return !hit(-3,-3)&&(i<w*.62)?cols[0]:!hit(3,4)?cols[2]:cols[1];return trunk(i,j)});
const stem=(x,a,b)=>(i,j)=>j>22&&Math.abs(i-x)<2.5+(j>43?1:0)?(i<x?a:b):0;
const MAPLE=(a,b,c)=>lobed(35,[[17,9,8],[9,17,8],[25,17,8],[17,21,10]],[a,b,c],stem(17,'#8f5b3a','#6b3f28'));
const SAKURA=lobed(38,[[10,16,8],[18,9,8],[28,14,8],[7,22,5],[31,22,5],[19,19,8]],['#ffe3ec','#ffb9cd','#ef8fae'],(i,j)=>{if(j>43)return Math.abs(i-19)<4?'#7a4a44':0;const l=19-(38-j)*.62,q=19+(38-j)*.6;if(j>37)return Math.abs(i-19)<2.2?(i<19?'#99625a':'#7a4a44'):0;return j>22&&(Math.abs(i-l)<1.6?'#99625a':Math.abs(i-q)<1.6?'#7a4a44':0)});
const PAGODA=shape(44,56,(i,j)=>{const d=Math.abs(i-21.5);if(j<7)return d<(j==3||j==6?2:1)?'#e8b23c':0;if(j>53)return d<17?'#cfcabb':0;const n=Math.floor((j-7)/9.3),k=Math.floor((j-7)%9.3),w=5+n*2.2;if(n>4)return 0;
  if(k<3){const e=n?w+k*1.6+1:1+k*3;if(d<e)return k==2?'#24392f':'#3f6350';return k==(n?1:2)&&d<w+6.5&&d>=w+3&&n?'#24392f':0}
  if(d>=w-.5)return 0;if(k==3)return '#a9b06a';if(k>=8)return '#8f9a5c';const m=(i-21.5+60)%5;return k>4&&k<8&&m>1.4&&m<3.6&&d<w-1.5?'#2c3a30':'#ecebb4'});
/* one small landmark per island, all the same size */
const PAVILION=shape(44,38,(i,j)=>{const d=Math.abs(i-21.5);if(j<4)return d<1.5?'#ffc928':0;if(j<15){const e=2+(j-4)**1.45*.62;if(d<e)return j>12?'#ffc928':(i+j)%4==0?'#4a6a72':'#5f8790';return 0}if(j<17)return d<17?'#c8372d':0;if(j>34)return d<21?'#d8d2c6':0;if(d>13&&d<16||d>4.5&&d<6.5)return '#c8372d';if(j>28&&d<15)return j==29||i%3==0?'#a52c24':0;return j<20&&d<14?'#7c2a22':0});
const CABIN=shape(44,38,(i,j)=>{const d=Math.abs(i-21.5);if(i>30&&i<36&&j>1&&j<14)return j<4?'#e8e2d8':'#8c7f78';if(j>4&&j<20){if(d<(j-4)*1.38)return j>17?'#7a3b22':((i+(j>>2)*3)%6<1||j%4==0)?'#6d3a2b':'#8f4d36';return 0}if(j<20||d>17)return 0;if(d<4.5&&j>24)return i==24&&j==31?'#ffc928':'#4e8a7a';for(const x of[7,30])if(i>=x&&i<x+7&&j>23&&j<31)return i==x+3||j==27?'#7a3b22':'#ffe08a';return j%4==3?'#a5673a':d>15?'#e0a868':'#cd8f52'});
const GUARD=shape(44,38,(i,j)=>{const d=Math.abs(i-21.5);if(i==21&&j<6)return '#fff';if(i>21&&i<29&&j<4)return '#f4553d';if(j>=6&&j<11)return d<9+(j-6)*1.8?'#f4553d':0;if(j>=11&&j<25&&d<12)return j<13?'#e8fbf6':d<7&&j<21?(d<1?'#fff':'#2f6f8f'):i%4==0?'#4fc4b8':'#6fdccd';if(j>=25&&j<28)return d<19?'#fff6dc':0;if(j>=28){if(Math.abs(d-(9+(j-28)*.5))<1.6)return '#fff6dc';if(i>26&&Math.abs(i-(j+6))<2)return '#ffd98a'}if(j>19&&j<25&&d>17&&d<19)return '#fff6dc';return 0});
const CAFE=shape(44,38,(i,j)=>{const d=Math.abs(i-21.5);if(j<3)return d<13?'#fff':0;if(j<5)return d<17?'#fff':0;if(j<19){if(d>=17)return 0;if(d>5&&d<13&&j>7&&j<16)return d<6||d>12||j==11?'#6b3a2c':'#ffdb7d';return j%4==0||(i+(j>>2)*3)%7==0?'#8f4a38':'#a85a43'}if(j<27)return d<21?(j==19||j==26?'#ffcc66':'#4a2a26'):0;if(j<31)return d<20?(Math.floor(i/4)%2?'#fff3dc':'#d9574a'):0;return d<17?(d<3.5?(i==24&&j==34?'#4a2a26':'#7a4532'):d>5&&d<16?(d>9&&d<12&&j>33&&j<36?'#8a4a34':'#ffdb7d'):'#6b3a2c'):0});
const TABLE=art([".....WW.........","....W...........",".....W..........","...RRRR.........","...RRRRR........","BBBBBBBBBBBB....",".bbbbbbbbbb.....",".....bb.........",".....bb....RRRR.",".....bb.....bb..",".....bb.....bb..","...bbbbbb..bbbb."],{W:'#ffffff',R:'#f4553d',B:'#d9a066',b:'#7a4a34'});
const CLOCK=shape(26,56,(i,j)=>{const d=Math.abs(i-12.5);if(j<4)return d<1.2||(d>6&&d<8&&j>1)?'#e8b23c':0;if(j<10)return d<(j-3)*1.7?'#4d6b5c':0;if(j<12)return d<12?'#e8b23c':0;if(j<29){if(d>10)return 0;const q=(i-12.5)**2+(j-20)**2;if(q<58){if(q>44)return '#e8b23c';if((i==12&&j<21&&j>14)||(j==20&&i>11&&i<17))return INK;if((i==12&&(j==14||j==26))||(j==20&&(i==7||i==18)))return '#8a7a5a';return '#fffbe8'}return i>17?'#3a5447':'#4d6b5c'}if(j<31)return d<12?'#e8b23c':0;if(j<47){if(d>7.5)return 0;return d<4.5&&j>32&&j<45?((i+j)%5==0?'#fff':'#ffd98a'):d>6?'#3a5447':'#4d6b5c'}if(j<49)return d<10?'#e8b23c':0;return d<10+(j>52?2:0)?(i>17?'#3a5447':'#4d6b5c'):0});
const TOWERS=shape(60,56,(i,j)=>{const J=j+15,win=(a,b,c)=>i%3==1&&J%4>1?((i*7+J*13)%11<5?'#ffe27a':b):i>c?b:a;if((i==23||i==30)&&J<27)return J%4<2?'#f4553d':'#fff';
  if(i>=18&&i<36&&J>=(i<24?33:i<31?25:39))return win('#3d4a78','#2b3459',31);
  if(i>=40&&i<56){const d=Math.abs(i-47.5);if(d<5+(J-40)*.08&&J>42)return win('#b5694a','#8a4a38',50);if((i==46||i==49)&&J>36&&J<=42)return '#fff'}
  if(i>=3&&i<16&&J>50-(i-3)*.5)return win('#6fa8d8','#4b7fb4',11);return J>67&&i>1&&i<58?'#7d86a8':0});
const ARCH=shape(36,15,(i,j)=>{const m=Math.abs(i-17.5),top=11-10*Math.sqrt(Math.max(0,1-(m/18)**2));if(j<top)return 0;if(m<7&&(m/7)**2+((j-15)/7)**2<1)return 0;return j<top+1.5?'#fff':i%6==0&&j<top+3?'#fff':(i+(j>>1)*3)%8==0?'#bdb6a8':'#ded8cb'});
const LAMP=shape(17,46,(i,j)=>{const d=Math.abs(i-8);if(j<3)return d<3?'#fff':0;if(j<10)return d<4-(j>7?1:0)?(d<2.5?'#fff3b0':'#ffd35c'):0;if(j==14&&d<7)return '#4c587f';if(j>11&&j<19&&circ(i,j,8,16,4.5))return circ(i,j,8,16,1.8)?0:(i+j)%4==0?'#f4553d':'#2f8f5a';return j>42?(d<4?'#38426a':0):d<1.2?'#4c587f':0});
const TREES={hangzhou:[WILLOW,SAKURA],vancouver:[MAPLE('#ff9a5c','#e8502f','#b8301f'),MAPLE('#ffe07a','#f7a62b','#d9731c')],la:[PALM,PALM],chicago:[PINE,LAMP]},WOODS={...TREES,chicago:[PINE,PINE]};
const MARK={hangzhou:PAVILION,vancouver:CABIN,la:GUARD,chicago:CAFE},SIGHT={hangzhou:PAGODA,la:null,vancouver:CLOCK,chicago:TOWERS};
const TOP={hangzhou:['#d4ff8a','#8ee04e','#4cc552','#1f8a45'],vancouver:['#ffc45c','#ee8a35','#d4622b','#9a3d22'],la:['#fff6d2','#ffe9ae','#ffdf98','#e3b265'],chicago:['#ffffff','#f2f8ff','#cfe2f7','#8fb0d8']};
const SHRUB=Object.fromEntries(Object.entries({hangzhou:['#ff9db8','#4cb858'],vancouver:['#ffc23d','#d9532c'],la:['#ff8fb5','#3aa35a'],chicago:['#ffffff','#9fc3e0']}).map(([z,[a,b]])=>[z,shape(34,15,(i,j)=>{const C=[[7,11,6.5],[17,8,8],[27,11,6.5]];return C.some(c=>circ(i,j,...c))?(z=='chicago'?(C.some(c=>circ(i,j+4,...c))?b:a):(i*5+j*3)%11<2?a:b):0})]));
/* ---------- painted backdrops ---------- */
const ridge=(w,h,col,a,b,c,seed)=>paint(w,h,q=>{for(let x=0;x<w;x++){const y=h-(a+b*Math.sin(x/39+seed)+c*Math.sin(x/16+seed*2)+1.5*Math.sin(x/5));q(col,x,y,1,h)}});
const WL=[ridge(760,60,'#c3e3e6',38,12,5,1),ridge(760,50,'#9fd0cb',27,9,5,3),ridge(760,36,'#74b9a0',15,6,3,5)];
const CAUSEWAY=paint(520,26,q=>{for(let x=0;x<520;x++){const m=Math.abs(x-250);if(m<34){const top=17-14*Math.sqrt(1-(m/34)**2);for(let y=Math.floor(top);y<22;y++){if(m<10&&y>22-Math.sqrt(100-m*m)*1.05)continue;q(y<top+1?'#fffdf4':(x+(y>>1)*3)%7==0?'#b9b2a6':'#d8d2c6',x,y)}if(x%6==0)q('#fffdf4',x,top-3,1,3)}else{q('#5da777',x,17,1,3);q('#3f8a68',x,20,1,2)}}
  for(let n=0;n<30;n++){const x=6+n*17;if(Math.abs(x-250)<44)continue;const c=n%2?['#ffb3c8','#f08aa5']:['#a6d869','#73b355'];for(let j=0;j<11;j++)for(let i=-6;i<7;i++)if((n%2?(i*i+(j-3)**2<13||(Math.abs(i)-3)**2+(j-6)**2<12):i*i+(j-5)**2<32)||(!(n%2)&&j>4&&Math.abs(i)<6&&i%2==0))q(i>2||j>7?c[1]:c[0],x+i,5+j);q('#7d5a3c',x,14,1,4)}});
const LANTERN=shape(11,17,(i,j)=>{const d=Math.abs(i-5);if(j<4)return d<=j*.5?'#c9c4b8':0;if(j<6)return d<5?'#aaa598':0;if(j<12)return d<4?(circ(i,j,5,8.5,1.9)?'#ffd76b':'#d8d2c6'):0;return d<(j>14?4:2)?'#aaa598':0});
const SAMPAN=shape(42,16,(i,j)=>{if(j>10){const d=Math.abs(i-20.5);return d<20-(j-10)*1.8?(j==11?'#c68a4f':'#8a5630'):0}const d=(i-20)/11;if(j>10-9*Math.sqrt(Math.max(0,1-d*d))&&Math.abs(d)<1)return i<12||i>28?'#d8b06a':(i+j)%3?'#b98a48':'#d8b06a';if(i==35&&j>1)return '#6b4226';return 0});
const LOTUS=paint(26,12,q=>{for(const[x,y,w]of[[0,7,12],[13,9,11],[9,5,8]]){q('#2f8f68',x,y+1,w,2);q('#5cc48a',x+1,y,w-2,2)}q('#ff8fb0',5,2,5,4);q('#ffd0dc',6,1,3,3);q('#ffc928',7,3);q('#ff8fb0',17,5,4,3);q('#ffd0dc',18,4,2,2)});
const PEAKS=paint(760,64,q=>{for(let x=0;x<760;x++){let best=99,sh=0;for(let n=0;n<11;n++){const c=n*72+rnd(n)*30,t=6+rnd(n+40)*20,y=t+Math.abs(x-c)*(.72+rnd(n+9)*.25);if(y<best){best=y;sh=x>c}}for(let y=Math.floor(best);y<64;y++)q(y<best+9+rnd(x>>1)*7?(sh?'#d5def0':'#fff'):sh?'#8f9fc6':'#a8b8d8',x,y)}});
const forest=(h,pal,r,seed)=>paint(760,h,q=>{for(let n=0;n<170;n++){const row=n/170,x=rnd(n+seed)*760,y=h*.32+row*h*.5+(rnd(n*3+seed)-.5)*7,R=r*(.75+rnd(n+seed*2)*.5),c=pal[Math.floor(rnd(n*5+seed)*pal.length)];for(let j=-R|0;j<=R;j++)for(let i=-R|0;i<=R;i++){const e=R*R;if(i*i+j*j<e)q(i+j<-R*.7?c[0]:i+j>R*.6?c[2]:c[1],x+i,y+j)}}for(let x=0;x<760;x++)q(pal[0][2],x,h-5,1,5)});
const WOODS1=forest(46,[['#f4c08a','#e7a277','#d58b6c'],['#f8d795','#efc07b','#dfa66c'],['#eba089','#dc8474','#c86f66']],9,2),WOODS2=forest(38,[['#ff9a4a','#e0552f','#ab3322'],['#ffd65c','#f2a02c','#cc721e'],['#f77b4a','#cf3d2c','#97281f'],['#ffb84d','#e87a2a','#b9521f']],9,8);
const LEAF=['#e8502f','#ffb02e','#c9342a','#ff8a3a'].map(c=>[["...a...",".a.a.a.",".aaaaa.","aaaaaaa",".aaaaa.","..aaa..","...a..."],["..a....","..aa.a.","aaaaaa.",".aaaaaa","..aaaa.",".aa.a..","a......"]].map(R=>art(R,{a:c},false)));
const MALIBU=ridge(760,30,'#b77a9c',12,7,3,2);
const PIER=paint(330,70,q=>{for(let x=6;x<330;x+=14){q('#6b4a4a',x,46,2,24);q('#8a6258',x,46,1,24)}q('#c98f5e',0,42,330,3);q('#8a5a44',0,45,330,2);for(let x=0;x<330;x+=5)q('#fff1cf',x,38,1,4);q('#fff1cf',0,38,330,1);
  for(const[x,w,h,a,b]of[[14,26,16,'#f4553d','#fff1cf'],[44,20,12,'#2fb5a6','#ffe7a8'],[214,24,15,'#ffc928','#ffd9d2'],[300,24,14,'#4f7fe0','#fff1cf']]){q(b,x,42-h+5,w,h-5);for(let n=0;n<w+4;n++)q(n%6<3?a:'#fff',x-2+n,42-h,1,5);q('#7a4a5a',x+w/2-2,34,4,8)}
  for(let x=0;x<74;x++){const y=22-Math.sin(x/9)*9-Math.sin(x/21)*4;if(x%8==0)q('#fff',138+x-0,y+2,1,42-y-2);q('#ffd23d',138+x,y,1,2)}});
const TOWEL=c=>shape(34,30,(i,j)=>{const d=Math.abs(i-16.5);if(j<11){const e=Math.sqrt(1-((10.5-j)/11)**2)*15;return d<e?(Math.floor((i-16.5+30)/6)%2?c:'#fff'):0}if(j<27)return d<1?'#fff6dc':0;return i>3&&i<31?(i%8<4?c:'#fff1cf'):0});
const BRELLA=[TOWEL('#f4553d'),TOWEL('#2fb5a6'),TOWEL('#ff9dbb')];
const GULL=[0,1].map(k=>paint(9,5,q=>{const y=k?0:3;q('#fff',0,y,2,1);q('#fff',2,k?1:2,2,1);q('#fff',4,2,1,2);q('#fff',5,k?1:2,2,1);q('#fff',7,y,2,1)}));
/* the river at night */
const CITY1=paint(760,100,q=>{let x=0,n=0;while(x<760){const w=11+rnd(n)*15|0,h=34+rnd(n+70)*52|0;q(n%2?'#46407f':'#3b3872',x,100-h,w,h);if(rnd(n+5)>.7)q('#46407f',x+w/2,100-h-8,1,8);for(let j=100-h+3;j<98;j+=4)for(let i=2;i<w-2;i+=3)if(rnd(i*3+j*7+n)>.62)q(rnd(i+j)>.8?'#ff9ac0':'#e8b76a',x+i,j,1,2);x+=w+(rnd(n+9)*3|0);n++}});
const CITY2=paint(620,112,q=>{const B=112;
  const slab=(x,w,h,a,b,g=.5,gold='#ffdf80',step=3)=>{q(INK,x-1,B-h-1,w+2,h+1);q(a,x,B-h,w,h);q(b,x+w*.72,B-h,Math.ceil(w*.28),h);for(let j=B-h+3;j<B-2;j+=4)for(let i=1;i<w-1;i+=step)if(rnd(i*13+j*5+x)<g)q(rnd(i+j*3+x)>.86?'#fff':gold,x+i,j,step>3?2:1,2)};
  const base=(x,w,h,c)=>slab(x,w,h,c,'#2a2350',.6);
  base(0,20,38,'#4c4488');slab(22,20,66,'#2c3260','#1f244a',.55);slab(22,13,86,'#2c3260','#1f244a',.55);q('#fff',26,14,1,12);q('#fff',31,12,1,14);q('#f4553d',26,13);q('#f4553d',31,11);
  slab(46,20,48,'#7a4a6a','#5a3352',.55);slab(69,17,58,'#3f6ba8','#2f4f86',.6);
  for(const x of[92,113]){q(INK,x-1,B-64,19,64);for(let j=B-63;j<B;j++){const k=(j%4);for(let i=0;i<17;i++){const e=(i%6==0||i%6==5)&&k<2;if((i==0||i==16)&&k<2)continue;q(j>B-22?(k==0?'#6a6080':'#3a3358'):k==0?'#f6e2c0':e?'#7d6a80':rnd(i*5+j*3+x)>.45?'#ffcf66':'#a58a86',x+i,j)}}q('#d9c6b0',x+5,B-68,7,4)}
  slab(136,22,42,'#5a4a8a','#40356a',.6);
  slab(164,34,52,'#8fb4dc','#5f86ba',.42,'#fff0b0',2);slab(164,27,68,'#8fb4dc','#5f86ba',.42,'#fff0b0',2);slab(170,18,80,'#9cc0e6','#6a92c4',.42,'#fff0b0',2);q('#e8f4ff',178,18,2,14);q('#fff',179,13,1,6);for(const[y,x,w]of[[44,164,27],[60,164,34],[32,170,18]])q('#e8f4ff',x,y,w,1);
  slab(204,30,44,'#fff1d6','#dcc4a8',.35,'#ffb84d');slab(213,12,66,'#fff1d6','#dcc4a8',.2,'#ffb84d');q('#fff1d6',216,40,6,6);q('#fff1d6',218,34,2,6);q(INK,215,52,7,7);q('#ffe27a',216,53,5,5);q(INK,218,54,1,2);q(INK,218,55,2,1);
  slab(240,22,60,'#c9a98f','#9c7c70',.4,'#ffcf66');for(let n=0;n<5;n++)q('#c9a98f',241+n*5,46,2,7);slab(245,12,72,'#c9a98f','#9c7c70',.35,'#ffcf66');
  slab(268,20,40,'#53478c','#3d3470',.6);slab(291,16,54,'#b5556f','#873c58',.55);
  for(let j=B-88;j<B;j++){const w=7+(j-(B-88))*.085,c=326;q(INK,c-w-1,j,w*2+2);q('#2b2850',c-w,j,w*2);if(j%4<2)for(let i=-w+1;i<w-1;i+=3)if(rnd(i*3+j)>.5)q('#ffd873',c+i,j);const z=(j-(B-88))%22,k=w-(z/22)*w*2;q('#6a64a0',c+k,j);q('#6a64a0',c-k,j)}q('#fff',322,14,1,10);q('#fff',329,14,1,10);
  slab(344,18,46,'#476fb0','#345489',.6);slab(366,15,80,'#e6e2f2','#b9b3d2',.4,'#ffcf66');slab(385,24,50,'#6a4a86','#4c3566',.6);slab(412,16,62,'#c9705a','#94493f',.5);slab(431,22,40,'#4c4488','#362f66',.6);slab(456,14,70,'#6fa0d0','#4c78aa',.5,'#fff0b0');slab(474,24,48,'#8a4a6a','#653350',.6);slab(501,18,58,'#3d4a88','#2c3668',.6);slab(522,26,38,'#5a4a8a','#40356a',.6);slab(551,16,64,'#7a5a9a','#583f74',.6);slab(570,24,44,'#476fb0','#345489',.6);slab(597,23,54,'#4c4488','#362f66',.6)});
const BRIDGE=paint(150,34,q=>{q('#7e2f45',18,14,114,3);q('#b04a5c',18,14,114,1);for(let x=18;x<132;x++){const m=Math.abs(x-75)/57,y=19+12*m*m;q('#b04a5c',x,y,1,2);if(x%7==4)q('#8f3a50',x,16,1,y-15)}
  for(const x of[4,130]){q(INK,x-1,2,18,32);q('#f0dfc4',x,8,16,26);q('#c9b294',x+11,8,5,26);q('#4f8a7c',x-1,4,18,4);q('#4f8a7c',x+3,1,10,3);q('#ffd35c',x+5,12,5,6);q('#ffd35c',x+5,23,5,5)}});
const CRUISE=shape(58,16,(i,j)=>{if(j>9)return i>j-9&&i<57-(j-9)*2?(j==10?'#ffd35c':'#fff'):0;if(j>3)return i>7&&i<47?(j<5?'#fff':i%5<3?'#ffe27a':'#d65b72'):0;return i>14&&i<36&&j>0?(j==1?'#fff':i%4<2?'#ffe27a':'#8fb4dc'):0});
/* ---------- the boat: cardinal and gold ---------- */
const TINY={F:'777444',G:'34557',I:'72227',H:'55755',T:'72222',O:'75557',N:'57775',' ':'00000'};Object.assign(TINY,{N:'65555',J:'11157',A:'75755',Z:'71247',B:'65656',R:'65655',L:'44447',U:'55557',E:'74647',S:'74717'});TINY.F='74644';TINY.G='74557';
function tiny(x,s,X,Y,c){x.fillStyle=c;[...s].forEach((ch,n)=>[...TINY[ch]].forEach((r,j)=>{for(let b=0;b<3;b++)if(+r&(4>>b))x.fillRect(X+n*4+b,Y+j,1,1)}))}
TINY.N='57775';TINY.C='74447';
const CARD='#990000',GOLD='#ffcc00';
const HULL=shape(42,14,(i,j)=>{const d=Math.abs(i-20.5);if(d>21-j*.62)return 0;return j<2?GOLD:j<11?CARD:'#6d0000'});
const SAIL=shape(24,28,(i,j)=>i<2?'#8a4520':j<25&&i<24-(j<3?3-j:0)?(j<2||j>22||i>21?GOLD:CARD):0);
const FLAG=["WW.WW..WWW...WWW.", "WW.WW.WWWWW.WWWWW", "WW.WW.WW.WW.WW.WW", "WW.WW.WW....WW...", "WW.WW.WWWW..WW...", "WW.WW..WWWW.WW...", "WW.WW....WW.WW...", "WW.WW.WW.WW.WW.WW", "WWWWW.WWWWW.WWWWW", ".WWW...WWW...WWW."];
const boat=(s,d)=>{const c=mk(56,46),x=c.getContext('2d');x.save();if(d<0){x.translate(56,0);x.scale(-1,1)}x.drawImage(SAIL,27,1);x.drawImage(s,0,0,18,22,8,11,18,22);x.drawImage(HULL,5,30);x.restore();
  x.drawImage(art(FLAG,{W:GOLD},false),d<0?8:31,9);tiny(x,'FIGHT ON',d<0?13:12,34,GOLD);return c};
const BOAT=Object.fromEntries(['idle','blink','j'].map(k=>[k,{1:boat(GIRL[k],1),'-1':boat(GIRL[k],-1)}]));
/* silicone squishies: k = how fast it comes back, c = how little it wobbles */
const FACE=(i,j,x,y)=>((i==x-5||i==x+5)&&j>=y&&j<y+3)||(j==y+3&&Math.abs(i-x)<2)||(j==y+2&&Math.abs(i-x)==2),CHEEK=(i,j,x,y)=>j>y+1&&j<y+4&&Math.abs(Math.abs(i-x)-8)<2,GLOSS=(i,j,x,y)=>circ(i,j,x,y,2.4)||circ(i,j,x+4,y-1,1.2);
const TOYS=[
  {n:'Bear',z:'小熊',k:60,c:9,s:shape(30,22,(i,j)=>{if(j<8&&(circ(i,j,6,5,4)||circ(i,j,23,5,4)))return circ(i,j,6,5,1.8)||circ(i,j,23,5,1.8)?'#ff9dbb':'#ffd9e6';if(((i-14.5)/14.5)**2+((j-13)/9)**2>1)return 0;if(FACE(i,j,15,11))return INK;if(CHEEK(i,j,15,11))return '#ff8fb0';if(GLOSS(i,j,8,8))return '#fff';return j>18?'#f7b3c9':'#ffd9e6'})},
  {n:'Steamed bun',z:'包子',k:16,c:8,s:shape(30,22,(i,j)=>{const x=i-14.5;if((x/14.5)**2+((j-14)/(j<14?12:8))**2>1)return 0;if(FACE(i,j,15,12))return INK;if(CHEEK(i,j,15,12))return '#ffb3b3';if(j<8&&j>2&&(Math.abs(Math.abs(x)-(j-1)*.9)<.6||Math.abs(x)<.6))return '#dcc3a0';if(GLOSS(i,j,6,11))return '#fff';return j>18?'#ecd5b4':'#fff3dd'})},
  {n:'Peach',z:'桃子',k:30,c:6,s:shape(28,25,(i,j)=>{if(j<6&&((i-18)/5)**2+((j-3)/2.4)**2<1)return '#58b368';if(!(circ(i,j,9,14,9.6)||circ(i,j,18,14,9.6)||j>13&&Math.abs(i-13.5)<(26-j)*1.1))return 0;if(j<13&&Math.abs(i-13.5-(13-j)*.15)<.7)return '#f0708a';if(FACE(i,j,14,14))return INK;if(CHEEK(i,j,14,14))return '#ff6f8f';if(GLOSS(i,j,5,10))return '#fff';return j>19?'#ff9d9d':j<10?'#ffc9b8':'#ffb5ac'})},
  {n:'Cat paw',z:'猫爪',k:45,c:12,s:shape(28,24,(i,j)=>{const b=((i-13.5)/13.5)**2+((j-13.5)/10.5)**2<1,t=[[4,7],[10,4],[17,4],[23,7]];if(!b&&!t.some(q=>circ(i,j,q[0],q[1],4.4)))return 0;if(t.some(q=>circ(i,j,q[0],q[1]+.5,2.3)))return '#ff9db0';if(((i-13.5)/6.5)**2+((j-15.5)/4.6)**2<1)return circ(i,j,11,13,1.5)?'#ffd9e0':'#ff9db0';return j>20?'#dfd3ea':'#fffaf4'})},
  {n:'Pudding',z:'布丁',k:140,c:3.2,s:shape(28,22,(i,j)=>{const x=Math.abs(i-13.5),w=8+j*.27+(j>18?-.6:0);if(x>w||j<1&&x>6)return 0;if(j<6+(i%7<3?2:0))return GLOSS(i,j,9,2.5)?'#d99a5b':'#9a5528';if(FACE(i,j,14,11))return INK;if(CHEEK(i,j,14,11))return '#ff9d6b';return j>18?'#f0b93f':'#ffdb70'})}];
const EMPTY=boat(mk(18,22),1);
const WHALE=shape(36,19,(i,j)=>{if(i<9&&j<8&&Math.abs(i-4)>j*.4-1&&j<7)return '#3f63d8';if(i>2&&i<9&&j>=6&&j<13)return '#3f63d8';if(((i-20)/15)**2+((j-11)/8)**2>1)return 0;if(i==28&&j>8&&j<11)return INK;if(j>13&&i>12)return '#dbe9ff';return j<6?'#7f9bff':'#4f76ee'});
const BOTTLE=art(["...NN...","...cc...","..cccc..",".cWWWWc.",".cWMWWc.",".cWWWWc.",".cWWMWc.","..cccc.."],{N:'#8a4520',c:'#8cf0dc',W:'#fff6dc',M:'#f4553d'});
const BOARD=(a,b)=>shape(7,20,(i,j)=>{const d=Math.abs(i-3);return d<=3.4*Math.sqrt(Math.max(0,1-((j-10)/10.5)**2))?(d<1?b:a):0});
const mapIsle=z=>{const T=TOP[z],snow=z=='chicago';const f=(i,j,x,y,rx,ry)=>{const a=Math.atan2((j-y)/ry,(i-x)/rx),r=1+.04*Math.sin(a*3+1)+.025*Math.sin(a*5+2);return((i-x)/rx)**2+((j-y)/ry)**2<r*r};
  const c=shape(98,90,(i,j)=>{if(f(i,j,49,69,39,12))return f(i,j,49,67,38,11)?((i*3+j*7)%23<2?T[0]:T[1]):T[3];if(f(i,j,49,70,43,15))return snow?'#dfeaf8':'#ffe3a0';if(f(i,j,49,74,43,13))return snow?'#8fa9cf':'#d99a52';return 0});
  const x=c.getContext('2d'),m=SIGHT[z],t=WOODS[z],at=(q,X,Y)=>x.drawImage(q,Math.round(X-q.width/2),Math.round(Y-q.height));
  at(t[0],20,71);at(t[1],80,71);
  if(z=='hangzhou'){at(m,45,71);x.fillStyle='#5cc3c0';for(let j=-4;j<=4;j++){const w=Math.round(Math.sqrt(1-(j/5)**2)*19);x.fillRect(66-w,72+j,w*2,1)}at(ARCH,66,74);at(LANTERN,34,77);at(LOTUS,62,80)}
  else if(z=='la'){x.fillStyle=INK;x.fillRect(32,66,36,6);x.fillStyle='#f4553d';x.fillRect(33,67,34,4);x.fillStyle='#fff';for(let i=33;i<67;i+=6)x.fillRect(i,67,3,4);at(BOARD('#2fb5a6','#fff'),29,78);at(BOARD('#ffc928','#f4553d'),71,79)}
  else if(z=='vancouver'){at(m,50,75);at(SHRUB[z],27,79)}
  else at(m,50,75);
  return c};
const ZN=Object.keys(SITE.zones),MAP=Object.fromEntries(ZN.map((z,i)=>[z,mapIsle(z)]));
const ISLE={hangzhou:{hz:34,sky:['#a5dcf2','#ffe9ee'],sea:'#7ccfca',trees:[130,206,322,440]},vancouver:{hz:20,sky:['#6db8ea','#ffeccb'],sea:'#4f93b8',trees:[128,190,240,322,350,432]},
  la:{hz:36,sky:['#ff8a72','#ffe29a'],sea:'#35b3cc',trees:[136,212,324,436]},chicago:{hz:24,sky:['#1d1b4b','#c9578f'],sea:'#252a63',night:1,trees:[128,206,322,442]}};
for(const z in ISLE)Object.assign(ISLE[z],{L:520,mark:88,x:[158,272,386]});Object.assign(ISLE.chicago,{L:748,x:[158,272,386,500,614],trees:[128,206,322,436,556,670]});
const AIR={hangzhou:['#ffb3c8','#ff8fb0','#fff'],vancouver:['#f4703d','#ffbd38','#c93f2c'],la:['#fff3b0','#ffd76b'],chicago:['#ffffff','#e6f0ff']};
function season(z,x0,y0,w,h,n){if(calm)return;if(z=='vancouver'&&mode=='level'){for(let k=0;k<n;k++){const y=((k*41+t*(9+k%4*3))%h+h)%h,x=((k*61-t*8+Math.sin(t*1.4+k)*10-cam*.6)%w+w)%w;g.drawImage(LEAF[k%4][Math.floor(t*2.5+k)%2],Math.round(x0+x),Math.round(y0+y))}return}const C=AIR[z];for(let k=0;k<n;k++){const sp=z=='chicago'?9+k%4*3:z=='la'?-3-k%3:7+k%5*2,y=((k*37+t*sp)%h+h)%h,x=((k*53+t*(z=='la'?2:-6)+Math.sin(t*1.3+k)*7)%w+w)%w;g.fillStyle=C[k%C.length];if(z=='la'&&Math.sin(t*3+k*2)<0)continue;g.fillRect(Math.round(x0+x),Math.round(y0+y),z=='la'||k%3?1:2,z=='chicago'&&k%3==0?2:1)}}
/* ---------- state ---------- */
const items=SITE.items.map((d,i)=>{const n=SITE.items.slice(0,i).filter(o=>o.zone==d.zone).length;return{...d,i,x:ISLE[d.zone].x[n]??ISLE[d.zone].x[0]+n*75,hit:false,b:0,spr:block(d.color,d.icon),ok:block('done')}});
const of=z=>items.filter(i=>i.zone==z),done=z=>of(z).every(i=>i.hit),all=()=>items.every(i=>i.hit);
const liked=new Set();let sign=null,mode='map',zone=null,S=4,W=0,H=0,GY=0,BY=0,cam=0,land=null;
const p={x:60,y:0,vy:0,dir:1,run:0,moving:false};
let target=null,pending=null,coins=0,parts=[],flyers=[],keys={},t=0,last=0,cleared=false,night=0,starK=0,pickups=[],chicks=[],shake={},ding=0,mill=0;
const b={x:0,y:0,dir:1,path:null,wave:3},whale={k:0},bottles=SITE.secrets.map(()=>({found:false,x:0,y:0})),sq={out:false,hold:false,s:0,v:0,n:0,say:0,i:0};let hover=null;
const place={},home={x:0,y:0},small=()=>innerWidth<=820&&innerHeight>innerWidth;
const L=()=>ISLE[zone].L;
function size(){const w=innerWidth,h=innerHeight;S=mode=='map'?(small()?Math.max(w<340?1:2,Math.min(Math.floor(w/187),Math.floor(h/330))):Math.max(2,Math.floor(Math.min(w/340,h/215)))):Math.max(w<700?3:2,Math.floor(h/178));
  W=Math.ceil(w/S);H=Math.ceil(h/S);cv.width=W;cv.height=H;cv.style.width=W*S+'px';cv.style.height=H*S+'px';
  title();if(mode=='map'){const hb=$('#hero').getBoundingClientRect().bottom/S,hh=h/S;let P;
    if(small()){const gap=Math.min(94,Math.max(80,(hh-hb-58-34-54)/1)),y=Math.max(hb+56,hh*.36);const y2=Math.min(y+gap,hh-34-52);P=[[.25,y],[.75,y],[.25,y2],[.75,y2]];home.y=Math.min(hh-9,y2+34+45)}
    else{P=[[.165,hh*.37],[.835,hh*.37],[.235,hh*.79],[.765,hh*.79]];home.y=hh*.93}home.x=w/S/2;
    ZN.forEach((z,i)=>{place[z]={x:Math.round(w/S*P[i][0]),y:Math.round(P[i][1])};const e=isle[z];e.classList.toggle('up',i<2);e.style.width=100*S+'px';e.style.height=(small()?103:98)*S+'px'});
    whale.x=w/S*(small()?.13:.055);whale.y=small()?home.y-4:hh*.6;const B=small()?[[.93,home.y-3],[.8,home.y-12],[.295,home.y-2],[.93,home.y-25]]:[[.955,hh*.6],[.035,hh*.93],[.965,hh*.94],[.4,hh*.6]];bottles.forEach((q,n)=>{q.x=w/S*B[n%4][0];q.y=B[n%4][1]})}
  else{GY=small()?H-Math.round(H*.27):H-Math.min(44,Math.round(H*.24));BY=GY-48;ground();
    for(const it of items){it.el.style.width=Math.max(26*S,44)+'px';it.el.style.height=38*S+'px'}}
}
const hub=()=>({x:home.x,y:home.y});
const dock=z=>{const q=place[z],s=q.x<home.x?1:-1;return small()?{x:home.x,y:q.y+(q.y<home.y-90?30:38)}:q.y<innerHeight/S/2?{x:q.x+s*62,y:q.y+37}:{x:q.x+s*66,y:Math.min(q.y+16,innerHeight/S-8)}};
function ground(){const n=L(),d=H-GY;land=shape(n,d,(i,j)=>{const e=Math.min(i,n-1-i),k=e-(34-j*1.5);if(k<0)return 0;if(k<9||(e<34&&j<20))return zone=='chicago'?(j>17?'#b4c9e8':k<2?'#fff':'#e6effb'):j>17?'#e8b56a':k<2?'#fff3c4':'#ffe3a0';
    if(j<9){const lip=zone=='chicago'?4+(i%23<9?1:0):6+Math.round(2*Math.sin((i+.5)/16*Math.PI*2));if(j<=lip)return TOP[zone][j==0?0:j<3?1:j==lip?3:2]}
    return SOILPX[zone][((j%24)*24+i%24)]})}
const EARTH={hangzhou:['#c9824e','#dfa06a','#d3925d'],vancouver:['#96492d','#b9653d','#a95735'],la:['#f3cd8b','#fbe0ab','#e6b873']};
const SOILPX=Object.fromEntries(ZN.map(z=>[z,Array.from({length:576},(_,n)=>{const i=n%24,j=n/24|0;if(z=='chicago'){const x=(i+(j>>3)%2*6)%12;return j%8==7||x==11?'#3c4470':j%8==0||x==0?'#7d88b4':(j>>3)*7+(i+(j>>3)%2*6)/12%2>7&&(j>>3)==1?'#66709c':'#5c6692'}const E=EARTH[z],b=z=='la'?circ(i,j,7,8,1.6)||circ(i,j,18,18,1.6)||circ(i,j,17,5,1.1):circ(i,j,6,6,4.5)||circ(i,j,18,17,4.5)||circ(i,j,18,5,2.3)||circ(i,j,6,18,2.3);return b?((j+i)%24<12?E[1]:E[2]):E[0]})]));
/* ---------- sound (off until asked) ---------- */
let ac=null,snd=true;try{snd=localStorage.getItem('raquel-sound')!='off'}catch{}
// 浏览器规定：访客第一次点击或按键之后才能出声，所以在那一刻打开声音
const wake=()=>{if(!snd)return;ac??=new AudioContext();if(ac.state!='running')ac.resume().catch(()=>{})};for(const t of['pointerdown','pointerup','click','keydown'])addEventListener(t,wake,true);
function beep(notes,type='square',v=.04){if(!snd||!ac)return;let at=ac.currentTime;for(const[f,d]of notes){const o=ac.createOscillator(),k=ac.createGain();o.type=type;o.frequency.value=f;k.gain.setValueAtTime(v,at);k.gain.exponentialRampToValueAtTime(.0001,at+d*1.6);o.connect(k).connect(ac.destination);o.start(at);o.stop(at+d*1.7);at+=d}}
const sfx={coin:()=>beep([[740,.05],[932,.05],[1480,.14]]),jump:()=>beep([[300,.04],[380,.04],[470,.05]],'triangle',.09),sail:()=>beep([[392,.08],[494,.08],[587,.12]],'triangle',.09),bell:()=>beep([[660,.3],[523,.4]],'sine',.12),win:()=>beep([[523,.12],[587,.12],[784,.12],[698,.12],[880,.12],[1047,.4]])};
/* ---------- effects ---------- */
function stats(){const n=items.filter(i=>i.hit).length;$('#stars').textContent=n+'/'+items.length+say(' found',' 已找到');document.querySelectorAll('.pips b').forEach((b,i)=>b.classList.toggle('on',i<n));
  for(const z of ZN){const f=of(z),k=f.filter(i=>i.hit).length;isle[z].querySelector('em').textContent=k+'/'+f.length;isle[z].classList.toggle('done',k==f.length);isle[z].setAttribute('aria-label',say(`${SITE.zones[z].label.en}: ${SITE.zones[z].small.en}, ${k} of ${f.length} found`,`${SITE.zones[z].label.zh}：${SITE.zones[z].small.zh}，已找到 ${k}/${f.length}`))}}
function coin(x,y,n=1){coins+=n;for(let i=0;i<n;i++)flyers.push({x:x+(i-(n-1)/2)*9,y,vy:-150-Math.random()*40*(n>1),vx:(i-(n-1)/2)*14,a:0});spark(x,y,6);sfx.coin();stats()}
function spark(x,y,n,cols=['#fff','#ffd02e','#ff7a93']){if(calm)n=Math.min(n,4);for(let i=0;i<n;i++){const a=Math.random()*6.3,v=20+Math.random()*60;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,l:.4+Math.random()*.5,c:cols[i%cols.length],g:120})}}
function boom(x,y){const c=[['#ffd02e','#fff'],['#ff7a93','#fff'],['#3fe0c8','#fff'],['#ff8a1f','#ffd02e']][Math.random()*4|0];for(let i=0;i<34;i++){const a=i/34*6.283,v=i%2?70:42;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1+Math.random()*.4,c:c[i%2],g:35})}}
/* ---------- moving between map and islands ---------- */
let iris=null;
function wipe(f){if(iris)return;if(calm){f();return}iris={k:0,f}}
function setMode(m,z=null){mode=m;zone=z;parts=[];flyers=[];target=pending=null;keys={};document.body.dataset.mode=m;$('#zone').replaceChildren();
  for(const it of items)it.el.hidden=it.zone!=z;for(const q of ZN)isle[q].hidden=m!='map';$('#hero').hidden=m!='map';$('#back').hidden=$('#from').hidden=m=='map';size();
  if(m=='map'){const d=z0&&!small()?dock(z0):hub();b.x=d.x;b.y=d.y;b.path=null;b.wave=2;if(all()&&!cleared)win()}
  else{z0=z;p.x=30;p.y=0;p.dir=1;cam=want();target=small()?of(z)[0].x-30:46;zoneTitle();
    pickups=[];for(let x=60;x<L()-45;x+=19)if(!of(z).some(a=>Math.abs(a.x-x)<24)&&Math.abs(x-ISLE[z].mark)>27&&!(z=='chicago'&&Math.abs(x-303)<20)&&!done(z))pickups.push({x,y:12,on:true});chicks=[L()*.4,L()*.75].map(x=>({x,o:x,d:1,j:0}))}}
let z0=null;
function zoneTitle(){const n=tt(SITE.zones[zone].label),h=el('h2');h.setAttribute('aria-label',n);h.append(pixelText(n,'#fff',small()?Math.min(3,Math.floor((innerWidth-24)/(n.length*8+2)*2)/2):4));$('#zone').replaceChildren(h)}
function visit(z){if(iris||b.path?.z)return;if(mode=='level'){if(z!=zone)wipe(()=>setMode('level',z));return}
  const d=dock(z),q=hub(),n=Math.hypot(d.x-b.x,d.y-b.y);sfx.sail();if(calm||n<6){wipe(()=>setMode('level',z));return}
  b.path={x0:b.x,y0:b.y,cx:q.x,cy:q.y,x1:d.x,y1:d.y,k:0,T:Math.min(1.5,.5+n/160),z}}
function leave(){wipe(()=>setMode('map'))}
const SQX=303,PER=2;/* a new toy after every 2 squeezes */
function squish(){sq.hold=true;if(!sq.out){sq.out=true;coin(SQX,GY-24,5)}else if(sq.n&&sq.n%PER==0){sq.i=(sq.i+1)%TOYS.length;sq.s=0;sq.v=0;spark(SQX,GY-20,5,['#ffd23f','#ffb3c8','#fff'])}sq.n++;sq.say=3.2;beep([[330,.05],[240,.07]],'triangle',.1)}
function unsquish(){if(!sq.hold)return;sq.hold=false;beep([[260,.05],[390,.06],[520,.09]],'triangle',.1)}
const sqLine=()=>{const n=Math.ceil(sq.n/PER);return sq.n<2?say('You found my squishy! Press and hold.','被你发现了，我的捏捏！按住试试。'):n>TOYS.length||n==TOYS.length&&sq.n%PER==0?say('I have a few hundred more at home.','家里还有好几百个呢。'):sq.n%PER?say(TOYS[sq.i].n+'!',TOYS[sq.i].z+'！'):say('So slow. So soft. Try the next one!','慢慢的，软软的。再换一个！')};
function jump(){if(p.y==0){p.vy=205;sfx.jump()}}
function walk(x){pending=null;target=Math.max(40,Math.min(L()-40,x))}
function go(i){pending=i;target=items[i].x;if(calm){p.x=target;cam=want()}}
function bump(it){p.vy=-60;it.b=1;pending=null;target=null;const first=!it.hit;it.hit=true;it.el.classList.add('done');it.el.setAttribute('aria-label',tt(it.label)+say(', found','，已找到'));coin(it.x,BY-26,first?3:1);const z=zone;setTimeout(()=>{if(zone==z)show(it)},calm?50:620)}
/* ---------- panels ---------- */
const dlg=$('#panel'),box=$('#panel .box');
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;txt=tt(txt);if(txt)e.textContent=txt;return e}
const para=x=>tt(x).split('\n').map(v=>el('p','',v));
function link(label,url,cls='btn'){if(!url)return el('span','soon',say('Link coming soon','链接很快就来'));const a=el('a',cls,label);a.href=url;if(!url.startsWith('mailto:')){a.target='_blank';a.rel='noopener'}return a}
function btn(label,cls,f){const b=el('button','btn '+cls,label);b.onclick=f;return b}
function rows(l){const u=el('ul','rows');for(const[a,b]of l){const i=el('li');i.append(el('b','',a),el('span','',b));u.append(i)}return u}
function fill(title,...kids){dlg.classList.remove('wide');box.className='box chip';box.replaceChildren(el('h2','',title),...kids);box.scrollTop=0}
function card(title,...kids){if(dlg.open)return;fill(title,...kids);dlg.showModal()}
const acts=(...k)=>{const a=el('div','acts');a.append(...k);return a};
function show(it){const k=[];if(it.lead)k.push(photos(it));if(it.cover!=null)k.push(cover(it));if(it.intro)k.push(el('p','',it.intro));if(it.list)k.push(rows(it.list));if(tt(it.body))k.push(...para(it.body));if(it.links)k.push(linkList(it.links));if(it.points){const u=el('ul','points');for(const[a,c]of it.points){const l=el('li');l.append(el('b','',a),el('span','',c));u.append(l)}k.push(u)}if(it.takeaway){const d=el('div','take');d.append(el('b','',say('What I took away','我带走的一句话')),el('p','',it.takeaway));k.push(d)}if(it.shelf)k.push(shelf(it));if(it.songs)k.push(records(it));
  if(it.tags){const u=el('ul','tags');it.tags.forEach(x=>u.append(el('li','',x)));k.push(u)}
  if(it.photos&&!it.lead)k.push(photos(it));
  if(it.guestbook)k.push(guestbook());
  const a=[];if(it.resume)a.push(resumeBtn());
  if(it.hobby){const b=btn(liked.has(it.hobby)?say('US TOO!','原来你也是！'):say('ME TOO!','我也是！'),'me',()=>{liked.add(it.hobby);b.textContent=say('US TOO!','原来你也是！');b.classList.add('on');coins+=3;stats();sfx.coin();if(!calm)for(let n=0;n<9;n++){const h=el('i','fly');h.append(art(ICON.heart,{W:['#ff7a93','#ffc928','#f4553d'][n%3]}));h.style.setProperty('--x',(Math.random()*220-110|0)+'px');h.style.setProperty('--d',n*40+'ms');b.append(h);setTimeout(()=>h.remove(),1300)}});if(liked.has(it.hobby))b.classList.add('on');a.push(b)}
  if(mode=='level'){const n=of(zone).find(i=>!i.hit);a.push(n?btn(say('NEXT','下一个'),'',()=>{dlg.close();go(n.i)}):btn(say('BACK TO MAP','回到地图'),'',()=>{dlg.close();leave()}))}
  a.push(btn(say('CLOSE','关闭'),'alt',()=>dlg.close()));card(it.title,...k,acts(...a))}
const photos=it=>{const u=el('div','photos'+(it.photos.length==1?' one':''));for(const q of it.photos){const f=el('div','photo'),m=el('img');m.src=q.src;m.alt=tt(q.alt);f.append(m);u.append(f)}return u};
dlg.addEventListener('click',e=>{if(e.target==dlg)dlg.close()});
const linkList=L=>{const u=el('ul','links');for(const[n,url]of L){const l=el('li');if(url)l.append(link(n,url,''));else l.append(el('b','',n),el('span','',say('soon','即将上线')));u.append(l)}return u};
/* a project's picture: a screenshot, or an envelope that opens */
const LETTER=o=>paint(96,58,q=>{q('#8fd6ec',0,0,96,58);for(let n=0;n<16;n++)q(n%2?'#fff':'#c9f0f8',rnd(n)*94,rnd(n+30)*56,2,2);const X=22,Y=o?26:16;q(INK,X-1,Y-1,54,33);q('#ffe7b8',X,Y,52,31);
  if(o){for(let j=0;j<14;j++)q('#e8bf7c',X+j*1.86,Y-j,52-j*3.7,1);q(INK,X+5,3,42,34);q('#fff',X+6,4,40,32);q('#ff7a93',X+8,6,36,1);q('#ff7a93',X+8,33,36,1);["..RR..RR..",".RRRRRRRR.",".RRRRRRRR.","..RRRRRR..","...RRRR...","....RR...."].forEach((r,j)=>[...r].forEach((c,i)=>c=='R'&&q('#f4553d',X+16+i*2,11+j*2,2,2)))}
  for(let j=0;j<18;j++){const y=Y+30-j;q('#f5cf8d',X+j*1.45,y,Math.max(1,52-j*2.9),1)}for(let j=0;j<16;j++){q('#d9a55c',X+j*1.6,Y+30-j);q('#d9a55c',X+51-j*1.6,Y+30-j)}
  if(!o){for(let j=0;j<17;j++){q('#ffdca0',X+j*1.5,Y+j,52-j*3,1);q('#d9a55c',X+j*1.5,Y+j);q('#d9a55c',X+51-j*1.5,Y+j)}q('#c4402c',X+22,Y+12,8,8);q('#f4553d',X+23,Y+13,6,6)}});
function cover(it){if(it.cover){const m=el('img','cover');m.src=it.cover;m.alt=tt(it.title);return m}const b=el('button','cover');b.setAttribute('aria-label',say('Open the envelope','打开信封'));b.append(LETTER(0));let o=0;b.onclick=()=>{o^=1;b.replaceChildren(LETTER(o));b.setAttribute('aria-label',o?say('Close the envelope','合上信封'):say('Open the envelope','打开信封'));if(o)sfx.coin()};return b}
/* bookshelf: spines on a shelf, each opens a full reading page */
const slug=b=>b.title.toLowerCase().replace(/[^a-z0-9]+/g,'-');
function shelf(it){const w=el('div','shelf');BOOKS.forEach((b,n)=>{const e=el('button','spine '+(b.color||'gold'));e.style.setProperty('--h',[232,216,240,222][n%4]+'px');e.append(el('span','',bk_(b,'title')));e.setAttribute('aria-label',bk_(b,'title')+say(' by ','，')+bk_(b,'author'));e.onclick=()=>openBook(b,it);w.append(e)});
  for(let n=BOOKS.length;n<Math.max(6,BOOKS.length+1);n++){const e=el('i','blank');e.style.setProperty('--h',[150,176,136,164][n%4]+'px');w.append(e)}return w}
function prose(art,notes){for(const q of notes.split(/\n\s*\n/)){const v=q.trim().replace(/\n/g,' ');if(!v)continue;if(v.startsWith('## '))art.append(el('h3','',v.slice(3)));else if(v.startsWith('> '))art.append(el('blockquote','',v.slice(2)));else if(v.startsWith('!!')){const d=el('details');d.append(el('summary','',say('Spoiler! Tap to reveal','前方剧透，点开慎看')),el('p','',v.slice(2).trim()));art.append(d)}else art.append(el('p','',v))}}
function openBook(b,it){const art=el('article','read');art.append(el('p','by',say('by ','')+bk_(b,'author')));if(b.line)art.append(el('p','line',bk_(b,'line')));
  prose(art,bk_(b,'notes'));
  const u=bk_(b,'link');if(/^https:\/\//.test(u||'')){const p=el('p');p.append(link(say('Find this book','去看这本书'),u,'btn'));art.append(p)}
  fill(bk_(b,'title'),art,acts(btn(say('BACK TO SHELF','回到书架'),'',()=>{dlg.close();show(it)}),btn(say('CLOSE','关闭'),'alt',()=>dlg.close())));dlg.classList.add('wide');if(!dlg.open)dlg.showModal();try{history.replaceState(null,'','#book/'+slug(b))}catch{}}
/* records: each sleeve opens a page with a player and a note */
const SLEEVE={coral:['#f4553d','#ffc2a8'],teal:['#12a594','#a8f0e2'],gold:['#ffb01f','#fff0b8'],pink:['#ff7a93','#ffd6de'],navy:['#3f57b8','#c4cff8']};
const record=c=>{const[a,l]=SLEEVE[c]||SLEEVE.coral;return paint(46,36,q=>{for(let j=0;j<32;j++)for(let i=0;i<32;i++){const d=Math.hypot(i-15.5,j-15.5);if(d<16)q(d>15?INK:d<2?'#fff6dc':d<5.5?a:Math.round(d)%3?'#3a3048':'#54466a',13+i,2+j)}q(INK,0,0,34,36);q(a,1,1,32,34);q(l,1,1,32,2);q(l,1,1,2,34);ICON.note.forEach((r,j)=>[...r].forEach((ch,i)=>ch=='W'&&q(l,8+i*2,10+j*2,2,2)))})};
/* turns a normal song link into the service's own small player */
function player(u){let m;if(m=u.match(/open\.spotify\.com\/(?:intl-\w+\/)?track\/(\w+)/))return['https://open.spotify.com/embed/track/'+m[1],152];if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/)|music\.youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/))return['https://www.youtube-nocookie.com/embed/'+m[1],0];
  if(m=u.match(/bilibili\.com\/video\/(BV\w{10})/))return['https://player.bilibili.com/player.html?isOutside=true&autoplay=0&danmaku=0&bvid='+m[1],0];if(m=u.match(/music\.163\.com\/.*[?&]id=(\d+)/))return['https://music.163.com/outchain/player?type=2&auto=0&height=66&id='+m[1],86];if(m=u.match(/^https:\/\/music\.apple\.com\/(.+)/))return['https://embed.music.apple.com/'+m[1],175];return null}
function records(it){const w=el('div','records');for(const b of SONGS){const e=el('button','rec');e.append(record(b.color),el('b','',bk_(b,'title')),el('span','',bk_(b,'artist')));e.onclick=()=>openSong(b,it);w.append(e)}return w}
/* YouTube is blocked in mainland China and Bilibili is not, so a song can have both; the page language picks which comes first */
function openSong(b,it){const art=el('article','read'),src=[['YouTube',b.youtube],[say('Bilibili','B 站'),b.bilibili],[say('Listen','听歌'),b.link]].filter(q=>/^https:\/\//.test(q[1]||'')),tabs=el('div','srcs'),slot=el('div');if(lang=='zh')src.sort((x,y)=>/bilibili/.test(y[1])-/bilibili/.test(x[1]));
  art.append(el('p','by',bk_(b,'artist')));const pick=n=>{const[name,u]=src[n],pl=player(u);slot.replaceChildren();if(pl){const f=el('iframe','player');f.src=pl[0];f.title=bk_(b,'title');f.allow='encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';if(pl[1])f.style.height=pl[1]+'px';else f.classList.add('video');slot.append(f)}
    const p=el('p','fine');p.append(link(say("Won't play? Open it on ",'放不出来？去')+name+say('','打开'),u,''));slot.append(p);[...tabs.children].forEach((t,i)=>t.setAttribute('aria-pressed',i==n))};
  src.forEach((q,n)=>tabs.append(btn(q[0],'alt',()=>pick(n))));if(src.length>1)art.append(tabs);if(src.length){art.append(slot);pick(0)}prose(art,bk_(b,'notes'));
  fill(bk_(b,'title'),art,acts(btn(say('BACK TO SONGS','回到歌单'),'',()=>{dlg.close();show(it)}),btn(say('CLOSE','关闭'),'alt',()=>dlg.close())));dlg.classList.add('wide');if(!dlg.open)dlg.showModal()}
dlg.addEventListener('close',()=>{box.querySelector('iframe')?.remove();if(location.hash.startsWith('#book/'))try{history.replaceState(null,'',location.pathname+location.search)}catch{}});
/* Guestbook: shared through SITE.guestbookUrl, or kept in this browser while that is empty. */
const KEY='raquel-notes',local=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}},save=L=>{try{localStorage.setItem(KEY,JSON.stringify(L.slice(-20)))}catch{}};
function guestbook(){const U=SITE.guestbookUrl,w=el('form','guest'),wall=el('div','wall'),t=el('textarea'),n=el('input'),trap=el('input','trap');t.maxLength=160;t.rows=3;t.required=true;t.placeholder=say('Your note','想说的话');t.setAttribute('aria-label',say('Your note','想说的话'));n.maxLength=30;n.placeholder=say('Your name','怎么称呼你');n.setAttribute('aria-label',say('Your name','怎么称呼你'));trap.tabIndex=-1;trap.autocomplete='off';trap.setAttribute('aria-hidden','true');
  const fine=el('p','fine',U?say('I read every note before it goes up. Once I say yes, everyone can see it.','每一条留言我都会亲自读。等我点头，它就会贴上墙，人人都能看见。'):say('Preview: notes are only saved on this device for now.','预览版：留言暂时只留在这台设备上。'));fine.setAttribute('role','status');
  const draw=L=>wall.replaceChildren(...L.slice(0,40).map(q=>{const d=el('div','note'+(q.wait?' wait':''),String(q.t));d.append(el('b','',q.n||say('A friend','一位朋友')));if(q.wait)d.append(el('small','',say('Only you can see this until Raquel says yes.','Raquel 点头之前，这条只有你看得见。')));return d}));
  /* the writer sees their own note right away; it leaves this list once it is public, or after 60 days */
  const load=async()=>{const mine=()=>local().map(q=>({...q,wait:1})).reverse();draw(mine());if(!U)return;const j=await(await fetch(U)).json(),up=new Set(j.notes.map(q=>q.id));save(local().filter(q=>q.id&&!up.has(q.id)&&Date.now()-q.at<5184e6));draw([...mine(),...j.notes])};
  const go=el('button','btn me',say('PIN IT','贴上去'));w.append(t,n,trap,go,fine,wall);load().catch(()=>fine.textContent=say("The notes didn't load. Try again in a minute.","留言没有加载出来，过一分钟再试试。"));
  w.onsubmit=async e=>{e.preventDefault();const q={t:t.value.trim(),n:n.value.trim(),site:trap.value};if(!q.t||go.disabled)return;go.disabled=true;
    try{let id='';if(U){fine.textContent=say('Pinning your note...','正在贴上去……');const j=await(await fetch(U,{method:'POST',body:JSON.stringify(q)})).json();if(!j.ok){fine.textContent=j.why=='links'?say("Links aren't allowed here. Take it out and try again.","这里不能放链接，删掉后再试一次。"):say("That didn't go through. Wait a minute and try again.","没有发送成功，等一分钟再试试。");return}id=j.id;fine.textContent=say('Got it. Thank you!','收到啦，谢谢你留下的话！')}
      save([...local(),{t:q.t,n:q.n,id,at:Date.now()}]);t.value='';sfx.coin();await load().catch(()=>{})}catch{fine.textContent=say("That didn't go through. Check your connection and try again.","没有发送成功，检查一下网络再试试。")}finally{go.disabled=false}};return w}
const resumeBtn=()=>{if(!SITE.resumeUrl)return el('span','soon',say('Resume PDF: soon','简历 PDF 很快就来'));const a=link(say('RESUME PDF','简历 PDF'),SITE.resumeUrl,'btn alt');a.download='Raquel-Chen-Resume.pdf';return a};
const resume=()=>{if(SITE.resumeUrl){const a=resumeBtn();document.body.append(a);a.click();a.remove()}else card(say('Resume','简历'),el('p','',say('The PDF will be here soon.','PDF 很快就来。')),acts(btn('OK','',()=>dlg.close())))};
$('#short').onclick=()=>card(say("Hi, I'm Raquel!","你好，我是 Raquel！"),(()=>{const u=rows(SITE.hello);u.classList.add("hello");return u})(),acts(btn(say('EXPLORE','出发'),'',()=>dlg.close())));

function win(){cleared=true;document.body.classList.add('night','party');sfx.win();b.wave=9;
  setTimeout(()=>{document.body.classList.remove('party');if(dlg.open||mode!='map')return;const a=[],L=[...liked].map(tt),both=L.length>1?L.slice(0,-1).join(say(', ','、'))+say(' and ','和')+L.at(-1):L[0];if(SITE.email)a.push(link(say('TELL RAQUEL','告诉 Raquel'),'mailto:'+SITE.email+'?subject='+encodeURIComponent(say('Hi Raquel!','你好 Raquel！'))+'&body='+encodeURIComponent(both?say('We both like '+both+'!','我们都喜欢'+both+'！'):say('I visited all four islands!','四座岛，我都走遍了！'))));
    a.push(btn(say('PLAY AGAIN','再玩一次'),a.length?'alt':'',reset),btn(say('KEEP EXPLORING','再逛逛'),'alt',()=>dlg.close()));
    card('',el('p','',both?say(`You and Raquel both like ${both}. Sounds like you'd get along!`,`原来你和 Raquel 都喜欢${both}。相见恨晚！`):say('You found everything on all four islands. Thanks for sailing along!','四座岛，四个季节，你都走遍了。谢谢你陪我这一程！')),acts(...a));box.classList.add('clear');const h=box.querySelector('h2');h.setAttribute('aria-label',say('All clear!','圆满通关！'));h.append(pixelText(say('ALL CLEAR!','圆满通关！'),'#ffc928',small()?3:4))},calm?400:3800)}
function reset(){dlg.close();items.forEach(i=>{i.hit=false;i.el.classList.remove('done');i.el.setAttribute('aria-label',tt(i.label))});coins=0;cleared=false;starK=0;bottles.forEach(q=>q.found=false);sq.out=false;sq.n=0;sq.i=0;liked.clear();document.body.classList.remove('night','party');z0=null;setMode('map');stats()}
/* ---------- pixel lettering ---------- */
function pixelText(s,color,k){const cj=/[^\x00-\x7f]/.test(s),hh=cj?14:8,c=mk(cj?[...s].length*12:s.length*8,hh),x=c.getContext('2d',{willReadFrequently:true});if(cj)k=Math.max(2,Math.round(k*.75));x.font=cj?'12px FP':'8px PS2P';x.textBaseline=cj?'alphabetic':'top';x.fillStyle='#000';x.fillText(s,0,cj?11:0);
  const q=x.getImageData(0,0,c.width,hh).data,f=shape(c.width+2,hh+4,(i,j)=>{const at=(a,b)=>a>=0&&b>=0&&a<c.width&&b<hh&&q[(b*c.width+a)*4+3]>120;i--;j--;if(at(i,j))return color;for(let a=-1;a<2;a++)for(let b=-1;b<3;b++)if(at(i-a,j-b))return INK;return 0},false);
  f.style.width=f.width*k+'px';f.style.height=f.height*k+'px';f.className='px';return f}
let titleKey='';
function title(){const w=innerWidth,h=innerHeight,one=small()&&h<760,k=one?Math.floor((w-20)/92):small()?5:Math.max(4,Math.min(9,2*Math.floor(Math.min(w/340,h/215)))),key=k+'|'+one;if(key==titleKey)return;titleKey=key;
  const h1=$('#hero h1');h1.replaceChildren();h1.classList.toggle('one',one);let n=0;SITE.name.forEach((word,r)=>{const line=el('span','line');[...word].forEach(ch=>{const l=el('span','ltr');l.style.setProperty('--n',n++);l.append(pixelText(ch,r?'#ffffff':'#ffc928',k));l.style.marginRight=-2*k+'px';
    l.onclick=e=>{l.classList.remove('hop');void l.offsetWidth;l.classList.add('hop');coin(e.clientX/S,e.clientY/S)};line.append(l)});h1.append(line)})}
/* ---------- page parts ---------- */
const isle={};
$('#hero h1').setAttribute('aria-label',SITE.name.join(' '));document.title=SITE.name.map(w=>w[0]+w.slice(1).toLowerCase()).join(' ');
for(const z of ZN){const e=el('button','isle'),l=el('span','chip'),q=el('small','',' ');q.append(el('em'));l.append(el('b','',SITE.zones[z].label),q);e.append(l);e.onclick=()=>visit(z);e.onpointerenter=e.onfocus=()=>hover=z;e.onpointerleave=e.onblur=()=>hover=null;isle[z]=e;$('#world').append(e);}
for(const it of items){const e=el('button','item');e.append(el('span','chip',it.label));e.setAttribute('aria-label',tt(it.label));e.onclick=v=>{if(p.x!=it.x||p.y==0)go(it.i);if(v.detail)e.blur()};
  e.addEventListener('focus',()=>{if(e.matches(':focus-visible')&&pending==null&&Math.abs(p.x-it.x)>3)walk(it.x-20)});it.el=e;$('#world').append(e);$('.pips').append(el('b'))}
$('#resume').onclick=resume;$('#contact').onclick=()=>{const c=SITE.contact;card(c.title,el('p','',c.body),linkList(c.links),acts(btn(say('CLOSE','关闭'),'alt',()=>dlg.close())))};$('#back').onclick=leave;
const sound=()=>{$('#sound').textContent=snd?say('SOUND ON','声音开'):say('SOUND OFF','声音关');$('#sound').setAttribute('aria-pressed',snd)};
function texts(){document.documentElement.lang=say('en','zh-CN');$('#hero .hi').textContent=tt(SITE.greeting);$('#hero .hint').textContent=say('Four islands for four seasons, and four cities that mean a lot to me. Come explore!','四座岛，代表四个季节以及四座对我重要的城市。一起来探索吧');
  for(const[k,a,z]of[['#short','QUICK HELLO','初次见面'],['#resume','RESUME','简历'],['#contact','CONTACT ME','联系我'],['#back','MAP','地图'],['#lang','中文','EN']])$(k).textContent=say(a,z);$('#lang').setAttribute('aria-label',say('切换为中文','Switch to English'));$('#lang').lang=say('zh-CN','en');sound();
  for(const z of ZN){isle[z].querySelector('b').textContent=tt(SITE.zones[z].label);isle[z].querySelector('small').firstChild.data=tt(SITE.zones[z].small)+' '}
  for(const it of items){it.el.firstChild.textContent=tt(it.label);it.el.setAttribute('aria-label',tt(it.label)+(it.hit?say(', found','，已找到'):''))}stats();if(mode=='level')zoneTitle();size()}
$('#lang').onclick=e=>{lang=say('zh','en');try{localStorage.setItem('raquel-lang',lang)}catch{}texts();e.currentTarget.blur()};
$('#sound').onclick=e=>{const b=e.currentTarget;snd=!snd;try{localStorage.setItem('raquel-sound',snd?'on':'off')}catch{}if(snd){wake();sfx.coin()}sound();b.blur()};
/* ---------- input ---------- */
let drag=null,kb=false;
function tap(x,y){
  if(mode=='map'){if(Math.abs(x-whale.x)<20&&Math.abs(y-whale.y)<16){whale.k=1;coin(whale.x+2,whale.y-10,5);return}
    const bn=bottles.findIndex(q=>!q.found&&Math.hypot(x-q.x,y-q.y)<13);if(bn>=0){const q=bottles[bn];q.found=true;coin(q.x,q.y,3);const n=bottles.filter(o=>o.found).length;setTimeout(()=>card(say('Message in a bottle ','漂流瓶 ')+n+'/'+bottles.length,el('p','',SITE.secrets[bn]),acts(btn(say('NICE','收下'),'',()=>dlg.close()))),calm?0:500);return}
    if(Math.hypot(x-b.x,(y-b.y+22)*.8)<24){b.wave=2;b.hi=true;setTimeout(()=>b.hi=false,1800);coin(b.x,b.y-26);return}
    coin(x,y);if(!b.path?.z)b.path={x0:b.x,y0:b.y,cx:(b.x+x)/2,cy:(b.y+y)/2,x1:x,y1:y,k:0,T:Math.min(1.6,.3+Math.hypot(x-b.x,y-b.y)/120)};return}
  const I=ISLE[zone],wx=x+cam;if(wx<34||wx>L()-60){pending='leave';target=wx<34?30:L()-32;return}
  const m=MARK[zone];if(Math.abs(wx-I.mark)<m.width/2&&y>GY-m.height&&y<GY){ding=1.6;coin(I.mark,GY-m.height,2);sfx.bell();spark(I.mark,GY-m.height*.6,22,AIR[zone]);return}
  const k=I.trees.find(q=>Math.abs(q-wx)<15&&y>GY-48&&y<GY);if(k){shake[k]=1;coin(k,GY-40,2);return}
  coin(wx,y);walk(wx)}
cv.onpointerdown=e=>{if(mode=='level'&&zone=='chicago'&&!iris&&Math.abs(e.clientX/S+cam-SQX)<17&&e.clientY/S>GY-31&&e.clientY/S<GY+3){cv.setPointerCapture(e.pointerId);squish();return}drag={x:e.clientX,p:p.x,m:false};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag||mode=='map')return;const d=e.clientX-drag.x;if(Math.abs(d)>10)drag.m=true;if(drag.m)walk(drag.p-d/S*1.6)};
cv.onpointerup=e=>{if(sq.hold){unsquish();return}if(drag&&!drag.m&&!iris)tap(e.clientX/S,e.clientY/S);drag=null};cv.onpointercancel=()=>{drag=null;unsquish()};
addEventListener('wheel',e=>{if(!dlg.open&&mode=='level'&&!iris)walk((target??p.x)+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.35)},{passive:true});
const dirs={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'n',s:'n'};
const near=()=>ZN.find(z=>Math.hypot(b.x-dock(z).x,b.y-dock(z).y)<16||Math.hypot(b.x-place[z].x,(b.y-place[z].y)*1.6)<50);
addEventListener('keydown',e=>{if(dlg.open||iris||e.ctrlKey||e.metaKey||e.altKey)return;const k=dirs[e.key]||dirs[e.key.toLowerCase()],free=!e.target.closest('button,a');
  if(k){kb=true;keys[k]=1;e.preventDefault();if(mode=='map'){if(!b.path?.z)b.path=null}else if(k=='u')jump();else target=pending=null}
  if(e.key==' '&&free){e.preventDefault();if(mode=='map'){const z=near();if(z)visit(z)}else jump()}
  if(e.key=='Enter'&&free&&mode=='map'){const z=near();if(z)visit(z)}
  if(e.key=='Escape'&&mode=='level')leave()});
addEventListener('keyup',e=>{const k=dirs[e.key]||dirs[e.key.toLowerCase()];if(k)keys[k]=0});addEventListener('blur',()=>keys={});
/* ---------- loop ---------- */
const want=()=>L()<W?(L()-W)/2:Math.max(0,Math.min(L()-W,p.x-W*(W<200?.5:.42)));
function common(dt){t+=dt;ding=Math.max(0,ding-dt);mill+=dt*(1+ding*9);night+=((cleared?1:0)-night)*Math.min(1,dt*1.5);
  for(const f of flyers){f.a+=dt;f.y+=f.vy*dt;f.x+=f.vx*dt;f.vy+=420*dt}flyers=flyers.filter(f=>f.a<.75);
  for(const q of parts){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt}parts=parts.filter(q=>q.l>0);
  if(iris){iris.k+=dt*2.6;if(iris.k>=1&&iris.f){const f=iris.f;iris.f=null;f()}if(iris.k>=2.05)iris=null;
    const e=$('#iris');if(iris){const r=Math.round(Math.abs(1-iris.k)*Math.hypot(innerWidth,innerHeight)/2/16)*16;e.style.background=`radial-gradient(circle,transparent ${r}px,${INK} ${r+1}px)`}else e.style.background='none'}}
function stepMap(dt){b.wave=Math.max(0,b.wave-dt);whale.k=Math.max(0,whale.k-dt*.8);
  const q=b.path,ox=b.x;if(q){q.k=Math.min(1,q.k+dt/q.T);const k=q.k*q.k*(3-2*q.k),m=1-k;b.x=m*m*q.x0+2*m*k*q.cx+k*k*q.x1;b.y=m*m*q.y0+2*m*k*q.cy+k*k*q.y1;if(q.k==1){b.path=null;if(q.z)wipe(()=>setMode('level',q.z))}}
  else if(!dlg.open){const x=(keys.r||0)-(keys.l||0),y=(keys.n||0)-(keys.u||0);if(x||y){b.x=Math.max(16,Math.min(W-16,b.x+x*85*dt));b.y=Math.max(40,Math.min(H-10,b.y+y*65*dt))}}
  if(Math.abs(b.x-ox)>.05)b.dir=Math.sign(b.x-ox);if((b.path||keys.l||keys.r||keys.u||keys.n)&&Math.random()<dt*26)parts.push({x:b.x-b.dir*14,y:b.y+2+Math.random()*4,vx:-b.dir*12,vy:0,l:.7,c:'#e4fbff',g:0});
  if(cleared){starK=Math.min(1,starK+dt*.7);if(!calm&&Math.random()<dt*2.4)boom(Math.random()*W,H*.08+Math.random()*H*.5)}}
function step(dt){common(dt);sq.say=Math.max(0,sq.say-(sq.hold?0:dt));{const T=TOYS[sq.i],K=sq.hold?260:T.k,C=sq.hold?22:T.c;sq.v+=((sq.hold?1:0)-sq.s)*K*dt-sq.v*C*dt}sq.s=Math.max(-.35,Math.min(1.1,sq.s+sq.v*dt));if(mode=='map')return stepMap(dt);if(iris?.f)return;
  let v=0;if(dlg.open)keys={};else if(keys.l||keys.r){v=((keys.r||0)-(keys.l||0))*125;if((keys.l&&p.x<=40.5)||(keys.r&&p.x>=L()-40.5)){leave();return}}
  else if(target!=null){const d=target-p.x;if(Math.abs(d)<2.5&&p.y>0&&pending!=null)v=0;else if(Math.abs(d)<2.5){p.x=target;target=null;if(pending=='leave'){pending=null;leave();return}if(pending!=null)jump()}
    else v=Math.sign(d)*Math.min(Math.max(125,Math.abs(d)*1.5),420,Math.max(40,Math.abs(d)/dt))}
  p.moving=v!=0;if(v)p.dir=Math.sign(v);p.x=Math.max(target!=null&&target<46||p.x<40?28:40,Math.min(pending=='leave'?L()-30:L()-40,p.x+v*dt));p.run+=Math.abs(v)*dt;
  if(p.vy||p.y){p.y+=p.vy*dt;p.vy-=640*dt;if(p.y<=0){p.y=0;p.vy=0;spark(p.x,GY,3,['#fff1cf'])}}
  if(p.vy>0)for(const it of of(zone))if(p.y+27>=GY-BY&&Math.abs(p.x-it.x)<16&&(pending==null||pending==it.i)){bump(it);break}
  for(const c of pickups)if(c.on&&Math.abs(c.x-p.x)<9&&p.y<c.y+8){c.on=false;coins++;spark(c.x,GY-c.y,3);sfx.coin();stats()}
  for(const it of items)it.b=Math.max(0,it.b-dt*4);for(const k in shake)shake[k]=Math.max(0,shake[k]-dt*1.6);
  for(const c of chicks){c.x+=c.d*9*dt;if(Math.abs(c.x-c.o)>22)c.d=-Math.sign(c.x-c.o);c.j=Math.max(0,c.j-dt*2);if(Math.abs(c.x-p.x)<12&&!c.j&&p.moving)c.j=1}
  cam+=(want()-cam)*Math.min(1,dt*5)}
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),mix=(a,b,k)=>{a=hx(a);b=hx(b);return`rgb(${a.map((v,i)=>Math.round(v*(1-k)+b[i]*k))})`};
const put=(s,x,y)=>{x=Math.round(x-cam);if(x<W&&x+s.width>0)g.drawImage(s,x,Math.round(y))};
const flip=(s,x,y,d,ax)=>{g.save();if(d<0){g.translate(Math.round(x)*2,0);g.scale(-1,1)}g.drawImage(s,Math.round(x)-ax,Math.round(y));g.restore()};
function par(s,x,y,f,span){x=((x-cam*f)%span+span)%span-s.width;if(x<W)g.drawImage(s,Math.round(x),Math.round(y))}
function fx(){for(const f of flyers){const s=COIN[Math.floor(f.a*16)%4];put(s,f.x-s.width/2,f.y-6)}for(const q of parts){g.fillStyle=q.c;g.fillRect(Math.round(q.x-cam),Math.round(q.y),2,2)}}
let spot=0;
function bubble(){const u=$('#bubble'),close=ZN.find(z=>Math.hypot(b.x-place[z].x,(b.y-place[z].y-10)*1.3)<78&&Math.hypot(b.x-home.x,b.y-home.y)>12);
  const z=b.path?.z||hover||close,n=iris||document.body.classList.contains('party')?'':b.hi?'Fight On!':z?tt(SITE.zones[z].say)+(kb&&!b.path&&near()==z?say(' (Space)','（空格键）'):''):b.path?'':items.some(i=>i.hit)?say('Where to next?','下一站，去哪儿？'):say('Where to first?','先往哪儿开？');
  if(!n){u.hidden=true;return}u.hidden=false;if(u.textContent!=n)u.textContent=n;
  const w=u.offsetWidth,h=u.offsetHeight,x=b.x*S,top=(b.y-41)*S,half=25*S,cx=Math.max(8,Math.min(innerWidth-w-8,x-w/2)),C=[[cx,top-h-8],[x+half+6,top+8],[x-half-w-6,top+8],[x+half+6,top+30*S],[x-half-w-6,top+30*S],[cx,(b.y+9)*S+6]];
  const R=[...document.querySelectorAll('#hero>*,.isle span,#hud>*')].filter(e=>e.offsetParent!==null||e.closest('#hud')).map(e=>e.getBoundingClientRect());
  const ok=([X,Y])=>X>=6&&Y>=6&&X+w<=innerWidth-6&&Y+h<=innerHeight-6&&!R.some(q=>q.width&&X<q.right+7&&X+w>q.left-7&&Y<q.bottom+7&&Y+h>q.top-7);
  if(!ok(C[spot]))spot=C.findIndex(ok);if(spot<0){spot=0;u.style.visibility='hidden';return}u.style.visibility='visible';u.style.transform=`translate(${Math.round(C[spot][0])}px,${Math.round(C[spot][1])}px)`}
function drawMap(){cam=0;const sea=mix('#38b8ea','#2c3a94',night);g.fillStyle=sea;g.fillRect(0,0,W,H);
  g.fillStyle=mix('#53c9f2','#3a4cad',night);for(let y=6,n=0;y<H;y+=13,n++)for(let x=(n*29)%46-46+((calm?0:t*3)+n*7)%46;x<W;x+=46){const q=Math.round(x),h=Math.sin(t*1.5+n+x*.1)>0?1:0;g.fillRect(q,y+h,5,1);g.fillRect(q+5,y+1-h,4,1);g.fillRect(q+9,y+h,5,1)}
  for(const z of ZN){const q=place[z];for(const[r,c]of[[62,'#5fd3f0'],[55,'#93ecee']]){g.fillStyle=mix(c,'#4a63c4',night*.8);const e=r+(calm?0:Math.sin(t*1.8+q.x)*1.5);for(let j=-22;j<=22;j++){const w=Math.sqrt(Math.max(0,1-(j/(e*.38))**2))*e;if(w>1)g.fillRect(Math.round(q.x-w),q.y+j+4,Math.round(w*2),1)}}}
  const wy=whale.y+(calm?0:Math.sin(t*1.4)*2)-Math.sin(whale.k*3.14)*12;put(WHALE,whale.x-18,wy-10);g.fillStyle=sea;g.fillRect(Math.round(whale.x-19),Math.round(whale.y+7),40,6);g.fillStyle='#dff9ff';g.fillRect(Math.round(whale.x-16),Math.round(whale.y+6),32,1);
  if((t%5<.9||whale.k)&&!calm)for(let i=-2;i<3;i++)g.fillRect(Math.round(whale.x+4+i*2),Math.round(wy-13-(3-Math.abs(i))*2),1,3);
  bottles.forEach((q,n)=>{if(!q.found)put(BOTTLE,q.x-5,q.y-5+(calm?0:Math.sin(t*2+n*1.7)*1.5))});
  const boatNow=()=>{const s=BOAT[b.wave&&Math.floor(t*5)%2?'j':t%3.4<.13?'blink':'idle'][b.dir];g.fillStyle='#dff9ff';const y=b.y+(calm?0:Math.sin(t*2.6)*1.2);g.drawImage(s,Math.round(b.x)-28,Math.round(y-39));g.fillRect(Math.round(b.x-18),Math.round(b.y+5),36,1);g.fillRect(Math.round(b.x-11),Math.round(b.y+7),22,1)};
  let drawn=false;for(const z of [...ZN].sort((a,c)=>place[a].y-place[c].y)){const q=place[z];if(!small()&&!drawn&&b.y<q.y-6){boatNow();drawn=true}
    const i=ZN.indexOf(z),rise=calm?1:Math.min(1,Math.max(0,(t-.15-i*.14)*2.6)),o=rise<1?Math.round((1-rise)*46-Math.sin(rise*3.14)*8):0,up=hover==z&&!calm?Math.round(3+Math.sin(t*7)*1.5):0;
    const im=MAP[z],h=Math.max(1,90-Math.max(0,o));g.drawImage(im,0,0,100,h,q.x-50,q.y-69+o-up,100,h);if(z=='la'){g.save();g.beginPath();g.rect(q.x-50,0,100,q.y+20);g.clip();wheel(q.x,q.y-31+o-up,20,30);g.restore()}
    if(z=='vancouver'&&rise==1&&!calm)for(let n=0;n<4;n++){const k=(t*.45+n/4)%1;g.globalAlpha=1-k;g.fillStyle='#fff';const w=2+k*3|0;g.fillRect(Math.round(q.x+(n%2?7:-7)+Math.sin(k*5+n)*2),Math.round(q.y-51-up-k*14),w,w)}g.globalAlpha=1;
    if(rise==1)season(z,q.x-46,q.y-60,92,66,hover==z?26:11);
    if(done(z)){const f=q.y-28-up;g.fillStyle=INK;g.fillRect(q.x+29,f,2,34);const w=Math.round(Math.sin(t*5));g.fillRect(q.x+30,f-1,15,11);g.fillStyle='#ff7a93';g.fillRect(q.x+31,f,13+Math.min(0,w),9);g.fillStyle='#fff';for(const[a,c,w]of[[1,2,1],[3,2,1],[0,3,5],[1,4,3],[2,5,1]])g.fillRect(q.x+34+a,f+c,w,1)}}
  if(!drawn)boatNow();
  if(starK>0){const k=1-(1-starK)**3,x=W/2,y=H*(small()?.27:.33)+(1-k)*H*.6;if(document.body.classList.contains('party')){g.fillStyle='#fff3a8';for(let n=0;n<12;n++){const a=n/12*6.283+t*.5;for(let r=32;r<48;r+=4)g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r),2,2)}g.drawImage(STARS[1],Math.round(x-24),Math.round(y-24+Math.sin(t*4)*3))}}
  fx();
  for(const z of ZN)isle[z].style.transform=`translate(${(place[z].x-50)*S}px,${(place[z].y-69)*S}px)`;
  bubble()}
const lay=(s,x,y,f)=>{x=Math.round(x-cam*f);if(x<W&&x+s.width>0)g.drawImage(s,x,Math.round(y))};
function wheel(wx,wy,R,leg){const a0=calm?.2:t*(.35+ding);g.fillStyle='#fff';for(let j=0;j<leg;j++){g.fillRect(Math.round(wx-j*.42),wy+j,2,1);g.fillRect(Math.round(wx+j*.42),wy+j,2,1)}for(let q=0;q<150;q++){const a=q/150*6.283;g.fillStyle=q%6<3?'#ff7a93':'#fff';g.fillRect(Math.round(wx+Math.cos(a)*R),Math.round(wy+Math.sin(a)*R),1,1);g.fillRect(Math.round(wx+Math.cos(a)*(R-3)),Math.round(wy+Math.sin(a)*(R-3)),1,1)}
  const N=R<25?8:10;for(let q=0;q<N;q++){const a=a0+q*6.2832/N;g.fillStyle='#ffe3dc';for(let r=2;r<R;r++)g.fillRect(Math.round(wx+Math.cos(a)*r),Math.round(wy+Math.sin(a)*r),1,1);const X=Math.round(wx+Math.cos(a)*R),Y=Math.round(wy+Math.sin(a)*R);g.fillStyle=INK;g.fillRect(X-3,Y-1,7,6);g.fillStyle=['#f4553d','#ffc928','#2fb5a6','#4f7fe0','#ff9dbb'][q%5];g.fillRect(X-2,Y,5,4)}g.fillStyle='#ffc928';g.fillRect(wx-2,wy-2,5,5)}
const water=(y0,c,sp=1)=>{g.fillStyle=c;for(let y=y0+2,n=0;y<H;y+=5,n++)for(let x=(n*17+(calm?0:t*sp*(3+n*.5)))%38-38-Math.round(cam*.5)%38;x<W;x+=38)g.fillRect(Math.round(x),y,5+n%4*2,1)};
const BACK={
hangzhou(Z,I){const sx=Math.round(W*.7-cam*.04),sy=Math.round(GY*.36);g.fillStyle='#fffaf0';for(let j=-11;j<=11;j++){const w=Math.round(Math.sqrt(121-j*j));g.fillRect(sx-w,sy+j,w*2,1)}
  lay(WL[0],-20,Z-60,.08);lay(WL[1],-60,Z-50,.14);lay(PAGODA,176,Z-68,.2);lay(WL[2],-30,Z-34,.2);
  g.fillStyle=I.sea;g.fillRect(0,Z,W,H-Z);g.globalAlpha=.35;g.fillStyle='#4f9f92';for(let y=0;y<9;y++)g.fillRect(0,Z+y*2,W,1);g.globalAlpha=1;water(Z+4,'#c9f2ec',.6);
  lay(CAUSEWAY,-40,Z-14,.4);const b=((t*7+120)%(W+120))-60;g.drawImage(SAMPAN,Math.round(b),Math.round(GY-23+Math.sin(t*1.6)));g.fillStyle='#e6fffb';g.fillRect(Math.round(b)+4,GY-7,34,1);
  [235,268,301].forEach((x,n)=>{lay(LANTERN,x,GY-19-(n==1?3:0),.7);g.fillStyle='#e6fffb';g.fillRect(Math.round(x-3-cam*.7),GY-2-(n==1?3:0),18,1)});
  for(let n=0;n<14;n++)lay(LOTUS,20+n*44+(n%3)*8,GY-9-(n%2)*3,.85)},
vancouver(Z,I){lay(PEAKS,-40,Z-78,.08);lay(WOODS1,-30,Z-46,.2);g.fillStyle=I.sea;g.fillRect(0,Z,W,H-Z);water(Z,'#a9d3e2',.6);g.globalAlpha=.4;g.fillStyle='#e0713f';for(let y=0;y<5;y++)g.fillRect(0,Z+y*2,W,1);g.globalAlpha=1;
  g.save();g.beginPath();g.rect(Math.round(34-cam),0,L()-68,GY);g.clip();lay(WOODS2,-60,GY-37,.6);g.restore()},
la(Z,I){const x=Math.round(W*.36-cam*.05),y=Z-4;for(const[q,c]of[[27,'#ffc987'],[21,'#fff0b0']]){g.fillStyle=c;for(let j=-q;j<=q;j++){const w=Math.round(Math.sqrt(q*q-j*j));g.fillRect(x-w,y+j,w*2,1)}}
  lay(MALIBU,-90,Z-24,.08);g.fillStyle=I.sea;g.fillRect(0,Z,W,H-Z);water(Z+2,'#9fe6ea');g.fillStyle='#ffe9ae';for(let j=0;j<16;j++){const w=20-j+Math.sin(t*3+j)*4;g.fillRect(Math.round(x-w),Z+j*2,Math.round(w*2),1)}
  const px=190-cam*.5,py=GY-62;g.drawImage(PIER,Math.round(px),Math.round(py));
  const c=k=>138+k,h=k=>22-Math.sin(k/9)*9-Math.sin(k/21)*4,k=calm?20:(t*22)%70;for(let n=0;n<3;n++){const q=Math.max(0,k-n*5);g.fillStyle=n%2?'#fff':'#f4553d';g.fillRect(Math.round(px+c(q))-2,Math.round(py+h(q))-4,4,4)}
  wheel(Math.round(px+100),Math.round(py+12),26,30);
  g.fillStyle='#fff';for(let q=0;q<W;q+=1){const e=Math.sin(q*.12+t*1.4+cam*.1)*1.5;if((q+Math.floor(cam))%9<7)g.fillRect(q,Math.round(GY-7+e+Math.sin(t)*1.5),1,2)}
  for(let n=0;n<4;n++)g.drawImage(GULL[Math.floor(t*3+n)%2],Math.round((n*83+t*11)%(W+30)-15),Math.round(GY*.33+n*9+Math.sin(t+n)*4))},
chicago(Z,I){if(!calm||1)for(const[x0,d]of[[W*.28,1],[W*.74,-1]]){const a=Math.sin(t*.35*d+x0)*.55;for(let r=0;r<Z;r+=2){const w=2+r*.2;g.globalAlpha=.16*(1-r/Z);g.fillStyle='#fff0b8';g.fillRect(Math.round(x0+Math.sin(a)*r-w/2),Z-r,Math.ceil(w),2)}}g.globalAlpha=1;
  lay(CITY1,-20,Z-100,.15);const X=Math.round(-6-cam*.42);g.drawImage(CITY2,X,Z-112);
  const neon=(s,x,y,c,k)=>{const on=calm||Math.sin(t*k)>-.86;g.fillStyle=INK;g.fillRect(X+x-2,Z-y-2,7,s.length*6+3);[...s].forEach((ch,i)=>tiny(g,ch,X+x,Z-y+i*6,on?c:'#5a3a6a'))};neon('BAR',60,40,'#5ff0e0',2.1);neon('JAZZ',150,38,'#ff7ac0',1.7);neon('HOTEL',277,37,'#ffd35c',1.3);neon('BLUES',398,44,'#7ab8ff',1.9);
  for(let n=0;n<26;n++)if(Math.sin(t*2.2+n*2.7)>.55){g.fillStyle='#fff';g.fillRect(X+Math.round(rnd(n+3)*600),Z-6-Math.round(rnd(n+60)*34),1,2)}
  g.fillStyle=I.sea;g.fillRect(0,Z,W,H-Z);g.globalAlpha=.6;for(let y=0;y<Math.min(110,H-Z);y++){const o=calm?0:Math.round(Math.sin(y*.9+t*2.4)*(1+y*.06));g.drawImage(CITY2,0,Math.max(0,111-y*2),620,1,X+o,Z+y,620,1)}g.globalAlpha=1;water(Z+3,'#6a62b0',.8);
  const bx=Math.round(330-cam*.62),by=GY-37;
  const T=calm?40:(t*(ding?70:34))%260-90;for(let i=0;i<78;i++){const q=Math.round(T+i);if(q<20||q>129||i%26==25)continue;g.fillStyle=INK;g.fillRect(bx+q,by+3,1,11);g.fillStyle='#e3e9f5';g.fillRect(bx+q,by+4,1,9);g.fillStyle='#d8434a';g.fillRect(bx+q,by+10,1,2);if(i%26%7>1&&i%26>1){g.fillStyle='#ffe27a';g.fillRect(bx+q,by+5,1,4)}}g.drawImage(BRIDGE,bx,by);
  const c=Math.round((t*9+60)%(W+140)-70);g.drawImage(CRUISE,c,Math.round(GY-17+Math.sin(t*1.7)))}};
function drawSquishy(){g.imageSmoothingEnabled=false;const A=TOYS[sq.i].s,k=calm?(sq.hold?.5:0):sq.s,w=Math.round(A.width*(1+k*.38)),h=Math.round(A.height*(1-k*.5)),y=sq.out?GY+1:GY-6;g.drawImage(A,Math.round(SQX-cam-w/2),Math.round(y-h),w,h);
  const u=$('#bubble');if(sq.out&&sq.say>0&&!dlg.open&&!iris){u.hidden=false;u.style.visibility='visible';const s=sqLine();if(u.textContent!=s)u.textContent=s;u.style.transform=`translate(${Math.round(Math.max(8,Math.min(innerWidth-u.offsetWidth-8,(SQX-cam)*S-u.offsetWidth/2)))}px,${Math.round((GY-30)*S-u.offsetHeight)}px)`}}
function drawLevel(){const I=ISLE[zone];$('#bubble').hidden=true;const HZ=GY-I.hz;$('#from').textContent=say('Inspired by ','灵感来自')+tt(SITE.zones[zone].from);
  for(let q=0;q<9;q++){g.fillStyle=mix(I.sky[0],I.sky[1],q/8);g.fillRect(0,Math.floor(HZ*q/9),W,Math.ceil(HZ/9)+1)}
  if(I.night)for(let s=0;s<44;s++){g.fillStyle=s%5?'#fff':'#ffe27a';if((t*1.3+s*.7)%4>.5)g.fillRect((s*97)%W,(s*53)%(GY*.62)|0,s%7?1:2,s%7?1:2)}
  const sp=Math.max(W+60,340);if(!I.night)for(let c=0;c<6;c++)par(CLOUD[c%2],c*sp/6+(calm?0:t*2),GY*(.14+((c*37)%40)/100),.12,sp);
  BACK[zone](HZ,I);
  I.trees.forEach((x,n)=>{const k=shake[x]||0,s=TREES[zone][n%2];put(s,x-s.width/2+Math.round(Math.sin(k*30)*k*3),GY-s.height+1)});
  const m=MARK[zone];if(zone=='chicago'){const P=I.trees;for(let n=0;n<P.length-1;n++){const a=P[n],w=P[n+1]-a;for(let k=3;k<w-2;k++){const y=GY-41+Math.round(Math.sin(k/w*Math.PI)*9),X=Math.round(a+k-cam);g.fillStyle='#2a2350';g.fillRect(X,y,1,1);if(k%9==4){const on=calm||Math.sin(t*2+k+n)>-.6;g.fillStyle=on?'#ffe08a':'#b98a4a';g.fillRect(X-1,y+1,3,3)}}}}put(m,I.mark-m.width/2+(ding>1.2&&!calm?Math.round(Math.sin(t*50)):0),GY-m.height+1);if(zone=='chicago'){for(let n=0;n<10;n++){g.fillStyle=(n+Math.floor(t*(ding?14:5)))%3?'#ffcc33':'#fff';g.fillRect(Math.round(I.mark-cam)-20+n*4,GY-18,2,1);g.fillRect(Math.round(I.mark-cam)-20+n*4,GY-11,2,1)}g.save();g.translate(Math.round(I.mark-cam),GY);tiny(g,'COFFEE',-11,-16,'#ffe3a0');g.restore()}
  if(zone=='vancouver'&&!calm)for(let n=0;n<4;n++){const k=(t*.4+n/4)%1;g.globalAlpha=1-k;g.fillStyle='#fff';const q=2+k*4|0;g.fillRect(Math.round(I.mark-cam+11+Math.sin(k*5+n)*3),Math.round(GY-38-k*22),q,q)}g.globalAlpha=1;
  if(zone=='chicago'&&!sq.out)drawSquishy();for(let x=56,n=0;x<L()-90;x+=zone=='la'?116:78,n++){const q=zone=='la'?BRELLA[n%3]:zone=='chicago'&&n%2?TABLE:SHRUB[zone];put(q,x+(zone=='la'?112:74),GY-q.height+1)}if(zone=='hangzhou'||zone=='vancouver')for(let x=50,n=0;x<L()-64;x+=29,n++)put(FLOWER[n%3],x+(Math.sin(t*2+x)>.4?1:0),GY-7);
  {const x=Math.round(L()-52-cam);g.fillStyle=INK;g.fillRect(x-2,GY-14,5,14);g.fillRect(x-11,GY-25,20,13);g.fillRect(x+9,GY-23,2,9);g.fillRect(x+11,GY-21,2,5);g.fillStyle='#b4662e';g.fillRect(x-1,GY-13,3,13);g.fillStyle='#ffd98a';g.fillRect(x-10,GY-24,19,11);g.fillRect(x+9,GY-22,1,7);g.fillRect(x+10,GY-20,2,3);g.fillStyle=INK;g.fillRect(x-6,GY-19,10,2);g.fillRect(x+1,GY-21,2,6);g.fillRect(x+3,GY-20,2,4)}
  g.drawImage(land,Math.round(-cam)-1,GY-1);if(zone=='vancouver')for(let n=0;n<120;n++){const x=40+rnd(n)*(L()-82);if(x>cam&&x<cam+W){g.fillStyle=['#e8502f','#ffb02e','#c9342a','#ffd65c'][n%4];g.fillRect(Math.round(x-cam),GY-1+(rnd(n+200)*5|0),2+n%2,1)}}
  const by=GY+15+(calm?0:Math.sin(t*2.4)*1);{const x=Math.round(-cam)-22,c=EMPTY;g.drawImage(c,x,Math.round(by-33))}
  if(zone=='chicago'&&sq.out)drawSquishy();
  for(const c of pickups)if(c.on){const s=COIN[calm?0:Math.floor(t*7+c.x/20)%4];put(s,c.x-s.width/2,GY-c.y-6)}
  for(const c of chicks)flip(CHICK[Math.floor(t*5)%2],c.x-cam,GY-9-Math.sin(c.j*3.14)*12,c.d,4);
  for(const it of of(zone)){const o=Math.sin(it.b*3.14)*7+(it.hit||calm?0:Math.sin(t*2.4+it.i)*1.2);put(it.hit?it.ok:it.spr,it.x-12,BY-24-o)}
  let s=GIRL.idle;if(p.y>0)s=GIRL.j;else if(p.moving)s=[GIRL.a,GIRL.b][Math.floor(p.run/9)%2];else if(t%3.4<.13)s=GIRL.blink;
  flip(s,p.x-cam,GY-27-p.y+(s==GIRL.a?1:0)+Math.round(Math.max(0,34-p.x,p.x-L()+34)*.6),p.dir,9);season(zone,0,0,W,GY+4,zone=='chicago'?60:zone=='vancouver'?22:30);fx();
  for(const it of of(zone))it.el.style.transform=`translate(${Math.round((it.x-cam)*S-it.el.offsetWidth/2)}px,${Math.round((BY-24)*S-32)}px)`}
function frame(n){let d=Math.min(.1,(n-last)/1000);last=n;while(d>0){step(Math.min(d,1/60));d-=1/60}mode=='map'?drawMap():drawLevel();requestAnimationFrame(frame)}
Promise.all([document.fonts.load('8px PS2P'),document.fonts.load('12px FP','中')]).then(()=>{setMode('map');texts();if(!calm){const d=hub();b.x=-24;b.y=d.y;b.path={x0:-24,y0:d.y,cx:d.x/2,cy:d.y,x1:d.x,y1:d.y,k:0,T:1.5};b.wave=4.5}addEventListener('resize',()=>{size();if(mode=='map'&&!b.path){const d=z0&&!small()?dock(z0):hub();b.x=d.x;b.y=d.y}else if(mode=='level')cam=want()});requestAnimationFrame(n=>{last=n;frame(n)});const bk=BOOKS.find(b=>location.hash=='#book/'+slug(b));if(bk)openBook(bk,items.find(i=>i.shelf))});
