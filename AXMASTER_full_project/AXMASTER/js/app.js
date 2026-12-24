(()=>{
const $=id=>document.getElementById(id), c=$('canvas'),ctx=c.getContext('2d');
let bgImage=null,selected=0,drag=false,ratio='16:9';
let layers=[{text:'محتوای\nخوابام',x:.5,y:.55,size:150,fill:'#ffe36b',stroke:'#24120b',sw:18,glow:'#ff8b18',gs:24,shadow:'#000000',ss:12,font:'Tahoma',weight:'900',gap:0,rot:0}];
const current=()=>layers[selected]||layers[0];
function sync(){let l=current();$('textValue').value=l.text;$('fontSize').value=l.size;$('fontSizeVal').textContent=l.size;$('fill').value=l.fill;$('stroke').value=l.stroke;$('strokeWidth').value=l.sw;$('strokeVal').textContent=l.sw;$('glow').value=l.glow;$('glowSize').value=l.gs;$('shadow').value=l.shadow;$('shadowSize').value=l.ss;$('font').value=l.font;$('weight').value=l.weight;$('lineGap').value=l.gap;$('lineVal').textContent=l.gap;$('posX').value=Math.round(l.x*100);$('posY').value=Math.round(l.y*100);$('xVal').textContent=Math.round(l.x*100)+'%';$('yVal').textContent=Math.round(l.y*100)+'%';$('rotate').value=l.rot;$('rotateVal').textContent=l.rot+'°';render();renderLayers()}
function drawText(l,hi=false){
 const lines=l.text.split('\n'),font=l.weight+' '+l.size+'px '+l.font,lh=l.size*1.03+l.gap;
 ctx.save();ctx.translate(l.x*c.width,l.y*c.height);ctx.rotate(l.rot*Math.PI/180);ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 let maxW=Math.max(...lines.map(s=>ctx.measureText(s).width));let start=-(lines.length-1)*lh/2;
 if(l.ss){ctx.shadowColor=l.shadow;ctx.shadowBlur=l.ss;ctx.shadowOffsetX=0;ctx.shadowOffsetY=l.ss*.45}
 if(l.sw){ctx.strokeStyle=l.stroke;ctx.lineWidth=l.sw;lines.forEach((s,i)=>ctx.strokeText(s,0,start+i*lh))}
 if(l.gs){ctx.shadowColor=l.glow;ctx.shadowBlur=l.gs;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0}
 ctx.fillStyle=l.fill;lines.forEach((s,i)=>ctx.fillText(s,0,start+i*lh));
 ctx.restore();
}
function render(){
 ctx.clearRect(0,0,c.width,c.height);
 if($('transparent').value==='yes'){ }else{ctx.fillStyle=$('bgColor').value;ctx.fillRect(0,0,c.width,c.height)}
 if(bgImage){let scale=Math.max(c.width/bgImage.width,c.height/bgImage.height),w=bgImage.width*scale,h=bgImage.height*scale;ctx.drawImage(bgImage,(c.width-w)/2,(c.height-h)/2,w,h)}
 layers.forEach((l,i)=>{drawText(l);if(i===selected){ctx.save();ctx.translate(l.x*c.width,l.y*c.height);ctx.strokeStyle='#e9ae35';ctx.lineWidth=3;ctx.setLineDash([12,8]);ctx.strokeRect(-260,-120,520,240);ctx.setLineDash([]);ctx.fillStyle='#f8c34b';ctx.beginPath();ctx.arc(0,-130,9,0,Math.PI*2);ctx.fill();ctx.restore()}});
}
function renderLayers(){$('layerList').innerHTML='';layers.forEach((l,i)=>{let b=document.createElement('button');b.style.cssText='width:100%;text-align:right;margin:3px 0;background:'+(i===selected?'#51401e':'#191d28');b.textContent=(i===selected?'◉ ':'○ ')+(l.text.replace(/\n/g,' ' )||'لایه بدون متن');b.onclick=()=>{selected=i;sync()};$('layerList').appendChild(b)})}
function bind(id,key,parse=v=>v){$(id).addEventListener('input',e=>{current()[key]=parse(e.target.value);syncLabels();render()})}
function syncLabels(){$('fontSizeVal').textContent=current().size;$('strokeVal').textContent=current().sw;$('lineVal').textContent=current().gap;$('xVal').textContent=Math.round(current().x*100)+'%';$('yVal').textContent=Math.round(current().y*100)+'%';$('rotateVal').textContent=current().rot+'°'}
bind('textValue','text');bind('fontSize','size',Number);bind('fill','fill');bind('stroke','stroke');bind('strokeWidth','sw',Number);bind('glow','glow');bind('glowSize','gs',Number);bind('shadow','shadow');bind('shadowSize','ss',Number);bind('font','font');bind('weight','weight');bind('lineGap','gap',Number);bind('posX','x',v=>Number(v)/100);bind('posY','y',v=>Number(v)/100);bind('rotate','rot',Number);
$('bgColor').oninput=render;$('transparent').onchange=render;
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));['textTab','styleTab','layersTab'].forEach(id=>$(id).classList.toggle('hidden',id!==b.dataset.tab))});
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{let p=b.dataset.preset,sets={gold:['#ffe36b','#24120b','#ff8b18'],ice:['#eafaff','#123047','#55dfff'],fire:['#ffb13b','#54130a','#ff3c16'],pink:['#ff9bd5','#3d123f','#fa32d5'],green:['#c9ff79','#183b16','#75ff21'],white:['#ffffff','#333333','#999999']};let s=sets[p];Object.assign(current(),{fill:s[0],stroke:s[1],glow:s[2],sw:18,gs:24});document.querySelectorAll('[data-preset]').forEach(x=>x.classList.toggle('selected',x===b));sync()});
$('addTextBtn').onclick=()=>{layers.push({...current(),text:'متن جدید',x:.5,y:.5});selected=layers.length-1;sync()};
$('duplicateBtn').onclick=()=>{layers.push({...current(),x:Math.min(.85,current().x+.04),y:Math.min(.85,current().y+.04)});selected=layers.length-1;sync()};
$('deleteBtn').onclick=()=>{if(layers.length>1){layers.splice(selected,1);selected=Math.max(0,selected-1);sync()}};
$('resetBtn').onclick=()=>{current().x=.5;current().y=.55;current().rot=0;sync()};
$('resetFxBtn').onclick=()=>{Object.assign(current(),{sw:0,gs:0,ss:0});sync()};
$('boldBtn').onclick=()=>{current().weight=current().weight==='900'?'700':'900';sync()};
$('centerBtn').onclick=()=>{current().x=.5;sync()};
$('uploadBgBtn').onclick=()=>$('bgFile').click();
$('bgFile').onchange=e=>{let f=e.target.files[0];if(!f)return;let im=new Image();im.onload=()=>{bgImage=im;render()};im.src=URL.createObjectURL(f)};
$('clearBgBtn').onclick=()=>{bgImage=null;render()};
$('ratio').onchange=e=>setRatio(e.target.value);$('ratioBtn').onclick=()=>{let opts=['16:9','1:1','9:16','4:3'];setRatio(opts[(opts.indexOf(ratio)+1)%opts.length]);$('ratio').value=ratio};
function setRatio(r){ratio=r;let [w,h]=r.split(':').map(Number),base=1920;c.width=base;c.height=Math.round(base*h/w);$('sizeLabel').textContent=c.width+' × '+c.height;$('ratioBtn').textContent='نسبت تصویر: '+r;render()}
$('exportBtn').onclick=()=>{let old=selected;render();let a=document.createElement('a');a.download='AXMASTER-design.png';a.href=c.toDataURL('image/png');a.click();$('statusText').textContent='تصویر با موفقیت ذخیره شد';selected=old;render()};
function pointer(e){let r=c.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*c.width,y:(e.clientY-r.top)/r.height*c.height}}
c.addEventListener('pointerdown',e=>{let p=pointer(e),best=-1,dist=Infinity;layers.forEach((l,i)=>{let d=Math.hypot(p.x-l.x*c.width,p.y-l.y*c.height);if(d<Math.min(c.width,c.height)*.24&&d<dist){best=i;dist=d}});if(best>=0){selected=best;drag=true;c.setPointerCapture(e.pointerId);sync()}});
c.addEventListener('pointermove',e=>{if(!drag)return;let p=pointer(e);current().x=Math.max(.02,Math.min(.98,p.x/c.width));current().y=Math.max(.05,Math.min(.95,p.y/c.height));syncLabels();render()});
c.addEventListener('pointerup',()=>drag=false);c.addEventListener('pointercancel',()=>drag=false);
sync();
})();
