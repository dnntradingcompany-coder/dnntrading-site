(function(){
  // Menu mobile
  var btn=document.querySelector('.menu-toggle'), nav=document.getElementById('menu');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.setAttribute('aria-label',o?'Đóng menu':'Mở menu');});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
  }
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();

  // Lọc tab (trang chủ)
  var tabFilter='all';
  var tabs=document.querySelectorAll('.tab');
  // Tìm kiếm
  var inputs=document.querySelectorAll('input[data-target]');
  function norm(s){return (s||'').toLowerCase().replace(/[\s\-\/_.]+/g,'');}
  function apply(input){
    var items=document.querySelectorAll(input.getAttribute('data-target'));
    var q=norm(input.value), shown=0;
    items.forEach(function(el){
      var hay=norm(el.getAttribute('data-search')||el.textContent);
      var okQ=!q||hay.indexOf(q)>-1;
      var g=el.getAttribute('data-group');
      var okT=!g||tabFilter==='all'||g===tabFilter;
      el.hidden=!(okQ&&okT);
      if(!el.hidden){shown++; if(q&&el.tagName==='ARTICLE'){var d=el.querySelector('details'); if(d) d.open=true;}}
    });
    var box=input.closest('section'); var nr=box&&box.querySelector('.no-result'); if(nr) nr.classList.toggle('show',shown===0);
    var hint=input.parentNode.querySelector('.hint');
    if(hint) hint.textContent=q?('Tìm thấy '+shown+' kết quả cho “'+input.value+'”'):'';
  }
  inputs.forEach(function(inp){inp.addEventListener('input',function(){apply(inp);});});
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      tabFilter=tab.getAttribute('data-filter');
      tabs.forEach(function(t){t.setAttribute('aria-pressed',t===tab?'true':'false');});
      inputs.forEach(apply);
    });
  });
  // Mở danh sách model khi vào bằng #anchor
  if(location.hash){var t=document.querySelector(location.hash); if(t){var d=t.querySelector('details'); if(d) d.open=true;}}
})();
