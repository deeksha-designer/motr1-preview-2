const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const menuButton=$('.menu-toggle'),mobileMenu=$('.mobile-menu');
menuButton.addEventListener('click',()=>{const open=mobileMenu.hidden;mobileMenu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu')});
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.hidden=true;menuButton.setAttribute('aria-expanded','false')}));
const heroSlides=[
  {src:'assets/editorial/coastal-hero.png',alt:'Blue grand touring coupe on a coastal road at dusk',title:'Every detail<br>drives us.',copy:'Considered care for the cars that move you.'},
  {src:'assets/editorial/wash.png',alt:'Blue grand touring coupe receiving a careful wash',title:'Care without<br>compromise.',copy:'A better standard for every journey.'},
  {src:'assets/editorial/silver-studio.png',alt:'Silver grand touring coupe in a dark studio',title:'Made for the<br>drive ahead.',copy:'Precision from first inspection to final finish.'}
];
let heroIndex=0;const heroImg=$('.hero-image');
function showHero(index){heroIndex=(index+heroSlides.length)%heroSlides.length;const item=heroSlides[heroIndex];heroImg.style.opacity='0';setTimeout(()=>{heroImg.src=item.src;heroImg.alt=item.alt;$('.hero-caption h1').innerHTML=item.title;$('.hero-caption p').textContent=item.copy;$('.hero-atmosphere').style.setProperty('--hero-image',`url("${item.src}")`);heroImg.style.opacity='1'},220);$('.progress-line i').style.width=`${(heroIndex+1)/heroSlides.length*100}%`;}
$('[data-hero-prev]').addEventListener('click',()=>showHero(heroIndex-1));
$('[data-hero-next]').addEventListener('click',()=>showHero(heroIndex+1));
function initRail(name){const rail=$(`[data-rail="${name}"]`),controls=$(`[data-controls="${name}"]`);if(!rail||!controls)return;const step=()=>rail.firstElementChild?.getBoundingClientRect().width+(name==='work'?45:28)||400;const update=()=>{const max=rail.scrollWidth-rail.clientWidth;const progress=max?Math.max(16,rail.scrollLeft/max*100):100;$('.rail-progress i',controls).style.width=`${progress}%`};$('[data-prev]',controls).addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:'smooth'}));$('[data-next]',controls).addEventListener('click',()=>rail.scrollBy({left:step(),behavior:'smooth'}));rail.addEventListener('scroll',update,{passive:true});if(name==='work'&&innerWidth>900)rail.scrollLeft=step();update()}
['services','work','insights'].forEach(initRail);
const marques=[['BMW','assets/editorial/brand-bmw.png','bmw.svg'],['Audi','assets/editorial/brand-audi.png','audi.svg'],['Mercedes-Benz','assets/editorial/brand-mercedes.png','mercedes.svg'],['Porsche','assets/editorial/brand-porsche.png','porsche.svg'],['Bentley','assets/editorial/brand-bentley.png','bentley.svg'],['Rolls-Royce','assets/editorial/brand-rolls.png','rolls-royce.svg']];
let marqueIndex=0;const brandTrack=$('#brand-logo-track');
for(let pass=0;pass<2;pass++)marques.forEach(([name,,logo],i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Show ${name}`);button.dataset.index=i;if(pass)button.tabIndex=-1;button.innerHTML=`<img src="assets/logos/${logo}" alt="">`;button.addEventListener('click',()=>showMarque(i));brandTrack.append(button)});
function showMarque(index){marqueIndex=(index+marques.length)%marques.length;const [name,src]=marques[marqueIndex],image=$('#brand-image');image.style.opacity='0';setTimeout(()=>{image.src=src;image.alt=`${name} car`;$('#brand-name').textContent=name;$('.brands').style.setProperty('--brand-image',`url("${src}")`);image.style.opacity='1'},180);$$('#brand-logo-track button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.index)===marqueIndex)))}
$('#brand-prev').addEventListener('click',()=>showMarque(marqueIndex-1));
$('#brand-next').addEventListener('click',()=>showMarque(marqueIndex+1));
showMarque(0);
const benefits=[
  ['Specialist approach.','Guidance shaped around your car and the work it needs.','assets/editorial/diagnostics.png','MOTR1 specialist inspecting a vehicle'],
  ['Clear communication.','Discuss the concern, the process and every next step with our team.','assets/editorial/powertrain.png','Technician working on a grand touring car'],
  ['One destination.','Mechanical, body, paint and detailing care under one roof.','assets/editorial/finish.png','Careful detailing of a red car']
];
$$('[data-benefit]').forEach(button=>button.addEventListener('click',()=>{const index=Number(button.dataset.benefit),[title,copy,src,alt]=benefits[index],image=$('#benefit-image');$$('[data-benefit]').forEach(b=>b.setAttribute('aria-selected',String(b===button)));image.style.opacity='0';setTimeout(()=>{image.src=src;image.alt=alt;image.style.opacity='1'},160);$('#benefit-title').textContent=title;$('#benefit-copy').textContent=copy}));
const enquiry=$('#enquiry');
$('#finder-form').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;enquiry.elements.service.value=$('#need').value;if($('#brand').value)enquiry.elements.brand.value=$('#brand').value;$('#contact').scrollIntoView({behavior:'smooth'})});
$$('[data-service]').forEach(link=>link.addEventListener('click',()=>{enquiry.elements.service.value=link.dataset.service}));
enquiry.addEventListener('submit',e=>{e.preventDefault();if(!enquiry.reportValidity())return;const data=new FormData(enquiry);const subject=`MOTR1 service enquiry — ${data.get('brand')}`;const body=`Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nCar brand: ${data.get('brand')}\nService: ${data.get('service')}\nDetails: ${data.get('message')||'Not provided'}`;$('#form-status').textContent='Opening your email app with your enquiry ready to send.';location.href=`mailto:info@motr1.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`});
$$('.section-space>.contained,.portrait-card,.precision-glass,.brand-stage,.about-panel,.work-rail figure,.testimonial-panel,.insight-rail a,.faq-content,.contact-panel').forEach(el=>el.dataset.reveal='');
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});$$('[data-reveal]').forEach(el=>observer.observe(el))}else $$('[data-reveal]').forEach(el=>el.classList.add('visible'));
