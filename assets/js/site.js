/* Peak & Plate shared header script: sticky-header height + mobile menu. Load with defer. */
(function(){
  var root=document.documentElement;
  function measureHeader(){var h=document.getElementById('hdr');if(h){root.style.setProperty('--hdr',h.getBoundingClientRect().height+'px');}}
  window.addEventListener('load',measureHeader);window.addEventListener('resize',measureHeader);measureHeader();
  var burger=document.getElementById('burger'),mobnav=document.getElementById('mobnav');
  if(!burger||!mobnav)return;
  function setOpen(open){
    mobnav.classList.toggle('open',open);
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
    document.body.style.overflow=open?'hidden':'';
    measureHeader();
  }
  burger.addEventListener('click',function(){setOpen(!mobnav.classList.contains('open'));});
  mobnav.addEventListener('click',function(e){if(e.target.tagName==='A')setOpen(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mobnav.classList.contains('open')){setOpen(false);burger.focus();}});
  window.addEventListener('resize',function(){if(window.innerWidth>900&&mobnav.classList.contains('open'))setOpen(false);});
})();
