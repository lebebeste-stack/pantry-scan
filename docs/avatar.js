// Zeichnet einen Avatar auf ein Canvas. Dieselben Schritte wie AvatarPainter.kt in der App.
const Avatar=(()=>{
const BOOK={};let sizes
const LAYERS=['back','back2','neck','body','over','ears','head','cheeks','beard','face','mouth','jewel','front','brow','wrap','glasses','hat']
const SLOTS=['head','eyes','brows','nose','mouth','beard','hair','glasses','hat','clothes']
function read(text){let p;for(const l of text.split('\n')){if(!l||l[0]=='#')continue
  if(l[0]=='['){const[k,n]=l.slice(1,-1).split(' ');(BOOK[k]??=new Map).set(n,p=[]);continue}
  const[a,fill,line,w,...d]=l.split(' ');const[layer,clip]=a.split('@');p.push({layer,clip,fill,line,w:+w,d:d.join(' ')})}}
// ---- Farben
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), str=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return str(x.map((v,i)=>v+(y[i]-v)*t))}
const lum=c=>{const[r,g,b]=hex(c);return(.3*r+.59*g+.11*b)/255}
function colours(a){
  const s=a.skin,h=a.haircolour,c=a.cloth,k=a.hatcolour,INK=lum(a.skin)<.36?'#2b1b17':'#43302a'
  const down=(x,t)=>mix(x,'#3a1f2c',t)
  return{skin:s,skin2:down(s,.13),skin3:lum(s)<.36?mix(s,'#ffb88f',.38):down(s,.42),hair:h,hair2:lum(h)<.4?mix(h,'#ffffff',.24):down(h,.24),hair3:lum(h)>.62?down(h,.35):lum(h)<.16?h:down(h,.12),hairsoft:mix(s,h,.5),
   cloth:c,cloth2:lum(c)<.3?mix(c,'#ffffff',.25):down(c,.24),hat:k,hat2:lum(k)<.3?mix(k,'#ffffff',.25):down(k,.24),ink:INK,white:'#fffdf6',eye:a.iris,mouth:'#8c3b3f',tongue:'#ef8d8a',lip:lum(s)<.4?mix(s,'#d8566c',.55):'#d9636b',
   gold:'#f4c04e',grey:'#cfc6bb',blush:mix(s,'#f2646a',lum(s)<.36?.34:.42),glass:'#ffffff66',frame:INK,dark:'#4a4048',straw:'#efd08a',straw2:'#b98f45',leaf:'#7fae62',pink:'#f3a9a5',metal:'#b9c3c9',metal2:'#97a4ac',plaster:'#eec79d',apron:lum(c)>.72?mix(k,'#ffffff',.25):'#fff6e4',apron2:lum(c)>.72?k:'#f0dfbf'}}
function shapes(a){
  const all=[];const add=(k,n)=>{for(const s of BOOK[k]?.get(n)??[])all.push({...s,kind:k})}
  add('base','neck');for(const k of SLOTS)add(k,a[k]);for(const n of a.extra??[])add('extra',n)
  const cut=all.find(s=>s.layer=='cut'),head=all.find(s=>s.layer=='head')
  // Unter einem Kopftuch sieht man weder Ohren noch Schmuck.
  const out=all.filter(s=>s.layer!='cut'&&!(a.hat=='hijab'&&(s.layer=='jewel'||s.layer=='ears')))
  out.forEach((s,i)=>{s.i=i;s.head=s.clip=='head'?head.d:null;s.body=s.clip=='body'?out.find(x=>x.layer=='body').d:null;s.cut=cut&&s.kind=='hair'&&s.layer!='over'?cut.d:cut&&a.hat=='hijab'&&s.kind=='hair'?cut.d:null})
  return out.sort((x,y)=>LAYERS.indexOf(x.layer)-LAYERS.indexOf(y.layer)||x.i-y.i)}
// ---- Linien von Hand: ein Feld, das alles ein wenig verschiebt, darum entstehen keine Lücken
function flat(d,amp,seed){
  const n=d.match(/[MLCZ]|-?[\d.]+/g);let i=0,cmd,x=0,y=0,sx=0,sy=0,s=''
  const f=(x,y)=>[x+amp*(Math.sin(y*.11+seed)+.6*Math.sin(x*.17+y*.07+seed*2.3)),y+amp*(Math.sin(x*.12+seed*1.7)+.6*Math.sin(y*.19-x*.05+seed*.9))]
  const p=(c,x,y)=>{const[a,b]=f(x,y);s+=c+a.toFixed(1)+' '+b.toFixed(1)}
  while(i<n.length){if(/[MLCZ]/.test(n[i]))cmd=n[i++]
    if(cmd=='Z'){s+='Z';x=sx;y=sy;continue}
    if(cmd=='M'){x=sx=+n[i++];y=sy=+n[i++];p('M',x,y);cmd='L';continue}
    if(cmd=='L'){const X=+n[i++],Y=+n[i++],k=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/6));for(let j=1;j<=k;j++)p('L',x+(X-x)*j/k,y+(Y-y)*j/k);x=X;y=Y;continue}
    const[a,b,c,e,X,Y]=n.slice(i,i+6).map(Number);i+=6;const k=Math.max(2,Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(c-a,e-b)+Math.hypot(X-c,Y-e))/5))
    for(let j=1;j<=k;j++){const t=j/k,u=1-t;p('L',u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*X,u*u*u*y+3*u*u*t*b+3*u*t*t*e+t*t*t*Y)}
    x=X;y=Y}
  return s}
const hatch=(gap,ang,seed)=>{let s='';const c=Math.cos(ang),q=Math.sin(ang);let i=0;for(let o=-150;o<150;o+=gap){i++;const j=Math.sin(i*2.1+seed)*gap*.22,e=Math.sin(i*1.3+seed)*8;const f=(u)=>[100+c*u-q*(o+j),105+q*u+c*(o+j)];const a=f(-150+e),b=f(150+e);s+=`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`}return s}
const EO=l=>l=='wrap'||l=='beard'?'evenodd':'nonzero'
const big={skin:1,hair:1,cloth:1,hat:1,cloth2:1,hat2:1,skin2:1,dark:1,apron:1,metal:1,metal2:1,straw:1,hairsoft:1,leaf:1,white:1}
const STYLES={
 colour:{bg:a=>a.ground,rim:'#fffdf6'},
 ink:{bg:a=>'#ffffff',edge:'#1d1a19',rim:'#ffffff'},
 pencil:{bg:a=>'#f6f1e6',edge:'#8a8580',rim:'#f6f1e6'},
 water:{bg:a=>mix(a.ground,'#ffffff',.45),rim:'#ffffff'},
 chalk:{bg:a=>'#2f3f3a',edge:'#5b6f68'},
 print:{bg:a=>mix(a.ground,'#ffffff',.55)}}
function draw(ctx,a,size,opt={}){
  const st=STYLES[a.style]??STYLES.colour,c=colours(a),all=shapes(a),k=size/200,stil=a.style
  const paper=st.bg(a),D=new Map,path=(d,amp=0,seed=0)=>{const key=amp+'|'+seed+'|'+d;let p=D.get(key);if(!p)D.set(key,p=new Path2D(amp?flat(d,amp,seed):d));return p}
  ctx.save();ctx.scale(k,k);ctx.lineCap=ctx.lineJoin='round'
  // Scheibe
  const disc=new Path2D('M192 106A92 92 0 1 1 8 106A92 92 0 1 1 192 106Z')
  const edge=st.edge??mix(a.ground,'#43302a',.22),ew=stil=='ink'?3:2.4
  ctx.fillStyle=paper;ctx.fill(disc);ctx.strokeStyle=edge;ctx.lineWidth=ew;ctx.stroke(disc)
  if(stil=='water'){ctx.save();ctx.clip(disc);ctx.globalAlpha=.35;ctx.fillStyle=a.ground;ctx.fill(path('M20 60C60 10 150 20 185 80C200 130 170 190 110 180C50 200 0 140 20 60Z',5,3));ctx.fill(path('M50 70C80 40 140 40 165 90C180 140 140 170 100 160C50 160 30 110 50 70Z',5,1));ctx.restore()}
  if(stil=='print'){ctx.save();ctx.clip(disc);ctx.fillStyle=mix(a.ground,'#ffffff',.2);for(let y=0;y<24;y++)for(let x=0;x<24;x++){ctx.beginPath();ctx.arc(x*9+(y%2)*4.5,y*8+12,1.5,0,7);ctx.fill()}ctx.restore()}
  // Die Figur schaut oben aus der Scheibe heraus
  ctx.save();ctx.clip(new Path2D('M8 106A92 92 0 0 0 192 106L212 106L212 -20L-12 -20L-12 106Z'))
  ctx.save();ctx.translate(100,200);ctx.scale(.92,.92);ctx.translate(-100,-200)
  const inClip=(s,f)=>{ctx.save();if(s.cut)ctx.clip(new Path2D('M-50 -50L250 -50L250 250L-50 250Z'+s.cut),'evenodd');if(s.head)ctx.clip(path(s.head));if(s.body)ctx.clip(path(s.body));f();ctx.restore()}
  const wob={pencil:.9,chalk:.8,water:.7,ink:.55}[stil]??0
  if(st.rim)for(const s of all)if(s.fill!='-'&&s.layer!='face'&&!s.head)inClip(s,()=>{ctx.strokeStyle=st.rim;ctx.lineWidth=s.w+7;ctx.stroke(path(s.d,wob,1))})
  // Was die Haare abschneidet, bekommt dort keine Linie; das deckt der Hut.
  const dunkel=mix(a.ground,'#1d1230',.72)
  for(const s of all)inClip(s,()=>{
    const p=path(s.d,wob,1),rule=EO(s.layer),fc=s.fill!='-'?c[s.fill]:null,lc=s.line!='-'?c[s.line]:null
    const fill=(col,al=1,q=p)=>{ctx.globalAlpha=al;ctx.fillStyle=col;ctx.fill(q,rule);ctx.globalAlpha=1}
    const line=(col,w,al=1,q=p)=>{if(!w)return;ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke(q);ctx.globalAlpha=1}
    const clipped=f=>{ctx.save();ctx.clip(p,rule);f();ctx.restore()}
    if(stil=='colour'||!(stil in STYLES)){if(fc){fill(fc);if(s.w==0&&s.fill=='hair')line(fc,1)}
      if(lc)line(lc,s.w)
    }else if(stil=='ink'){
      const l=fc&&fc.length==7?lum(fc):1
      if(fc){
        if(s.fill=='glass')fill('#ffffff',.55)
        else if(s.fill=='ink'||s.fill=='hair3'||s.fill=='eye')fill('#1d1a19')
        else if(s.fill=='blush')clipped(()=>line('#1d1a19',1.1,.8,path(hatch(3.6,-1.1,1),.4,1)))
        else if(s.fill=='hairsoft')clipped(()=>line('#1d1a19',1.3,l<.6?.9:.5,path(hatch(3.4,1.2,2),.5,2)))
        else if(s.fill=='mouth')fill('#1d1a19')
        else if(s.fill=='skin'||s.fill=='skin2'){fill(mix('#ffffff','#8d8884',Math.min(1,Math.max(0,(.86-l)*1.25))));if(s.fill=='skin2'&&s.layer=='neck')clipped(()=>line('#1d1a19',1.2,.85,path(hatch(4,-.8,1),.4,1)))}
        else if(s.fill=='tongue'||s.fill=='lip'||s.fill=='plaster'||s.fill=='gold'||s.fill=='pink'||s.fill=='leaf')fill(s.fill=='lip'?'#8d8884':'#ffffff')
        else if(l<.36)fill('#1d1a19')
        else{fill('#ffffff');if(l<.86&&big[s.fill])clipped(()=>{line('#1d1a19',1.25,.95,path(hatch(l<.55?4.2:7,s.kind=='hair'||s.kind=='beard'?1.25:.75,2),.7,2));if(l<.47)line('#1d1a19',1.1,.9,path(hatch(5.5,-.5,4),.6,4))})}}
      if(lc){const strand=/2$/.test(s.line),base={hair2:c.hair,cloth2:c.cloth,hat2:c.hat}[s.line],on=strand&&base&&lum(base)<.36||s.line=='cloth'&&false
        const col=on||s.line=='white'?'#ffffff':'#1d1a19',w=s.line=='skin3'?s.w*.85:s.line=='gold'?s.w*.8:s.w*.8
        line(col,w);if(s.w>=2.4&&col!='#ffffff'){ctx.save();ctx.translate(.8,.9);line(col,w*.85);ctx.restore()}}
    }else if(stil=='pencil'){
      const l=fc&&fc.length==7?lum(fc):1,g='#4b4847'
      if(fc){fill(s.fill=='glass'?'#ffffff44':'#f6f1e6',s.fill=='hairsoft'||s.fill=='blush'?0:1)
        if(s.fill=='ink'||s.fill=='hair3'||s.fill=='eye'||s.fill=='mouth')fill(g,s.fill=='mouth'?.75:.92)
        else if(s.fill!='white'&&s.fill!='glass'){const t=(1-l)*(/skin/.test(s.fill)?.78:1) // the face stays lighter than what is on it
          fill(g,s.fill=='blush'?.12:t*t*.55)
          if(t>(/skin/.test(s.fill)?.3:.14))clipped(()=>{line(g,1.5,.25+t*.45,path(hatch(t>.5?3:4.4,s.kind=='hair'||s.kind=='beard'?1.35:-.85,s.i),.6,3));if(t>.62)line(g,1.4,.5,path(hatch(3.6,.5,s.i+3),.6,5))})}}
      if(lc){const al=s.line=='skin3'?.75:.9,w=Math.max(1.1,s.w*.52);line(g,w,al);if(s.w>=2)line(g,w*.7,al*.55,path(s.d,1.5,s.i%3+4))}
    }else if(stil=='water'){
      if(fc){if(s.fill=='ink')fill('#54403c',.95);else if(s.fill=='glass')fill('#ffffff',.4);else{
        const soft=s.fill=='hairsoft'||s.fill=='blush';if(!soft)fill('#ffffff');fill(mix(fc,'#ffffff',.12),soft?.7:.72)
        if(!soft)clipped(()=>{line(mix(fc,'#3a2a4c',.3),7,.16);line(mix(fc,'#3a2a4c',.35),2.6,.42);if(big[s.fill]){ctx.save();ctx.translate(5,9);fill(mix(fc,'#3a2a4c',.12),.22,path(s.d,3,s.i+1));ctx.restore()}})}}
      if(lc){if(s.fill=='-')line(s.line=='ink'?'#54403c':lc,s.w*.8,.85);else line(mix(fc&&fc.length==7?fc:'#54403c','#3a2030',.62),1.1,.75)}
    }else if(stil=='chalk'){
      const w0='#f4f1e6'
      if(fc){fill('#2f3f3a',s.fill=='glass'||s.fill=='hairsoft'||s.fill=='blush'?0:1)
        if(s.fill=='ink'||s.fill=='hair3')fill(w0,.95);else if(s.fill=='eye'||s.fill=='mouth')fill(w0,.3)
        else if(s.fill!='white'&&s.fill!='glass'){const skin=/skin/.test(s.fill);const pc=skin?mix(mix(fc,'#d9783f',.3),'#ffffff',lum(fc)<.3?.32:.12):mix(fc,'#ffffff',lum(fc)<.3?.5:.28)
          fill(pc,skin?.5:.2);if(!skin)clipped(()=>line(pc,2.6,.72,path(hatch(skin?5:4.2,s.kind=='hair'||s.kind=='beard'?1.3:-.8,s.i),.8,2)))}
        else if(s.fill=='white')fill(w0,s.layer=='face'?.9:.16)}
      if(lc){const col=s.line=='ink'||s.line=='skin3'||s.line=='frame'?w0:mix(lc,'#ffffff',.55);line(col,s.w*.72,.92);if(s.w>=2.4)line(col,1,.5,path(s.d,1.6,s.i%3+4))}
    }else{ // print: eine Farbe in vier Stufen
      const step=l=>l<.3?dunkel:l<.55?mix(a.ground,'#1d1230',.38):l<.78?mix(a.ground,'#ffffff',.25):'#fffdf6'
      if(fc){if(s.fill=='ink'||s.fill=='hair3'||s.fill=='mouth'||s.fill=='eye')fill(dunkel);else if(s.fill=='glass')fill('#ffffff',.4);else if(s.fill=='blush')fill(a.ground,.55);else if(s.fill=='hairsoft')fill(dunkel,.35);else if(s.fill=='skin2')fill(mix(step(lum(c.skin)),a.ground,.45));else fill(step(lum(fc)))}
      if(lc){const base={hair2:c.hair,cloth2:c.cloth,hat2:c.hat}[s.line],on=base&&lum(base)<.3||s.line=='skin3'&&lum(c.skin)<.3;line(on?mix(a.ground,'#ffffff',.25):s.line=='white'?'#fffdf6':dunkel,s.w)}
    }
    if(s.cut&&s.fill=='hair'&&s.w)clipped(()=>ctx.stroke&&line({ink:'#1d1a19',pencil:'#4b4847',water:mix(c.hair,'#3a2030',.62),chalk:'#f4f1e6',print:dunkel}[stil]??c.ink,s.w*(stil=='water'?.8:2),1,new Path2D(s.cut)))
    })
  ctx.restore();ctx.restore();ctx.strokeStyle=edge;ctx.lineWidth=ew;ctx.stroke(new Path2D('M12 134A92 92 0 0 0 188 134'));ctx.restore()}
// ---- Was gespeichert und geteilt wird, wie Avatar.kt: Unbekanntes zählt als der erste Teil, ohne gültigen Stil gibt es keinen Avatar
const FIRST={head:'round',hair:'short',eyes:'dots',brows:'soft',nose:'small',mouth:'smile',beard:'none',glasses:'none',hat:'none',clothes:'tshirt'}
const PAINT={skin:'efbd93',haircolour:'7d4b2a',iris:'5a3a26',cloth:'6fa8a0',hatcolour:'d96f5b',ground:'f7cf7f'}
const EXTRAS=['cheeks','freckles','mole','dimples','wrinkles','eyeshadow','studs','hoops','nosering','hearingaid','plaster','flour']
const NONE=new Set(['hair','brows','beard','glasses','hat'])
function parse(text){
  if(typeof text!='string'||!text.trim()||text.length>600)return null
  const said=new Map;for(const p of text.split(';')){const i=p.indexOf('=');if(i>0)said.set(p.slice(0,i),p.slice(i+1))}
  if(!Object.hasOwn(STYLES,said.get('style')??''))return null
  const a={style:said.get('style')}
  for(const k in FIRST){const n=said.get(k);a[k]=(n=='none'&&NONE.has(k))||BOOK[k]?.has(n)?n:FIRST[k]}
  a.extra=EXTRAS.filter(x=>(said.get('extra')??'').split(',').includes(x))
  for(const k in PAINT){const c=(said.get(k)??'').toLowerCase();a[k]='#'+(/^[0-9a-f]{6}$/.test(c)?c:PAINT[k])}
  return a}
const write=a=>[`style=${a.style}`,...Object.keys(FIRST).map(k=>`${k}=${a[k]}`),`extra=${EXTRAS.filter(x=>a.extra.includes(x)).join(',')}`,...Object.keys(PAINT).map(k=>`${k}=${a[k].slice(1)}`)].join(';')
return{read,parse,write,draw,BOOK,SLOTS,STYLES,FIRST,PAINT,EXTRAS}})()
export default Avatar;
