const toggle=document.querySelector('.mobile'),nav=document.querySelector('#nav');if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('.menu-glyph')&&(toggle.querySelector('.menu-glyph').textContent=open?'✕':'☰')});if(nav&&toggle)nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('.menu-glyph')&&(toggle.querySelector('.menu-glyph').textContent='☰')}));document.querySelectorAll('[data-slider]').forEach(slider=>{const slides=[...slider.querySelectorAll('.slide')],dots=[...slider.querySelectorAll('.dot')];let current=0;function show(n){current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===current));dots.forEach((d,i)=>d.classList.toggle('active',i===current))}slider.querySelector('[data-prev]')?.addEventListener('click',()=>show(current-1));slider.querySelector('[data-next]')?.addEventListener('click',()=>show(current+1));dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));let timer=setInterval(()=>show(current+1),6000);slider.addEventListener('mouseenter',()=>clearInterval(timer));slider.addEventListener('mouseleave',()=>timer=setInterval(()=>show(current+1),6000))});document.querySelectorAll('[data-enquiry]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),subject=encodeURIComponent('Nicom Online enquiry — '+(d.get('topic')||'Website enquiry')),body=encodeURIComponent([...d.entries()].map(([k,v])=>k+': '+v).join('\n'));location.href='mailto:info@nicomonline.co.za?subject='+subject+'&body='+body;const note=form.querySelector('[data-note]');if(note)note.textContent='Your email app should open with your enquiry prepared. Send the email to complete your request.'}));document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
/* Slider-driven page navigation: drag to preview a menu item, release to open it. */
const railNav=document.querySelector('.side-rail #nav'),railSlider=document.querySelector('.rail-slider');
if(railNav&&railSlider){
  const railLinks=[...railNav.querySelectorAll('a')];
  const currentFile=location.pathname.split('/').filter(Boolean).pop()||'index.html';
  const initialIndex=Math.max(0,railLinks.findIndex(link=>link.getAttribute('href')===currentFile));
  function selectRailItem(index){
    railLinks.forEach((link,i)=>{if(i===index){link.setAttribute('aria-current','page')}else{link.removeAttribute('aria-current')}});
    const selected=railLinks[index];
    if(selected){railSlider.value=String(index);railSlider.setAttribute('aria-valuetext',selected.textContent.trim())}
  }
  selectRailItem(initialIndex);
  railSlider.addEventListener('input',()=>selectRailItem(Number(railSlider.value)));
  railSlider.addEventListener('change',()=>{const selected=railLinks[Number(railSlider.value)];if(selected)window.location.href=selected.href});
}
