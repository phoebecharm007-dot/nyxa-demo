/* PROJECT NYXA — storefront demo interactions */
(function(){
  'use strict';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var page = document.body.getAttribute('data-page') || '';

  /* ---------- shared markup ---------- */
  var NAV = [['Shop','shop.html'],['Lookbook','lookbook.html'],['Campaign','campaign.html'],['About','about.html'],['Contact','contact.html']];
  function navLinks(cls){return NAV.map(function(n){return '<a href="'+n[1]+'" class="'+(cls||'')+'">'+n[0]+(cls==='mlink'?'<span>↗</span>':'')+'</a>';}).join('');}

  function header(){
    return '<header class="hdr" id="hdr"><div class="hdr__in">'
      + '<a class="brand" href="index.html" aria-label="Project Nyxa — home">'
      +   '<span class="brand__lock"><svg class="brand__xi" viewBox="0 0 100 84" aria-hidden="true"><rect x="0" y="0" width="100" height="13" fill="currentColor"></rect><rect x="20" y="35" width="60" height="13" fill="#C8202F"></rect><rect x="0" y="71" width="100" height="13" fill="currentColor"></rect></svg>'
      +   '<img class="brand__word" src="assets/img/logo/nyxa_ink_word.png" alt="Project Nyxa"></span>'
      +   '<span class="brand__sub">00:00 — the hour the world isn\'t watching</span>'
      + '</a>'
      + '<nav class="nav">'+navLinks('')+'</nav>'
      + '<div class="hdr__r">'
      +   '<a href="contact.html" class="hdr__contact">Contact <span>↗</span></a>'
      +   '<button class="icon-btn" data-cart-open>Cart <span class="cart-count" id="cc">0</span></button>'
      +   '<button class="menu-btn" aria-label="Menu" data-menu></button>'
      + '</div></div></header>'
      + '<div class="mmenu" id="mmenu"><a href="index.html" class="mlink">Home<span>↗</span></a>'+navLinks('mlink')+'</div>';
  }
  function footer(){
    var marqRun = new Array(5).join('<span>From Seoul to London <span class="x">✕</span> to New York <span class="x">✕</span> Est. MMXXVI <span class="x">✕</span></span>');
    return '<section class="pre-footer">'
      + '<a class="pre-footer__claim" href="shop.html">Claim the night <span class="arr">→</span></a>'
      + '</section>'
      + '<footer class="site-footer">'
      +   '<div class="figs" aria-hidden="true">'
      +     '<img class="ff ff--l2" src="assets/img/figures/cut_crouch.png" alt="">'
      +     '<img class="ff ff--l1" src="assets/img/figures/cut_stand1.png" alt="">'
      +     '<img class="ff ff--r2" src="assets/img/figures/cut_crouch.png" alt="">'
      +     '<img class="ff ff--r1" src="assets/img/figures/cut_stand1.png" alt="">'
      +   '</div>'
      +   '<div class="footer-marquee" aria-hidden="true"><div class="footer-marquee__row">'+marqRun+'</div></div>'
      +   '<div class="footer-logo"><img src="assets/img/logo/nyxa_lockup_t.png" alt="Project Nyxa"></div>'
      +   '<div class="footer-cols">'
      +     '<div class="fcol"><h4>Stores</h4><div class="fvals"><ul><li><a href="shop.html">Online — worldwide</a></li><li><a href="#">Seoul</a></li></ul><ul><li><a href="#">London</a></li><li><a href="#">New York</a></li></ul></div></div>'
      +     '<div class="fcol"><h4>Follow us</h4><div class="fvals"><ul><li><a href="#">Instagram</a></li><li><a href="#">TikTok</a></li></ul><ul><li><a href="#">YouTube</a></li><li><a href="#">Pinterest</a></li></ul></div></div>'
      +     '<div class="fcol"><h4>Contact</h4><div class="fvals"><ul><li><a href="contact.html">hello@projectnyxa.com</a></li><li><a href="contact.html">press@projectnyxa.com</a></li></ul><ul><li><a href="contact.html">Stockists</a></li><li><a href="contact.html">FAQ</a></li></ul></div></div>'
      +   '</div>'
      +   '<div class="footer-word" aria-hidden="true">NYXA</div>'
      +   '<div class="footer-bottom"><span>© MMXXVI Project Nyxa™ · projectnyxa.com</span><span>Born of Nyx, goddess of night</span></div>'
      + '</footer>';
  }
  function cart(){
    return '<div class="scrim" data-cart-close></div><aside class="cart" aria-label="Cart">'
      + '<div class="cart__head"><span class="cart__title">Your bag</span><button class="icon-btn" data-cart-close>Close ✕</button></div>'
      + '<div class="cart__items" id="cartItems"></div>'
      + '<div class="cart__foot"><div class="cart__row"><span>Subtotal</span><span id="cartTotal">$0</span></div>'
      +   '<div class="cart__row" style="color:var(--ash)"><span>Shipping</span><span>Free · worldwide</span></div>'
      +   '<button class="btn btn--burg">Clock in · checkout</button><p class="cart__note">Made to order · numbered · built &amp; shipped in ~2 weeks</p></div>'
      + '</aside><div class="veil" id="veil" aria-hidden="true"><div class="veil__sheet">'
      +   '<span class="brand__lock veil__lock"><svg class="brand__xi" viewBox="0 0 100 84" aria-hidden="true"><rect x="0" y="0" width="100" height="13" fill="#fff"></rect><rect x="20" y="35" width="60" height="13" fill="#C8202F"></rect><rect x="0" y="71" width="100" height="13" fill="#fff"></rect></svg><img class="brand__word" src="assets/img/logo/nyxa_white_word.png" alt="Project Nyxa"></span>'
      + '</div></div>';
  }

  var h=document.getElementById('site-header'); if(h) h.innerHTML=header();
  var f=document.getElementById('site-footer'); if(f) f.innerHTML=footer();
  var cwrap=document.createElement('div'); cwrap.innerHTML=cart(); document.body.appendChild(cwrap);

  /* ---------- VERSION PANEL — per-section version dropdowns (DEMO; remove before Shopify port) ---------- */
  (function(){
    var SECTIONS=[
      {key:'ft', name:'Footer', cls:'ft-v', def:'14', sel:'.ft', opts:[['14','JUUN.J text layout · white bright-bridge (DEFAULT)'],['6','white top · bright bridge + marquee'],['13','★ original 3D footer · claim over figures + marquee'],['15','light minimal · tagline + clean links'],['11','Born in Midnight · solid NYXA wordmark'],['12','From the void · stroked NYXA + strip']]},
      {key:'fit', name:'Fitting room', cls:'fit-v', def:'5', sel:'#fitting-room', opts:[['5','light · cream + grain (LIVE)'],['1','dark · live model (original)'],['2','light · pure white'],['3','dark · mannequin 360'],['4','meshline scan-room (teaser)']]},
      {key:'cmp', name:'Campaign', cls:'cmp-v', def:'2', sel:'.campaign', opts:[['1','dark band (original)'],['2','light scattered'],['3','00:00 Edit · cylinder (V3) ↗']]},
      {key:'flw', name:'Flow', cls:'flw-v', def:'2', sel:'.flow', opts:[['1','dark (original)'],['2','light']]},
      {key:'tag', name:'Spec tag', cls:'tag-v', def:'1', sel:'.spectag-stage', opts:[['1','dark hang (current)'],['2','light tech-pack'],['3','pinned to a photo'],['4','kraft card']]}
    ];
    function getV(s){ var m=location.search.match(new RegExp('[?&]'+s.key+'=([0-9]+)'));
      if(m) return m[1];
      try{ return (window.localStorage&&localStorage.getItem('nyxaV_'+s.key))||s.def; }catch(e){ return s.def; } }
    /* apply the saved/default version class for every section on load */
    SECTIONS.forEach(function(s){ document.body.classList.add(s.cls+getV(s)); });
    if(/[?&]nosw=1/.test(location.search)) return;   /* clean screenshots */
    var panel=document.createElement('div'); panel.className='vsw';
    panel.innerHTML='<div class="vsw__t">Versions</div>'+SECTIONS.filter(function(s){return !s.sel||document.querySelector(s.sel);}).map(function(s){
      var cur=getV(s);
      return '<label class="vsw__row"><span>'+s.name+'</span><select data-sec="'+s.key+'">'+
        s.opts.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===cur?' selected':'')+'>v'+o[0]+' · '+o[1]+'</option>';}).join('')+
        '</select></label>';
    }).join('');
    document.body.appendChild(panel);
    panel.addEventListener('change',function(e){
      var sel=e.target.closest('select'); if(!sel) return;
      /* Campaign v3 = the cylinder "00:00 Edit" full page (built in another session) —
         open it rather than restyling the index block */
      if(sel.getAttribute('data-sec')==='cmp' && sel.value==='3'){ location.href='campaign.html'; return; }
      try{localStorage.setItem('nyxaV_'+sel.getAttribute('data-sec'),sel.value);}catch(_){}
      location.reload();
    });
  })();

  /* duotone filter (bone↔ink editorial monochrome for .ed images) */
  var duo=document.createElement('div');
  duo.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">'
    +'<filter id="nyxa-duo" color-interpolation-filters="sRGB">'
    +'<feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"/>'
    +'<feComponentTransfer><feFuncR type="table" tableValues="0.05 0.99"/><feFuncG type="table" tableValues="0.05 0.985"/><feFuncB type="table" tableValues="0.06 0.95"/></feComponentTransfer>'
    +'</filter></svg>';
  document.body.appendChild(duo);

  /* mark active nav */
  document.querySelectorAll('.nav a,.mmenu a').forEach(function(a){
    if(a.getAttribute('href')===location.pathname.split('/').pop()) a.style.color='var(--ink)';
  });

  /* ---------- header solid on scroll ---------- */
  var hdr=document.getElementById('hdr');
  function onScroll(){ if(hdr) hdr.classList.toggle('is-solid', window.scrollY>40); para(); }
  /* ---------- mobile menu ---------- */
  var mb=document.querySelector('[data-menu]');
  if(mb) mb.addEventListener('click',function(){document.body.classList.toggle('menu-open');});
  document.querySelectorAll('.mmenu a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');});});

  /* ---------- cart ---------- */
  var BAG=[];
  function money(n){return '$'+n.toLocaleString();}
  function renderCart(){
    var box=document.getElementById('cartItems'), tot=0;
    if(!box) return;
    if(!BAG.length){box.innerHTML='<p class="muted" style="font-family:var(--mono);font-size:11px;letter-spacing:.1em;padding:30px 0">Your bag is empty.</p>';}
    else box.innerHTML=BAG.map(function(i){tot+=i.price;return '<div class="citem"><div class="citem__thumb">'+(i.img?'<img src="'+i.img+'" alt="">':'')+'</div><div><div class="citem__name">'+i.name+'</div><div class="citem__meta">'+i.opt+'</div><div class="citem__price">'+money(i.price)+'</div></div></div>';}).join('');
    document.getElementById('cartTotal').textContent=money(tot);
    document.getElementById('cc').textContent=BAG.length;
  }
  function openCart(){document.body.classList.add('cart-open');}
  function closeCart(){document.body.classList.remove('cart-open');}
  document.addEventListener('click',function(e){
    var o=e.target.closest('[data-cart-open]'); if(o){openCart();}
    var c=e.target.closest('[data-cart-close]'); if(c){closeCart();}
    var a=e.target.closest('[data-add]');
    if(a){e.preventDefault();
      BAG.push({name:a.getAttribute('data-name')||'NYXA Item',opt:a.getAttribute('data-opt')||'Burgundy / M',price:parseInt(a.getAttribute('data-price')||'120',10),img:a.getAttribute('data-img')||''});
      renderCart();openCart();
    }
  });
  renderCart();

  /* ---------- reveals ---------- */
  if('IntersectionObserver' in window && !RM){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  } else { document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');}); }

  /* ---------- parallax ---------- */
  var pels=[].slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking=false;
  function para(){
    if(RM||!pels.length) return;
    if(ticking) return; ticking=true;
    requestAnimationFrame(function(){
      var vh=window.innerHeight;
      pels.forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.bottom<-200||r.top>vh+200) return;
        var sp=parseFloat(el.getAttribute('data-speed')||'-3');
        var prog=(vh-r.top)/(vh+r.height); /* 0..1 */
        var y=(prog-0.5)*sp*22;
        var img=el.matches('img')?el:el.querySelector('img');
        (img||el).style.transform='translate3d(0,'+y.toFixed(1)+'px,0)';
      });
      ticking=false;
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',para,{passive:true});
  onScroll();

  /* ---------- marquee seamless ---------- */
  document.querySelectorAll('.marquee__row').forEach(function(row){row.innerHTML+=row.innerHTML;});

  /* ---------- page transition curtain — full black sheet + NYXA logo, full drop ---------- */
  var veil=document.getElementById('veil');
  var EASE='cubic-bezier(.76,0,.24,1)';
  var sheet=veil?veil.querySelector('.veil__sheet'):null;
  var vlogo=veil?veil.querySelector('.veil__lock'):null;
  function setSheet(y,dur){
    if(!sheet) return;
    sheet.style.transition=dur?('transform '+dur+'s '+EASE):'none';
    sheet.style.transform='translateY('+y+')';
  }
  function setLogo(y,op,dur,delay){
    if(!vlogo) return;
    vlogo.style.transition=dur?('transform '+dur+'s '+EASE+' '+(delay||0)+'s,opacity '+(dur*0.66)+'s ease '+(delay||0)+'s'):'none';
    vlogo.style.transform='translateY('+y+')'; vlogo.style.opacity=op;
  }
  if(veil && !RM){
    /* ENTER: black curtain + logo drop fully downward to reveal the page.
       Bulletproof against hidden tabs — rAF is paused while a document is hidden,
       so we never leave the curtain stuck: reveal instantly if already hidden,
       and always lift via a fail-safe timer + on visibilitychange. */
    var entered=false;
    function liftCurtain(){
      if(entered) return; entered=true;
      setSheet('100%',0.72);
      setLogo('46%','0',0.72,0);
    }
    if(document.hidden){
      setSheet('100%',0); setLogo('46%','0',0);
    }else{
      setSheet('0',0); setLogo('0','1',0);
      requestAnimationFrame(function(){requestAnimationFrame(liftCurtain);});
    }
    setTimeout(liftCurtain,500);
    document.addEventListener('visibilitychange',function(){ if(!document.hidden) liftCurtain(); });
    /* EXIT on internal links: black curtain + logo drop in from the top to cover, then navigate */
    document.addEventListener('click',function(e){
      var a=e.target.closest('a'); if(!a) return;
      var href=a.getAttribute('href'); if(!href) return;
      if(a.target==='_blank'||href.charAt(0)==='#'||/^https?:/.test(href)||href.indexOf('mailto')===0||a.hasAttribute('data-add')) return;
      if(!/\.html$/.test(href)) return;
      e.preventDefault();
      setSheet('-100%',0); setLogo('-46%','0',0);
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        setSheet('0',0.56);
        setLogo('0','1',0.56,0.06);
      });});
      setTimeout(function(){location.href=href;},720);
    });
  } else if(veil){ veil.style.display='none'; }

  /* ---------- PDP thumbnail switch ---------- */
  document.querySelectorAll('.pdp__thumbs .t').forEach(function(t){
    t.addEventListener('click',function(){
      var main=document.querySelector('.pdp__main img'); var src=t.getAttribute('data-src');
      document.querySelectorAll('.pdp__thumbs .t').forEach(function(x){x.classList.remove('is-on');});
      t.classList.add('is-on');
      if(main&&src){main.style.opacity=0;setTimeout(function(){main.src=src;main.style.opacity=1;},180);}
    });
  });
  /* size / swatch toggles */
  document.querySelectorAll('.sizes').forEach(function(g){g.addEventListener('click',function(e){var s=e.target.closest('.size');if(!s)return;g.querySelectorAll('.size').forEach(function(x){x.classList.remove('is-on');});s.classList.add('is-on');});});
  document.querySelectorAll('.swrow').forEach(function(g){g.addEventListener('click',function(e){var s=e.target.closest('.sw');if(!s)return;g.querySelectorAll('.sw').forEach(function(x){x.classList.remove('is-on');});s.classList.add('is-on');});});

  /* ---------- collection slider ---------- */
  (function(){
    var sl=document.getElementById('collSlider'); if(!sl) return;
    var looks=(sl.getAttribute('data-looks')||'').split(',').filter(Boolean);
    var N=looks.length; if(!N) return;
    var i=0, busy=false;
    var main=sl.querySelector('[data-slide-main]');
    var gl2=sl.querySelector('.g-l2'),gl1=sl.querySelector('.g-l1'),gr1=sl.querySelector('.g-r1'),gr2=sl.querySelector('.g-r2');
    var idxEl=sl.querySelector('[data-slide-index]'),totEl=sl.querySelector('[data-slide-total]'),lookEl=sl.querySelector('[data-slide-look]');
    function src(k){return 'assets/img/figures/'+looks[((k%N)+N)%N]+'.png';}
    function p2(n){return (n<10?'0':'')+n;}
    function setg(el,k){if(el)el.src=src(k);}
    function paint(swap){
      setg(gl2,i-2);setg(gl1,i-1);setg(gr1,i+1);setg(gr2,i+2);
      if(idxEl)idxEl.textContent=p2(i+1);
      if(lookEl)lookEl.textContent='/ '+p2(i+1);
      if(swap&&main){main.style.opacity=0;setTimeout(function(){main.src=src(i);main.style.opacity=1;busy=false;},190);}
      else if(main){main.src=src(i);}
    }
    if(totEl)totEl.textContent=p2(N);
    function go(d){if(busy)return;busy=true;i=((i+d)%N+N)%N;paint(true);}
    sl.addEventListener('click',function(e){
      if(e.target.closest('[data-slide-next]'))go(1);
      else if(e.target.closest('[data-slide-prev]'))go(-1);
    });
    paint(false);
  })();

  /* ---------- 00:00 drop countdown ---------- */
  (function(){
    var cd=document.getElementById('dropCountdown'); if(!cd) return;
    var hE=cd.querySelector('[data-cd-h]'),mE=cd.querySelector('[data-cd-m]'),sE=cd.querySelector('[data-cd-s]');
    function p(n){return (n<10?'0':'')+n;}
    function flash(el,v){if(!el||el.textContent===v)return;el.textContent=v;if(!RM){el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick');}}
    function tick(){
      var now=new Date();
      var next=new Date(now); next.setHours(24,0,0,0);
      var d=Math.max(0,next-now);
      flash(hE,p(Math.floor(d/3600000)));
      flash(mE,p(Math.floor(d%3600000/60000)));
      flash(sE,p(Math.floor(d%60000/1000)));
    }
    tick(); setInterval(tick,1000);
  })();

  /* ---------- flowy WebGL showpiece — liquid distortion, scroll/pointer reactive ---------- */
  (function(){
    var canvas=document.getElementById('flowCanvas');
    if(!canvas) return;
    var sect=canvas.closest('.flow');
    function fallback(){ if(sect) sect.classList.add('flow--static'); }
    if(RM){ fallback(); return; }
    if(/[?&]nogl=1/.test(location.search)){ fallback(); return; }  /* fast/stable headless screenshots */
    var gl=null;
    try{ gl=canvas.getContext('webgl',{antialias:true,alpha:false})||canvas.getContext('experimental-webgl'); }catch(e){}
    if(!gl){ fallback(); return; }

    var VERT='attribute vec2 p;varying vec2 uv;void main(){uv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
    var FRAG=[
      'precision highp float;varying vec2 uv;',
      'uniform sampler2D tex;uniform float time;uniform float vel;uniform vec2 mouse;uniform vec2 res;uniform vec2 img;',
      'void main(){',
      ' float ca=res.x/res.y, ia=img.x/img.y; vec2 st=uv;',
      ' if(ca>ia){ st.y=(st.y-0.5)*(ia/ca)+0.5; } else { st.x=(st.x-0.5)*(ca/ia)+0.5; }',
      ' float amp=0.010+abs(vel)*0.05; vec2 d=st;',
      ' d.x+=amp*sin(st.y*8.0+time*0.7); d.y+=amp*cos(st.x*6.0+time*0.5);',
      ' d+=amp*0.45*vec2(sin(st.y*22.0-time*1.3), cos(st.x*18.0+time*1.1));',
      ' float md=distance(uv,mouse); d+=(mouse-uv)*0.05*exp(-md*7.0)*sin(time*3.0-md*22.0);',
      ' float sp=abs(vel)*0.7; vec3 col;',
      ' col.r=texture2D(tex,d+vec2(0.006*sp,0.0)).r; col.g=texture2D(tex,d).g; col.b=texture2D(tex,d-vec2(0.006*sp,0.0)).b;',
      ' float g=dot(col,vec3(0.299,0.587,0.114)); col=mix(vec3(g),col,0.66);',
      ' col=mix(col, vec3(0.62,0.30,0.40)*(g*1.4+0.34), 0.12);',
      ' float vig=smoothstep(1.30,0.45,length(uv-0.5)); col*=0.80+0.20*vig;',
      ' gl_FragColor=vec4(col,1.0); }'
    ].join('\n');
    function compile(t,s){ var sh=gl.createShader(t); gl.shaderSource(sh,s); gl.compileShader(sh);
      return gl.getShaderParameter(sh,gl.COMPILE_STATUS)?sh:null; }
    var vs=compile(gl.VERTEX_SHADER,VERT), fs=compile(gl.FRAGMENT_SHADER,FRAG);
    if(!vs||!fs){ fallback(); return; }
    var prog=gl.createProgram(); gl.attachShader(prog,vs); gl.attachShader(prog,fs); gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){ fallback(); return; }
    gl.useProgram(prog);
    var buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var ap=gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
    var U={time:gl.getUniformLocation(prog,'time'),vel:gl.getUniformLocation(prog,'vel'),mouse:gl.getUniformLocation(prog,'mouse'),res:gl.getUniformLocation(prog,'res'),img:gl.getUniformLocation(prog,'img'),tex:gl.getUniformLocation(prog,'tex')};
    var tex=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([18,18,20,255]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    var iw=1,ih=1,ready=false;
    var mx=0.5,my=0.55,tmx=0.5,tmy=0.55,vel=0,tvel=0;
    function resize(){ var r=canvas.getBoundingClientRect(); var dpr=Math.min(window.devicePixelRatio||1,2);
      var w=Math.max(1,Math.round((r.width||canvas.clientWidth)*dpr)), h=Math.max(1,Math.round((r.height||canvas.clientHeight)*dpr));
      if(canvas.width!==w||canvas.height!==h){ canvas.width=w; canvas.height=h; } gl.viewport(0,0,canvas.width,canvas.height); }
    function draw(time){ gl.uniform1f(U.time,time); gl.uniform1f(U.vel,vel); gl.uniform2f(U.mouse,mx,my);
      gl.uniform2f(U.res,canvas.width,canvas.height); gl.uniform2f(U.img,iw,ih); gl.uniform1i(U.tex,0);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4); }
    resize(); window.addEventListener('resize',resize);
    var im=new Image();
    im.onload=function(){ iw=im.naturalWidth||1; ih=im.naturalHeight||1; gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      try{ gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im); }catch(e){ fallback(); return; }
      ready=true; draw(0); window.__flowReady=true; };
    im.onerror=function(){ fallback(); };
    im.src=canvas.getAttribute('data-img')||'assets/img/studio/studio2.jpg';
    canvas.addEventListener('pointermove',function(e){ var r=canvas.getBoundingClientRect();
      tmx=(e.clientX-r.left)/Math.max(1,r.width); tmy=1.0-(e.clientY-r.top)/Math.max(1,r.height); });
    var lastY=(window.pageYOffset||document.documentElement.scrollTop||0);
    function onScroll(){ var y=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0;
      tvel=Math.max(-1,Math.min(1,(y-lastY)*0.02)); lastY=y; }
    window.addEventListener('scroll',onScroll,{passive:true});
    document.addEventListener('scroll',onScroll,{passive:true,capture:true});
    var t0=null,frames=0;
    function loop(ts){ if(t0===null)t0=ts; var time=(ts-t0)*0.00135;   /* +35% speed — flow was sluggish */
      mx+=(tmx-mx)*0.07; my+=(tmy-my)*0.07; vel+=(tvel-vel)*0.10; tvel*=0.90;
      draw(time); frames++; requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
    window.__flowDbg=function(){ draw(2.0); var c=new Uint8Array(4),q=new Uint8Array(4);
      gl.readPixels(canvas.width>>1,canvas.height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,c);
      gl.readPixels(canvas.width>>2,(canvas.height*3)>>2,1,1,gl.RGBA,gl.UNSIGNED_BYTE,q);
      return {ready:ready,frames:frames,cw:canvas.width,ch:canvas.height,err:gl.getError(),center:[c[0],c[1],c[2]],lower:[q[0],q[1],q[2]]}; };
  })();

  /* ---------- fitting-room turntable — VERSIONED (v3 = mannequin frame-scrubber; v1/v2 = live-model scaleX) ---------- */
  (function(){
    var room=document.getElementById('turntable');
    if(!room) return;
    var sect=room.closest('.fit');
    var A=room.querySelector('.fit__view--front'), B=room.querySelector('.fit__view--back');
    if(!A||!B) return;
    var fitV=(document.body.className.match(/fit-v(\d)/)||[])[1]||'1';
    if(fitV==='4') return;   /* v4 = meshline scan-room (separate module below) */
    if(fitV==='3'){
      /* === real dark-mannequin angles, crossfade scrubber === */
      var DIR='assets/img/studio/', FRAMES=[DIR+'mann4.png',DIR+'mann5.png',DIR+'mann2.png',DIR+'mann1.png'], N=FRAMES.length;
      FRAMES.forEach(function(s){var im=new Image(); im.src=s;});
      A.src=FRAMES[0]; B.src=FRAMES[1]; A.style.opacity='1'; B.style.opacity='0';
      if(RM){ if(sect) sect.classList.add('fit--static'); return; }
      var angle=14, vel=0.5, dragging=false, lastX=0, ci=0, cj=1;
      function render(){ var step=360/N, f=(((angle%360)+360)%360)/step, i=Math.floor(f)%N, j=(i+1)%N, t=f-Math.floor(f);
        if(i!==ci){A.src=FRAMES[i];ci=i;} if(j!==cj){B.src=FRAMES[j];cj=j;}
        A.style.opacity=(1-t).toFixed(3); B.style.opacity=t.toFixed(3); }
      room.addEventListener('pointerdown',function(e){dragging=true;lastX=e.clientX;vel=0;try{room.setPointerCapture(e.pointerId);}catch(_){}});
      window.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-lastX;lastX=e.clientX;angle+=dx*0.45;vel=dx*0.45;});
      window.addEventListener('pointerup',function(){dragging=false;});
      (function loop(){ if(!dragging){angle+=vel;vel*=0.93;} render(); requestAnimationFrame(loop); })();
      window.__ttDbg=function(){return {mode:'scrub',angle:Math.round(((angle%360)+360)%360),a:A.src.split('/').pop(),b:B.src.split('/').pop()};};
    } else {
      /* === live-model cut-out, scaleX spin (v1 original dark / v2 light) === */
      var IMG='assets/img/figures/cut_stand1.png', isDark=(fitV!=='2'&&fitV!=='5');
      A.src=IMG; B.src=IMG;
      if(RM){ if(sect) sect.classList.add('fit--static'); A.style.transform='translateX(-50%)'; A.style.opacity='1'; B.style.opacity='0'; return; }
      var angle=22, vel=0.25, dragging=false, lastX=0;
      function cl(x){return x<0?0:(x>1?1:x);}
      function render(){
        var c=Math.cos(angle*Math.PI/180), mag=Math.max(0.30,Math.abs(c));
        var fo=cl((c+0.16)/0.32), bo=cl((-c+0.16)/0.32), bl=(1-Math.abs(c))*3.4;
        A.style.opacity=fo; B.style.opacity=bo;
        A.style.transform='translateX(-50%) scaleX('+mag.toFixed(3)+')';
        B.style.transform='translateX(-50%) scaleX('+(-mag).toFixed(3)+')';
        if(isDark){ A.style.filter='grayscale(.1) contrast(1.05) drop-shadow(0 0 34px rgba(156,46,73,.3)) blur('+bl.toFixed(2)+'px)';
          B.style.filter='grayscale(.55) brightness(.42) contrast(1.12) blur('+bl.toFixed(2)+'px)'; }
        else { A.style.filter='grayscale(.08) contrast(1.04) drop-shadow(0 18px 24px rgba(16,16,18,.22)) blur('+bl.toFixed(2)+'px)';
          B.style.filter='grayscale(.5) brightness(1.1) contrast(.95) blur('+bl.toFixed(2)+'px)'; }
      }
      room.addEventListener('pointerdown',function(e){dragging=true;lastX=e.clientX;vel=0;try{room.setPointerCapture(e.pointerId);}catch(_){}});
      window.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-lastX;lastX=e.clientX;angle+=dx*0.6;vel=dx*0.6;});
      window.addEventListener('pointerup',function(){dragging=false;});
      (function loop(){ if(!dragging){angle+=vel;vel+=(0.25-vel)*0.03;} angle=((angle%360)+360)%360; render(); requestAnimationFrame(loop); })();
      window.__ttDbg=function(){return {mode:'scaleX',angle:Math.round(angle),fo:+A.style.opacity,bo:+B.style.opacity};};
    }
  })();

  /* ---------- fitting-room v4 — meshline scan-room (Canvas-2D oxblood ribbons, cursor-reactive) ---------- */
  (function(){
    var canvas=document.getElementById('meshCanvas'); if(!canvas) return;
    if((document.body.className.match(/fit-v(\d)/)||[])[1]!=='4') return;
    var sect=canvas.closest('.fit');
    var ctx=canvas.getContext('2d'); if(!ctx){ if(sect) sect.classList.add('fit--static'); return; }
    if(RM){ if(sect) sect.classList.add('fit--static'); return; }
    var COLORS=['#9C2E49','#C8202F','#7A2238','#B8324C','#ECEAE2'];
    var PTS=46, N=6, ribbons=[], W=1,H=1, dpr=Math.min(window.devicePixelRatio||1,2), mx=0,my=0, targeting=false, t=0, frames=0;
    function size(){ var r=canvas.getBoundingClientRect(); W=Math.max(1,r.width); H=Math.max(1,r.height);
      canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); mx=W*0.5; my=H*0.45; }
    function init(){ N=(W<700?6:9); ribbons=[]; for(var k=0;k<N;k++){ var pts=[]; for(var i=0;i<PTS;i++) pts.push({x:W*0.5,y:H*0.5});
      ribbons.push({pts:pts, off:k/N*6.283, col:COLORS[k%COLORS.length], w:5+(k%3)*3.5}); } }
    size(); init();
    window.addEventListener('resize',function(){ size(); init(); });
    canvas.addEventListener('pointermove',function(e){ var r=canvas.getBoundingClientRect(); mx=e.clientX-r.left; my=e.clientY-r.top; targeting=true; });
    canvas.addEventListener('pointerleave',function(){ targeting=false; });
    function draw(){
      t+=0.016; frames++;
      ctx.globalCompositeOperation='destination-out'; ctx.fillStyle='rgba(0,0,0,0.07)'; ctx.fillRect(0,0,W,H);
      ctx.globalCompositeOperation='lighter';
      for(var k=0;k<N;k++){ var rb=ribbons[k], ax, ay;
        if(targeting){ ax=mx; ay=my; } else { ax=W*(0.5+0.30*Math.sin(t*0.7+rb.off)); ay=H*(0.46+0.32*Math.sin(t*0.9+rb.off*1.3)); }
        ax+=Math.cos(t*1.3+rb.off)*42; ay+=Math.sin(t*1.1+rb.off)*42;
        var head=rb.pts[0]; head.x+=(ax-head.x)*0.12; head.y+=(ay-head.y)*0.12;
        for(var i=1;i<PTS;i++){ var p=rb.pts[i], pr=rb.pts[i-1]; p.x+=(pr.x-p.x)*0.5; p.y+=(pr.y-p.y)*0.5; }
        ctx.beginPath();
        for(var i=0;i<PTS;i++){ var p=rb.pts[i], nx=rb.pts[Math.min(i+1,PTS-1)], dx=nx.x-p.x, dy=nx.y-p.y, l=Math.hypot(dx,dy)||1, ox=-dy/l, oy=dx/l, w=rb.w*Math.pow(1-i/PTS,0.7);
          if(i===0) ctx.moveTo(p.x+ox*w,p.y+oy*w); else ctx.lineTo(p.x+ox*w,p.y+oy*w); }
        for(var i=PTS-1;i>=0;i--){ var p=rb.pts[i], nx=rb.pts[Math.min(i+1,PTS-1)], dx=nx.x-p.x, dy=nx.y-p.y, l=Math.hypot(dx,dy)||1, ox=-dy/l, oy=dx/l, w=rb.w*Math.pow(1-i/PTS,0.7);
          ctx.lineTo(p.x-ox*w,p.y-oy*w); }
        ctx.closePath(); ctx.globalAlpha=0.5; ctx.fillStyle=rb.col; ctx.fill();
      }
      ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
    }
    function loop(){ if(!document.hidden) draw(); requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
    window.__meshDbg=function(){ return {N:N, w:Math.round(W), h:Math.round(H), frames:frames}; };
  })();
})();
