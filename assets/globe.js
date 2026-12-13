'use strict';
(() => {
  const $ = sel => document.querySelector(sel);
  const zh = document.documentElement.lang.startsWith('zh');
  const txt = (en,cn) => zh ? cn : en;
  const root = $('.atlas-page').dataset.photoRoot;
  const places = window.travelPlaces.map(p => ({
    ...p, name: txt(p.en,p.zh), coord:[p.lon,p.lat],
    time: new Intl.DateTimeFormat('en-GB',{timeZone:p.zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),
    credit: window.photoCredits[p.photo]
  }));
  const label = p => p.area[zh?1:0];
  const byId = id => places.find(p=>p.id===id);
  const zone = $('.map-zone'), canvas = $('canvas'), ctx = canvas.getContext('2d');
  const list = $('.place-list'), search = $('.place-search input');
  const card = $('.travel-photo'), tip = $('.location-tip');
  const prefs = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:860px)');
  const pi = Math.PI, radians = pi/180;
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  const wrap = deg => ((deg+180)%360+360)%360-180;
  const home = {lon:-58,lat:32,zoom:1};
  const view = {...home};
  const drag = new Map();
  let size = 0, cx = 0, ratio=1, selected=null, hover=null, sun, night, frame=0, motion=0;
  let gesture, maybeTap, wasDrag;
  const projection=d3.geoOrthographic().clipAngle(90).precision(.42);
  const path=d3.geoPath(projection);
  const mesh=d3.geoGraticule().step([15,15])();
  const geometry = topo => ({
    land:topojson.feature(topo,topo.objects.land),
    borders:topojson.mesh(topo,topo.objects.countries,(a,b)=>a!==b)
  });
  const world = window.travelWorld;
  const low=geometry(world.coarse), high=geometry(world.fine);
  const states=topojson.mesh(world.states,world.states.objects.states,(a,b)=>a!==b);
  const palettes = [
    {water:'#b7e3ea', land:'#8bc8a9', grid:'#387f9044', coast:'#448c81', border:'#f5f7dbed', state:'#edf6ded1'},
    {water:'#183752', land:'#30616b', grid:'#95c7d633', coast:'#70a9a8', border:'#82b2ac9e', state:'#81aba993'}
  ];
  const svg = [$('.day .icon'),$('.night .icon')];
  const coordinates = p=>`${p.regional?'≈ ':''}${Math.abs(p.lat).toFixed(2)}° ${p.lat<0?'S':'N'}  ·  ${Math.abs(p.lon).toFixed(2)}° ${p.lon<0?'W':'E'}`;
  function make(tag, parent, className='',text='') {
    const node=document.createElement(tag);
    node.className=className;
    node.textContent=text;
    parent.append(node);
    return node;
  }
  function link(el,url,name) {
    const a=make('a',el,'',name);
    a.href=url;
    a.rel='noopener noreferrer';
    a.target='_blank';
    return a;
  }
  function addCredit(el,p) {
    el.replaceChildren();
    const c=p.credit;
    if (!c) {
      if (p.caption) el.textContent=Array.isArray(p.caption)?txt(...p.caption):p.caption;
      return;
    }
    link(el,c.source,c.author).title=c.title+txt(' · Resized and converted to WebP',' · 已缩小并转换为 WebP');
    el.append(' · ');
    link(el,c.licenseUrl,c.license);
  }
  for(const p of places) {
    p.li=make('li',list);
    p.row=make('button',p.li,'place-row');
    p.row.type='button';
    p.row.setAttribute('aria-pressed','false');
    const img=make('img',p.row);
    img.alt=''; img.loading='lazy'; img.src=root+p.photo;
    const location=make('span',p.row);
    make('b',location,'',p.name);
    make('small',location,'',label(p));
    p.clock=make('span',p.row,'local-clock');
    p.dot=make('button',$('.map-points'),'point');
    p.dot.type='button';
    p.dot.setAttribute('aria-label',txt('Show ','查看')+p.name+txt(' on the globe','的明信片'));
    p.dot.setAttribute('aria-pressed','false');
    p.dot.dataset.id=p.id;
    p.dot.addEventListener('click',e=>{if(!e.detail) select(p)});
    p.dot.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!drag.size) showTip(p)});
    p.dot.addEventListener('pointerleave',()=>showTip(null));
    p.dot.addEventListener('focus',()=>{if(!drag.size)showTip(p)});
    p.dot.addEventListener('blur',()=>showTip(null));
    p.row.addEventListener('click',()=>select(p,true));
    p.row.addEventListener('mouseenter',()=>{if(!selected&&!p.dot.hidden)showTip(p)});
    p.row.addEventListener('mouseleave',()=>showTip(null));
  }
  function filterList(){
    const q=search.value.trim().toLowerCase();
    let count=0;
    for (const p of places){
      p.li.hidden=![p.en,p.zh,...p.area,p.keywords||''].join(' ').toLowerCase().includes(q);
      if(!p.li.hidden) count++;
    }
    list.scrollTop=0;
    $('.empty').hidden=!!count;
    $('.place-count').textContent=count+txt(count===1?' place':' places',' 个地点');
  }
  search.addEventListener('input',filterList);
  filterList();
  function updateTime(){
    const now=new Date();
    sun=subsolarPoint(now);
    // Project the hemisphere opposite the subsolar point. Flat ink colors only.
    night=d3.geoCircle().center([wrap(sun[0]+180),-sun[1]]).radius(90).precision(1)();
    const clock=$('#current-time');
    clock.dateTime=now.toISOString();
    clock.textContent=now.toISOString().slice(11,16)+' UTC';
    for(const p of places) {
      p.dark=d3.geoDistance(p.coord,sun)>pi/2;
      p.dot.classList.toggle('dark',p.dark);
      p.clock.className='local-clock '+(p.dark?'night':'day');
      const status=p.dark?txt('Night','夜晚'):txt('Day','白天');
      p.clock.title=status;
      p.clock.setAttribute('aria-label',status+' '+p.time.format(now));
      p.clock.replaceChildren(svg[+p.dark].cloneNode(true),p.time.format(now));
    }
    schedule();
  }
  function tick(){updateTime();setTimeout(tick,60000-Date.now()%60000+50)}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateTime()});

  function shape(geo){
    const result=new Path2D();
    path.context(result)(geo);
    return result;
  }
  function stroke(line,color,width){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(line);
  }
  function paint() {
    if(!size) return;
    const r=cx*view.zoom;
    const coarse=motion||drag.size;
    const shapes=coarse?low:high;
    projection.rotate([-view.lon,-view.lat,0]).translate([cx,cx]).scale(r)
      .clipExtent([[0,0],[size,size]]);
    const land=shape(shapes.land), borders=shape(shapes.borders), grid=shape(mesh);
    const us=view.zoom>=1.55 && !coarse ? shape(states):null;
    const shadow=shape(night);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,size,size);
    ctx.save();
    ctx.beginPath();ctx.arc(cx,cx,cx,0,2*pi);ctx.clip();
    for(const [i,palette] of palettes.entries()){
      ctx.save();
      if(i)ctx.clip(shadow);
      ctx.fillStyle=palette.water;ctx.fillRect(0,0,size,size);
      ctx.fillStyle=palette.land;ctx.fill(land);
      stroke(grid,palette.grid,.65);
      if(us)stroke(us,palette.state,1);
      stroke(borders,palette.border,view.zoom>1?.95:.7);
      stroke(land,palette.coast,.85);
      ctx.restore();
    }
    ctx.restore();
    positionPins();
    $('#minus').disabled=view.zoom<=1.0001;
    $('#plus').disabled=view.zoom>=11.999;
  }
  function schedule() {
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()});
  }
  function positionPins(){
    const visible=[];
    for(const p of places){
      const [x,y]=projection(p.coord);
      const hidden=d3.geoDistance([view.lon,view.lat],p.coord)>pi/2 || Math.hypot(x-cx,y-cx)>cx+.01;
      if(p.dot.hidden!==hidden) p.dot.hidden=hidden;
      if(hidden)continue;
      p.x=x;p.y=y;
      p.anchor=[x,y];
      visible.push(p);
    }
    // At low zoom, separate adjacent city pins and keep their exact anchors with fine leader lines.
    const padding=size<370?20:23;
    for(let pass=0;pass<16;pass++){
      for(let i=0;i<visible.length;i++){
        const a=visible[i];
        for(let j=i+1;j<visible.length;j++){
          const b=visible[j], dx=a.x-b.x,dy=a.y-b.y;
          const distance=Math.hypot(dx,dy);
          if(distance>=padding)continue;
          const shift=(padding-distance)/(a===selected||b===selected?1:2);
          const sx=distance?shift*dx/distance:shift, sy=distance?shift*dy/distance:0;
          if(a!==selected){a.x+=sx;a.y+=sy}
          if(b!==selected){b.x-=sx;b.y-=sy}
        }
      }
      for(const p of visible){
        const length=Math.hypot(p.x-cx,p.y-cx);
        if(length>cx-6&&p!==selected){
          p.x=cx+(p.x-cx)*(cx-6)/length;
          p.y=cx+(p.y-cx)*(cx-6)/length;
        }
      }
    }
    for(const p of visible){
      const [x,y]=p.anchor;
      if(Math.hypot(x-p.x,y-p.y)>4){
        ctx.strokeStyle=p.dark?'#dff2f3cc':'#326052b3';ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(p.x,p.y);ctx.stroke();
        ctx.fillStyle=ctx.strokeStyle;
        ctx.beginPath();ctx.arc(x,y,1.7,0,2*pi);ctx.fill();
      }
      p.dot.style.left=p.x+'px';p.dot.style.top=p.y+'px';
    }
    if(hover)showTip(hover);
    if(selected&&!card.hidden)card.style.bottom=(size-selected.y)+'px';
  }
  function showTip(p){
    hover=p;
    tip.hidden=!p||p.dot.hidden||!!selected||!!motion;
    if(tip.hidden)return;
    tip.textContent=p.name;
    tip.style.left=clamp(p.x,tip.offsetWidth/2,size-tip.offsetWidth/2)+'px';
    tip.style.top=Math.max(p.y,28)+'px';
  }

  function cancelMotion(){
    if(motion)cancelAnimationFrame(motion);
    motion=0;
  }
  function moveTo(target,finish,duration=720){
    cancelMotion();
    showTip(null);
    const start=performance.now(),before={...view};
    const dx=wrap(target.lon-before.lon);
    const wideTurn=Math.abs(dx)>48 && Math.max(before.zoom,target.zoom)>2;
    const ease=t=>t*t*(3-2*t);
    function step(now){
      const t=prefs.matches||!duration?1:clamp((now-start)/duration,0,1);
      const f=ease(t);
      view.lon=wrap(before.lon+dx*f);
      view.lat=before.lat+(target.lat-before.lat)*f;
      view.zoom=wideTurn?(t<.5?1+(before.zoom-1)*(1-ease(2*t)):1+(target.zoom-1)*ease(2*t-1))
        :before.zoom+(target.zoom-before.zoom)*f;
      motion=t<1?requestAnimationFrame(step):0;
      paint();
      if(!motion)finish?.();
    }
    motion=requestAnimationFrame(step);
  }
  const selectedView = p=>{
    const zoom=p.regional?3.4:5.4;
    const drop=clamp(170/size,.33,.54);
    return {lon:p.lon,lat:p.lat+Math.asin(drop/zoom)/radians,zoom};
  };
  function syncLink(id){
    const next=new URL(location.href);
    next.hash=id||'';
    if(next.href!==location.href){
      try{history.replaceState(null,'',next)}catch{/* Some local file viewers disable URL updates. */}
    }
    const lang=$('.lang'), swap=new URL(lang.href);
    swap.hash=next.hash;
    lang.href=swap.href;
  }
  function clearSelection(){
    if(!selected)return;
    selected.row.setAttribute('aria-pressed','false');
    selected.dot.setAttribute('aria-pressed','false');
    card.hidden=true;
    selected=null;
    syncLink('');
  }
  function reset(){
    clearSelection();
    moveTo(home);
  }
  function select(p,fromList=false,initial=false){
    clearSelection();showTip(null);
    selected=p;
    if(p.li.hidden){search.value='';filterList()}
    p.row.setAttribute('aria-pressed','true');
    p.dot.setAttribute('aria-pressed','true');
    syncLink(p.id);
    if(!fromList){
      const diff=p.li.getBoundingClientRect().top-list.getBoundingClientRect().top;
      list.scrollTop+=diff-(list.clientHeight-p.li.offsetHeight)/2;
    }
    const photo=card.querySelector('img');
    photo.src=root+p.photo;
    photo.alt=p.name+' · '+(p.credit?.title||label(p));
    $('.photo-link').href=photo.src;
    $('.photo-name').textContent=p.name;
    $('.coordinates').textContent=coordinates(p);
    addCredit($('.photo-author'),p);
    if(mobile.matches&&fromList) $('.stage').scrollIntoView({block:'center',behavior:prefs.matches?'instant':'smooth'});
    moveTo(selectedView(p),()=>{
      if(selected!==p)return;
      card.style.bottom=(size-p.y)+'px';
      card.hidden=false;
      if(!initial) $('.dismiss').focus({preventScroll:true});
    },initial?0:850);
  }
  function dismiss(){
    const center={lon:view.lon,lat:view.lat,zoom:1};
    clearSelection();
    moveTo(center,null,510);
    canvas.focus({preventScroll:true});
  }
  function zoom(factor){
    const next=clamp(view.zoom*factor,1,12);
    clearSelection();
    moveTo({...view,zoom:next},null,250);
  }
  $('#plus').addEventListener('click',()=>zoom(1.55));
  $('#minus').addEventListener('click',()=>zoom(1/1.55));
  $('#reset').addEventListener('click',reset);
  $('.dismiss').addEventListener('click',dismiss);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&selected) dismiss();
  });
  canvas.addEventListener('keydown',e=>{
    const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
    if(dir){
      clearSelection();
      const angle=15/view.zoom;
      moveTo({...view,lon:view.lon+dir[0]*angle,lat:clamp(view.lat+dir[1]*angle,-89,89)},null,170);
    }else if(e.key==='+'||e.key==='=')zoom(1.55);
    else if(e.key==='-')zoom(1/1.55);
    else if(e.key==='Home')reset();
    else return;
    e.preventDefault();
  });
  function readGesture(){
    const [a,b]=drag.values();
    return {x:b?(a.x+b.x)/2:a.x, y:b?(a.y+b.y)/2:a.y, span:b?Math.max(Math.hypot(a.x-b.x,a.y-b.y),1):0,...view};
  }
  zone.addEventListener('pointerdown',e=>{
    if(e.button!==0||card.contains(e.target))return;
    cancelMotion();showTip(null);
    zone.setPointerCapture(e.pointerId);
    drag.set(e.pointerId,{x:e.clientX,y:e.clientY});
    maybeTap=drag.size===1?byId(e.target.closest('.point')?.dataset.id):null;
    wasDrag=drag.size>1;
    gesture=readGesture();
    zone.classList.add('dragging');
  });
  zone.addEventListener('pointermove',e=>{
    if(!drag.has(e.pointerId))return;
    drag.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const current=readGesture();
    const dx=current.x-gesture.x,dy=current.y-gesture.y;
    if(!wasDrag&&Math.hypot(dx,dy)<4)return;
    wasDrag=true;maybeTap=null;clearSelection();
    const distance=cx*gesture.zoom*radians;
    view.lon=wrap(gesture.lon-dx/(distance*Math.max(.35,Math.cos(gesture.lat*radians))));
    view.lat=clamp(gesture.lat+dy/distance,-89.9,89.9);
    if(gesture.span&&current.span)view.zoom=clamp(gesture.zoom*current.span/gesture.span,1,12);
    schedule();
  });
  function release(e){
    if(!drag.delete(e.pointerId))return;
    if(drag.size){gesture=readGesture();return}
    zone.classList.remove('dragging');
    if(e.type==='pointerup'&&!wasDrag){
      if(maybeTap)select(maybeTap);
      else if(selected)dismiss();
    }
    if(selected&&card.hidden&&!motion)select(selected);
    maybeTap=null;
    schedule();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])zone.addEventListener(type,release);
  zone.addEventListener('wheel',e=>{
    if(card.contains(e.target)||!e.deltaY)return;
    if(view.zoom<=1&&e.deltaY>0&&!selected)return;
    e.preventDefault();
    cancelMotion();clearSelection();showTip(null);
    view.zoom=clamp(view.zoom*Math.exp(clamp(-e.deltaY*(e.deltaMode===1?.04:.0018),-.4,.4)),1,12);
    schedule();
  },{passive:false});

  function resize(){
    const width=zone.getBoundingClientRect().width;
    if(!width)return;
    const pixels=Math.round(width*Math.min(2,window.devicePixelRatio||1));
    if(width===size&&canvas.width===pixels)return;
    size=width;cx=width/2;
    ratio=pixels/width;
    canvas.width=canvas.height=pixels;
    if(selected&&!motion)Object.assign(view,selectedView(selected));
    paint();
  }
  tick();
  resize();
  new ResizeObserver(resize).observe(zone);
  window.addEventListener('resize',resize);
  window.addEventListener('pageshow',schedule);
  canvas.addEventListener('contextrestored',schedule);
  function openLocation(){
    const p=byId(location.hash.slice(1));
    if(p)select(p,false,true);
    else if(selected)reset();
  }
  openLocation();
  window.addEventListener('hashchange',openLocation);
})();
