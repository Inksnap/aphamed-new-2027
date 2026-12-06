// Aphamed Prints LTD — plain JS, no framework.
function toggleMenu(){var n=document.getElementById('mainNav');if(n)n.classList.toggle('open');}
document.addEventListener('DOMContentLoaded',function(){
  var y=document.querySelector('.footer-year');if(y)y.textContent=new Date().getFullYear();
  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(function(b){
    b.addEventListener('click',function(){b.parentElement.classList.toggle('open');});
  });
  // Testimonials rotate
  var t=document.querySelectorAll('.testimonial');var ti=0;
  if(t.length>1){setInterval(function(){t.forEach(function(x,i){x.style.display=(i===ti?'block':'none');});ti=(ti+1)%t.length;},6000);}
  // Product search + filter (products / pricing pages)
  var s=document.getElementById('productSearch');
  function applyFilter(){
    var q=s?s.value.toLowerCase():'';
    var cat=document.querySelector('.filter-btn.active')?document.querySelector('.filter-btn.active').dataset.cat:'All';
    document.querySelectorAll('.product-card').forEach(function(c){
      var okName=!q||c.dataset.name.indexOf(q)>-1;
      var okCat=(cat==='All'||c.dataset.category===cat);
      c.style.display=(okName&&okCat)?'':'none';
    });
    var rows=document.querySelectorAll('.price-row');
    rows.forEach(function(r){
      var ok=!q||r.dataset.name.indexOf(q)>-1;
      r.style.display=ok?'':'none';
    });
  }
  if(s)s.addEventListener('input',applyFilter);
  var sb=document.getElementById('searchBtn');if(sb)sb.addEventListener('click',applyFilter);
  var cf2=document.getElementById('clearFilters');if(cf2)cf2.addEventListener('click',function(){if(s)s.value='';document.querySelectorAll('.filter-btn').forEach(function(x){x.classList.remove('active');});var a=document.querySelector('.filter-btn[data-cat="All"]');if(a)a.classList.add('active');applyFilter();});
  var ss=document.getElementById('sortSel');if(ss)ss.addEventListener('change',function(){var g=document.getElementById('productGrid');if(!g)return;var cards=Array.prototype.slice.call(g.querySelectorAll('.product-card'));cards.sort(function(a,b){if(ss.value==='price-asc')return (+a.dataset.price)-(+b.dataset.price);if(ss.value==='price-desc')return (+b.dataset.price)-(+a.dataset.price);if(ss.value==='name')return a.dataset.name.localeCompare(b.dataset.name);return 0;});cards.forEach(function(c){g.appendChild(c);});});
  var qp=new URLSearchParams(window.location.search);var q=qp.get('q');if(q&&s){s.value=q;applyFilter();}var cat=qp.get('cat');if(cat){var b=document.querySelector('.filter-btn[data-cat="'+cat+'"]');if(b)b.click();}
  document.querySelectorAll('.filter-btn').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.filter-btn').forEach(function(x){x.classList.remove('active');});
      b.classList.add('active');applyFilter();
    });
  });
  // 3D carousel
  var car=document.getElementById('heroCarousel');
  if(car){
    var slides=Array.prototype.slice.call(car.querySelectorAll('.slide3d'));
    var dots=Array.prototype.slice.call(document.querySelectorAll('#heroDots .dot'));
    var cur=0,timer=null;
    function show(i){
      cur=(i+slides.length)%slides.length;
      slides.forEach(function(s,j){
        var pos=j===cur?'front':(j===(cur+1)%slides.length?'right':'left');
        s.setAttribute('data-pos',pos);
      });
      dots.forEach(function(d,j){d.classList.toggle('active',j===cur);});
    }
    function auto(){clearInterval(timer);timer=setInterval(function(){show(cur+1);},4000);}
    slides.forEach(function(s,i){s.addEventListener('click',function(){show(i);auto();});});
    var prev=document.getElementById('carPrev'),next=document.getElementById('carNext');
    if(prev)prev.addEventListener('click',function(){show(cur-1);auto();});
    if(next)next.addEventListener('click',function(){show(cur+1);auto();});
    dots.forEach(function(d,i){d.addEventListener('click',function(){show(i);auto();});});
    var sx=0;
    car.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
    car.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){show(cur+(dx<0?1:-1));auto();}},{passive:true});
    car.addEventListener('mousedown',function(e){sx=e.clientX;});
    car.addEventListener('mouseup',function(e){var dx=e.clientX-sx;if(Math.abs(dx)>40){show(cur+(dx<0?1:-1));auto();}});
    show(0);auto();
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){clearInterval(timer);}
  }
  // Gallery thumbs
  document.querySelectorAll('.gallery-thumbs img').forEach(function(th){
    th.addEventListener('click',function(){
      var main=document.getElementById('galleryMain');
      if(main){main.src=th.dataset.full;main.alt=th.alt;}
      document.querySelectorAll('.gallery-thumbs img').forEach(function(x){x.classList.remove('active');});
      th.classList.add('active');
    });
  });
  // Product configurator
  var qty=document.getElementById('qty');
  function updateTotal(){
    var price=parseFloat(document.getElementById('unitPrice')?document.getElementById('unitPrice').value:0);
    var q=qty?parseInt(qty.value,10)||1:1;
    var turn=document.getElementById('turnaround');
    var mult=(turn&&turn.value==='express')?1.25:1;
    var total=Math.round(price*q*mult);
    var el=document.getElementById('totalPrice');
    if(el)el.textContent='₦'+total.toLocaleString('en-NG');
    var wa=document.getElementById('waOrder');
    if(wa){
      var name=document.getElementById('prodName').textContent;
      var size=document.getElementById('prodSize');var fin=document.getElementById('prodFinish');
      var msg='Hello Aphamed Prints, I want to order '+name+' — Qty: '+q+', Size: '+(size?size.value:'Standard')+', Finish: '+(fin?fin.value:'Standard')+', Turnaround: '+(turn?turn.value:'Standard')+', Total: ₦'+total.toLocaleString('en-NG')+'.';
      wa.href='https://wa.me/2349091643613?text='+encodeURIComponent(msg);
    }
    var ready=document.getElementById('readyDate');
    if(ready){
      var d=new Date();d.setDate(d.getDate()+((turn&&turn.value==='express')?1:3));
      ready.textContent=d.toDateString();
    }
  }
  if(qty){['qty','prodSize','prodFinish','turnaround'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('change',updateTotal);if(el)el.addEventListener('input',updateTotal);});updateTotal();}
  // Quote estimator on pricing page
  var est=document.getElementById('estProduct');
  function updateEst(){
    if(!est)return;
    var opt=est.options[est.selectedIndex];
    var price=parseFloat(opt.dataset.price||'0');
    var q=parseInt(document.getElementById('estQty').value,10)||1;
    document.getElementById('estTotal').textContent='₦'+(price*q).toLocaleString('en-NG');
  }
  if(est){est.addEventListener('change',updateEst);document.getElementById('estQty').addEventListener('input',updateEst);updateEst();}
  var btt=document.getElementById('backToTop');var sp=document.getElementById('scrollProgress');
  window.addEventListener('scroll',function(){var y=window.scrollY||0;if(btt)btt.classList.toggle('is-visible',y>500);if(sp){var d=document.documentElement.scrollHeight-window.innerHeight;sp.style.width=(d>0?(y/d)*100:0)+'%';}},{passive:true});
  if(btt)btt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  document.querySelectorAll('.newsletter form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.innerHTML='<p style="color:#fff;font-weight:600">Thanks — you are on the list.</p>';});});
  // Contact form -> WhatsApp
  var cf=document.getElementById('quoteForm');
  if(cf){cf.addEventListener('submit',function(e){
    e.preventDefault();
    var msg='Hello Aphamed Prints, my name is '+document.getElementById('qName').value+', phone '+document.getElementById('qPhone').value+'. Product: '+document.getElementById('qProduct').value+'. Message: '+document.getElementById('qMsg').value;
    window.open('https://wa.me/2349091643613?text='+encodeURIComponent(msg),'_blank');
  });}
});

// ---- v18: product page tabs, lightbox, sticky order bar, image clicks ----
document.addEventListener('DOMContentLoaded',function(){
  // Tabs
  document.querySelectorAll('.tab-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var wrap=b.closest('.detail-tabs');if(!wrap)return;
      wrap.querySelectorAll('.tab-btn').forEach(function(x){x.classList.remove('active');x.setAttribute('aria-selected','false');});
      b.classList.add('active');b.setAttribute('aria-selected','true');
      wrap.querySelectorAll('.tab-panel').forEach(function(p){p.classList.remove('active');});
      var panel=document.getElementById(b.dataset.tab);if(panel)panel.classList.add('active');
    });
  });
  // Lightbox (gallery + any .zoomable image)
  var lb=document.getElementById('lightbox');
  function ensureLb(){
    if(lb)return lb;
    lb=document.createElement('div');lb.className='lightbox';lb.id='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');lb.hidden=true;
    lb.innerHTML='<button type="button" class="lb-close" aria-label="Close">×</button><button type="button" class="lb-prev" aria-label="Previous image">‹</button><img id="lbImg" src="" alt=""><button type="button" class="lb-next" aria-label="Next image">›</button><p class="lb-cap" id="lbCap"></p>';
    document.body.appendChild(lb);bindLb();return lb;
  }
  var lbImgs=[],lbIdx=0;
  function lbShow(i){
    if(!lbImgs.length)return;
    lbIdx=(i+lbImgs.length)%lbImgs.length;
    var im=document.getElementById('lbImg'),cap=document.getElementById('lbCap');
    if(im){im.src=lbImgs[lbIdx].src;im.alt=lbImgs[lbIdx].alt||'';}
    if(cap)cap.textContent=lbImgs[lbIdx].alt||'';
    lb.hidden=false;document.body.style.overflow='hidden';
  }
  function lbClose(){if(lb){lb.hidden=true;document.body.style.overflow='';}}
  function bindLb(){
    if(!lb)return;
    lb.querySelector('.lb-close').addEventListener('click',lbClose);
    lb.querySelector('.lb-prev').addEventListener('click',function(){lbShow(lbIdx-1);});
    lb.querySelector('.lb-next').addEventListener('click',function(){lbShow(lbIdx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)lbClose();});
  }
  if(lb)bindLb();
  document.addEventListener('keydown',function(e){
    if(!lb||lb.hidden)return;
    if(e.key==='Escape')lbClose();
    if(e.key==='ArrowLeft')lbShow(lbIdx-1);
    if(e.key==='ArrowRight')lbShow(lbIdx+1);
  });
  // Gallery main image -> lightbox; thumbs swap main image
  var main=document.getElementById('galleryMain');
  if(main){
    lbImgs=Array.prototype.slice.call(document.querySelectorAll('.gallery-thumb')).map(function(t){
      var im=t.querySelector('img');return {src:t.dataset.full||(im?im.src:''),alt:im?im.alt:''};
    });
    if(!lbImgs.length)lbImgs=[{src:main.src,alt:main.alt}];
    document.querySelectorAll('.gallery-zoom-btn').forEach(function(b){
      b.addEventListener('click',function(){
        ensureLb();
        var i=0;lbImgs.forEach(function(x,j){if(x.src===main.src)i=j;});
        lbShow(i);
      });
    });
    document.querySelectorAll('.gallery-thumb').forEach(function(t){
      t.addEventListener('click',function(){
        var im=t.querySelector('img');
        if(main&&im){main.src=t.dataset.full||im.src;main.alt=im.alt;}
        document.querySelectorAll('.gallery-thumb').forEach(function(x){x.classList.remove('active');});
        t.classList.add('active');
      });
    });
  }
  // Any .zoomable image (testimonials etc.) -> full-size lightbox view
  document.querySelectorAll('.zoomable').forEach(function(im){
    im.style.cursor='zoom-in';
    im.addEventListener('click',function(){
      ensureLb();lbImgs=[{src:im.dataset.full||im.src,alt:im.alt||''}];lbShow(0);
    });
  });
  // Hero carousel: clicking the front slide goes to Products; side slides come forward (existing handler)
  var car=document.getElementById('heroCarousel');
  if(car){
    var frontClicked=false;
    car.addEventListener('click',function(e){
      var s=e.target.closest?e.target.closest('.slide3d'):null;
      frontClicked=!!(s&&s.getAttribute('data-pos')==='front');
    },true);
    car.addEventListener('click',function(){
      if(frontClicked){window.location.href='products.html';}
    });
  }
  // Sticky mobile order bar: keep its total + WhatsApp link in sync
  var sticky=document.getElementById('stickyBar');
  function syncSticky(){
    if(!sticky)return;
    var tot=document.getElementById('totalPrice');
    var st=document.getElementById('stickyTotal');
    if(st&&tot)st.textContent='Total: '+tot.textContent;
    var wa=document.getElementById('waOrder'),so=document.getElementById('stickyOrder');
    if(wa&&so)so.href=wa.href;
  }
  ['qty','prodSize','prodFinish','turnaround'].forEach(function(id){
    var el=document.getElementById(id);
    if(el){el.addEventListener('change',function(){setTimeout(syncSticky,0);});el.addEventListener('input',function(){setTimeout(syncSticky,0);});}
  });
  syncSticky();
});
