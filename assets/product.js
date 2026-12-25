(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el);});
  function fmtB(b){if(b>=1e9)return (b/1e9).toFixed(2)+' GB';if(b>=1e6)return (b/1e6).toFixed(2)+' MB';if(b>=1e3)return (b/1e3).toFixed(1)+' KB';return Math.round(b)+' B';}
  function fmt$(x){return '$'+(x>=1000?Math.round(x).toLocaleString():x.toFixed(2));}
  var est=document.getElementById('est');
  if(est){
    var inputs=[].slice.call(est.querySelectorAll('input[data-key]')),defaults={};
    function valEl(k){return est.querySelector('[data-val="'+k+'"]');}
    function outEl(k){return est.querySelector('[data-out="'+k+'"]');}
    function barEl(k){return est.querySelector('[data-bar="'+k+'"]');}
    function disp(i){var k=i.dataset.key,v=+i.value,f=i.dataset.fmt,el=valEl(k);if(!el)return;
      if(f==='bytes')el.textContent=fmtB(v);
      else if(f==='pct')el.textContent=(v<1?v.toFixed(2):v.toFixed(0))+'%';
      else if(f==='cost')el.textContent='$'+v+'/GB';
      else el.textContent=v.toLocaleString();}
    function calc(){var g={};inputs.forEach(function(i){g[i.dataset.key]=+i.value;disp(i);});
      var full=g.units*g.rate*g.payload*30;
      var delta=g.units*g.rate*(g.payload*(g.change/100)+24)*30;
      var pct=Math.max(0,Math.min(99.999,(1-delta/full)*100));
      var cost=(full-delta)/1e9*g.cost;
      outEl('full').textContent=fmtB(full);outEl('delta').textContent=fmtB(delta);
      outEl('pct').textContent=pct.toFixed(pct>99?3:1)+'%';outEl('cost').textContent=fmt$(cost);
      barEl('full').style.width='100%';barEl('delta').style.width=Math.max(.5,(delta/full)*100)+'%';}
    inputs.forEach(function(i){defaults[i.dataset.key]=i.value;i.addEventListener('input',calc);});
    var r=document.getElementById('estReset');
    if(r)r.addEventListener('click',function(){inputs.forEach(function(i){i.value=defaults[i.dataset.key];});calc();});
    calc();
  }
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.textContent;
      if(navigator.clipboard){navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='Copied ✓';setTimeout(function(){b.textContent=t;},1400);});}
    });
  });
})();
