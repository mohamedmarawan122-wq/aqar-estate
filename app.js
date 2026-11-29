(function(){
var $=function(s,r){return (r||document).querySelector(s)};
function rnd(seed){var s=seed;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function tower(svg,n,opt){
  var R=rnd(opt.seed||7),h='';
  h+='<defs><linearGradient id="g'+opt.id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a9aa0"/><stop offset="1" stop-color="#55555a"/></linearGradient>'+
     '<linearGradient id="w'+opt.id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e222b"/><stop offset="1" stop-color="#0d0f13"/></linearGradient></defs>';
  h+='<rect x="30" y="668" width="340" height="6" fill="#2a2a2d"/>';
  var fh=Math.min(44,610/n);
  for(var i=0;i<n;i++){
    var y0=668-(i+1)*fh,r=(R()*70-35).toFixed(0),d=(i*0.09+0.2).toFixed(2);
    h+='<g class="fl" style="--r:'+r+'deg;--d:'+d+'s" data-i="'+i+'">';
    h+='<rect x="74" y="'+(y0+7)+'" width="252" height="'+(fh-7)+'" fill="url(#w'+opt.id+')"/>';
    for(var k=0;k<5;k++){
      if(k<4){var lit=R()>.55;h+='<rect class="win'+(lit?' on':'')+'" x="'+(88+k*60)+'" y="'+(y0+13)+'" width="40" height="'+(fh-16)+'" fill="'+(lit?'#ff9a3c':'#1f242e')+'" opacity="'+(lit?(.55+R()*.4).toFixed(2):'.9')+'"/>'}
      h+='<rect x="'+(74+k*61)+'" y="'+(y0+7)+'" width="9" height="'+(fh-7)+'" fill="#6b6b70"/>';
    }
    h+='<rect x="64" y="'+y0+'" width="272" height="7" fill="url(#g'+opt.id+')"/></g>';
  }
  if(opt.crane){
    var top=668-n*fh;
    h+='<g class="fl" style="--r:20deg;--d:'+(n*0.09+.5).toFixed(2)+'s"><rect x="196" y="'+(top-120)+'" width="8" height="120" fill="#ff5a1f"/><rect x="90" y="'+(top-128)+'" width="240" height="7" fill="#ff5a1f"/><rect x="100" y="'+(top-121)+'" width="2" height="40" fill="#ffffff88"/><rect x="96" y="'+(top-82)+'" width="12" height="9" fill="#ff9a3c"/></g>';
  }
  if(opt.float){
    var top2=668-n*fh;
    [[20,top2-30,110,-4],[290,top2+40,100,5],[230,top2-90,80,-3]].forEach(function(p,j){
      h+='<g class="fl fs" style="--r:'+(j*40-30)+'deg;--d:'+(1.6+j*.2)+'s;animation-delay:'+(-j*1.7)+'s"><polygon points="'+p[0]+','+p[1]+' '+(p[0]+p[2])+','+(p[1]+p[3])+' '+(p[0]+p[2]+10)+','+(p[1]+p[3]+9)+' '+(p[0]+10)+','+(p[1]+9)+'" fill="url(#g'+opt.id+')"/><rect x="'+(p[0]+10)+'" y="'+(p[1]+9)+'" width="'+p[2]+'" height="5" fill="#3a3a3d" transform="skewY('+p[3]/2+')"/></g>';
    });
  }
  svg.innerHTML=h;
  return svg.querySelectorAll('.fl[data-i]');
}
// hero
var ht=$('#heroTower');tower(ht,12,{id:'h',seed:11,crane:true,float:true});
setTimeout(function(){ht.classList.add('go')},350);
(function(){var d=$('#dust'),b=ht.getBoundingClientRect();
  setTimeout(function(){for(var i=0;i<46;i++){var e=document.createElement('i');var a=Math.random()*6.28,v=80+Math.random()*320;
    e.style.left=(b.left+b.width*.5)+'px';e.style.top=(b.bottom-30)+'px';e.style.setProperty('--x',Math.cos(a)*v+'px');e.style.setProperty('--y',(-Math.abs(Math.sin(a))*v*.9)+'px');
    e.style.animationDelay=(Math.random()*.5)+'s';d.appendChild(e)}},1500)})();
addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;ht.style.setProperty('--mx',x.toFixed(3));ht.style.setProperty('--my',y.toFixed(3))},{passive:true});
// build scroll
var bt=$('#buildTower'),N=16,floors=tower(bt,N,{id:'b',seed:23,crane:false});
bt.querySelectorAll('.fl').forEach(function(f){f.style.transition='none';f.style.transform='translateY(-60px)';f.style.opacity=0});
var steps=[[0,'الأرض','بنختار القطعة ونشتريها كاش. مفيش وسطاء ومفيش تقسيط على الأرض.',0],
 [.16,'الأساس','حفر وخوازيق وخرسانة معتمدة من استشاري مستقل قبل أي دور.',3],
 [.38,'الهيكل','دور كل ١٠ أيام. الجدول معلّق في الموقع وعلى تطبيق العميل.',12],
 [.7,'التشطيب','واجهات وسباكة وكهرباء. بنختبر كل وحدة قبل ما تتسلّم.',20],
 [.92,'المفتاح','تسليم في الميعاد المكتوب في العقد، أو بنرجّعلك فلوسك.',24]];
var sec=$('#build'),cur=-1,sn=$('#sn'),st=$('#st'),sp=$('#sp'),bar=$('#bar'),box=$('#stepBox');
function clamp(x){return Math.max(0,Math.min(1,x))}
function onScroll(){
  var r=sec.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));
  bar.style.width=(p*100)+'%';
  var fp=clamp((p-.1)/.78)*N;
  floors.forEach(function(f,i){var v=clamp(fp-i);f.style.opacity=v;f.style.transform='translateY('+((1-v)*-80).toFixed(1)+'px)'});
  var lit=p>.72;
  bt.querySelectorAll('.win').forEach(function(w,i){w.style.opacity=lit?(.7+((i*37)%30)/100):''; if(lit)w.setAttribute('fill','#ff9a3c')});
  var s=0;steps.forEach(function(x,i){if(p>=x[0])s=i});
  if(s!==cur){cur=s;st.textContent=steps[s][1];sp.textContent=steps[s][2];box.animate([{transform:'translateY(14px)',opacity:.2},{transform:'none',opacity:1}],{duration:380,easing:'ease-out'})}
  var mo=Math.round(p*24);sn.textContent=(mo<10?'0':'')+mo;
  $('#nav').classList.toggle('s',scrollY>40);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// project cards
var P=[['ذروة تاورز','العاصمة الإدارية الجديدة','٤٢ دور · ١٨٠ وحدة','من ٣٫٢ مليون ج.م','TOWERS',31,'#ff5a1f'],
 ['ذروة ريزيدنس','التجمع الخامس · القاهرة الجديدة','كمبوند · ٦٤٠ وحدة','من ٤٫٥ مليون ج.م','RESIDENCE',47,'#ff9a3c'],
 ['ذروة بيتش','رأس الحكمة · الساحل الشمالي','شاليهات · ٣٢٠ وحدة','من ٢٫٩ مليون ج.م','BEACH',59,'#ffb55a']];
var cw=$('#cards');
P.forEach(function(p,ci){
  var R=rnd(p[5]),s='<defs><linearGradient id="sk'+ci+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1210"/><stop offset=".7" stop-color="'+p[6]+'" stop-opacity=".55"/><stop offset="1" stop-color="#0b0b0c"/></linearGradient></defs><rect width="400" height="260" fill="url(#sk'+ci+')"/><circle cx="'+(90+ci*110)+'" cy="86" r="34" fill="'+p[6]+'" opacity=".9"/>';
  var x=0;while(x<400){var w=26+R()*34,hh=60+R()*(ci==0?170:ci==1?100:60);
    s+='<rect x="'+x+'" y="'+(260-hh)+'" width="'+(w-3)+'" height="'+hh+'" fill="#121214"/>';
    for(var y=260-hh+8;y<250;y+=12)for(var xx=x+4;xx<x+w-9;xx+=9)if(R()>.62)s+='<rect x="'+xx+'" y="'+y+'" width="4" height="6" fill="#ffb55a" opacity="'+(.4+R()*.5).toFixed(2)+'"/>';
    x+=w}
  var d=document.createElement('article');d.className='card';d.style.transitionDelay=(ci*.12)+'s';
  d.innerHTML='<div class="art"><b>'+p[4]+'</b><svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice">'+s+'</svg></div><div class="info"><h3>'+p[0]+'</h3><div class="loc">'+p[1]+'</div><div class="sp"><span>'+p[2]+'</span></div><div class="pr"><div><span>السعر (تجريبي)</span><br><strong>'+p[3]+'</strong></div><a class="btn" href="#contact">اطلب تفاصيل</a></div></div>';
  cw.appendChild(d)});
// reveals + counters
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.card,.rv,.projects .bigT,.projects .eyebrow').forEach(function(e){e.classList.add('rv');io.observe(e)});
document.querySelectorAll('.card').forEach(function(e){e.classList.remove('rv')});document.querySelectorAll('.card').forEach(function(e){io.observe(e)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=performance.now();
  (function f(t){var k=Math.min(1,(t-t0)/1600),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=(el.dataset.sep?v.toLocaleString('en-US'):v)+(el.dataset.suf||'');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
document.querySelectorAll('[data-to]').forEach(function(e){co.observe(e)});
$('#form').addEventListener('submit',function(e){e.preventDefault();
  var t='أهلاً ذروة، أنا '+$('#fn').value+' ('+$('#fp').value+') مهتم بـ '+$('#ft').value+' وعايز أحجز زيارة للموقع. (رسالة من موقع تجريبي)';
  try{t+='\n'+OrderTrack.tag(OrderTrack.log({item:$('#ft').value,total:0,test:1}))}catch(x){}window.open('https://wa.me/201000000000?text='+encodeURIComponent(t),'_blank')});
})();
