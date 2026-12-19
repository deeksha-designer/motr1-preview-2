const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const menuButton=$('.menu-toggle'),mobileMenu=$('.mobile-menu');
menuButton.addEventListener('click',()=>{const open=mobileMenu.hidden;mobileMenu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');menuButton.querySelector('i').className=open?'fa-solid fa-xmark':'fa-solid fa-bars'});
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('i').className='fa-solid fa-bars'}));
const heroSlides=[
  {src:'images/banner 1.jpg',alt:'Silver performance coupe in a dark garage',title:'Every detail<br>drives us.',copy:''},
  {src:'images/banner 2.jpg',alt:'Blue grand touring coupe receiving a careful wash',title:'Care without<br>compromise.',copy:''},
  {src:'images/banner 3.jpg',alt:'Dark Bentley grand touring coupe on a road',title:'Made for the<br>drive ahead.',copy:''}
];
let heroIndex=0;const heroImg=$('.hero-image');
function showHero(index){heroIndex=(index+heroSlides.length)%heroSlides.length;const item=heroSlides[heroIndex];heroImg.style.opacity='0';setTimeout(()=>{heroImg.src=item.src;heroImg.alt=item.alt;$('.hero-caption h1').innerHTML=item.title;heroImg.style.opacity='1'},220);$('.progress-line i').style.width=`${(heroIndex+1)/heroSlides.length*100}%`;}
$('[data-hero-prev]').addEventListener('click',()=>showHero(heroIndex-1));
$('[data-hero-next]').addEventListener('click',()=>showHero(heroIndex+1));
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function initRail(name){
 const rail=$(`[data-rail="${name}"]`),controls=$(`[data-controls="${name}"]`);if(!rail||!controls)return;
 const originals=[...rail.children];const gap=name==='work'?45:28;
 originals.forEach(item=>{const clone=item.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.querySelectorAll('a,button').forEach(x=>x.tabIndex=-1);rail.append(clone)});
 const step=()=>rail.children[1].getBoundingClientRect().left-rail.firstElementChild.getBoundingClientRect().left;
 const limit=()=>originals.length*step();let paused=false;let inView=false;
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting},{threshold:.1}).observe(rail);
 const update=()=>{$('.rail-progress i',controls).style.width=`${Math.max(12,((rail.scrollLeft%limit())/limit())*100)}%`};
 const move=dir=>{const next=rail.scrollLeft+dir*step();if(next>=limit())rail.scrollTo({left:0,behavior:'instant'});else if(next<0)rail.scrollTo({left:limit()-step(),behavior:'instant'});else rail.scrollTo({left:next,behavior:reducedMotion.matches?'instant':'smooth'})};
 $('[data-prev]',controls).addEventListener('click',()=>move(-1));$('[data-next]',controls).addEventListener('click',()=>move(1));
 rail.addEventListener('mouseenter',()=>paused=true);rail.addEventListener('mouseleave',()=>paused=false);rail.addEventListener('focusin',()=>paused=true);rail.addEventListener('focusout',()=>paused=false);controls.addEventListener('mouseenter',()=>paused=true);controls.addEventListener('mouseleave',()=>paused=false);
 rail.addEventListener('scroll',()=>{if(rail.scrollLeft>=limit())rail.scrollLeft=0;update()},{passive:true});
 if(name==='work'&&innerWidth>900)rail.scrollLeft=step();update();
 setInterval(()=>{if(inView&&!paused&&!reducedMotion.matches&&document.visibilityState==='visible')move(1)},name==='testimonials'?6500:5200);
}['services','work','insights'].forEach(initRail);
function initTestimonials(){
 const rail=$('[data-rail="testimonials"]'),controls=$('[data-controls="testimonials"]');
 const slides=[...rail.children],first=slides[0].cloneNode(true),last=slides.at(-1).cloneNode(true);
 first.setAttribute('aria-hidden','true');last.setAttribute('aria-hidden','true');rail.prepend(last);rail.append(first);
 let position=1,paused=false,inView=false,timer;
 const step=()=>rail.children[2].getBoundingClientRect().left-rail.children[1].getBoundingClientRect().left;
 const settle=()=>{if(position===0){rail.scrollTo({left:slides.length*step(),behavior:'instant'});position=slides.length}else if(position===slides.length+1){rail.scrollTo({left:step(),behavior:'instant'});position=1}};
 const update=()=>{$('.rail-progress i',controls).style.width=`${position/slides.length*100}%`};
 const move=direction=>{if(timer)clearTimeout(timer);position+=direction;rail.scrollTo({left:position*step(),behavior:reducedMotion.matches?'instant':'smooth'});update();timer=setTimeout(settle,reducedMotion.matches?0:650)};
 rail.scrollLeft=step();update();
 $('[data-prev]',controls).addEventListener('click',()=>move(-1));$('[data-next]',controls).addEventListener('click',()=>move(1));
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting},{threshold:.1}).observe(rail);
 for(const element of [rail,controls]){element.addEventListener('mouseenter',()=>paused=true);element.addEventListener('mouseleave',()=>paused=false);element.addEventListener('focusin',()=>paused=true);element.addEventListener('focusout',()=>paused=false)}
 addEventListener('resize',()=>rail.scrollTo({left:position*step(),behavior:'instant'}));
 setInterval(()=>{if(inView&&!paused&&!reducedMotion.matches&&document.visibilityState==='visible')move(1)},6500);
}
initTestimonials();
const marques=[
 ['BMW','assets/brands/bmw.webp','bmw.svg'],
 ['Audi','assets/brands/audi.png','audi.svg'],
 ['Mercedes-Benz','https://dam.oneweb.mercedes-benz.com/api/public/content/switzerland-passengercars-home-mercedes-benz-stage-stage-glc-electric-12x5.jpg?im=Crop%2Crect%3D%280%2C0%2C2500%2C1042%29%3BResize%3D%281500%2C625%29','mercedes.svg'],
 ['Porsche','https://images.porsche.com/f/338913/1280x1024/e178b7a186/taycan-desktop_5-4.jpg/m/2560x0/filters:format(webp):quality(80)','porsche.svg'],
 ['Bentley','https://www.bentleymotors.com/content/dam/bm/websites/bmcom/bentleymotors-com/models/27my/torcal/finals/range/New%20Torcal%20Core%20FINAL%20Range%20Page%20CTA%20Teaser%207x3.jpg/_jcr_content/renditions/original.image_file.1920.823.file/New%20Torcal%20Core%20FINAL%20Range%20Page%20CTA%20Teaser%207x3.jpg','bentley.svg'],
 ['Rolls-Royce','assets/brands/rolls-royce.webp','rolls-royce.svg']
];
const brandFallbacks={'Mercedes-Benz':'assets/mercedes.png',Porsche:'assets/porsche.png',Bentley:'assets/bentley.png'};
let marqueIndex=0;const brandTrack=$('#brand-logo-track');
marques.forEach(([name,,logo],i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Show ${name}`);button.dataset.index=i;button.dataset.brand=name;button.innerHTML=`<img src="assets/logos/${logo}" alt="">`;button.addEventListener('click',()=>showMarque(i));brandTrack.append(button)});
function showMarque(index){marqueIndex=(index+marques.length)%marques.length;const [name,src]=marques[marqueIndex],image=$('#brand-image');image.style.opacity='0';setTimeout(()=>{image.onerror=()=>{image.onerror=null;image.src=brandFallbacks[name]||src;$('.brands').style.setProperty('--brand-image',`url("${image.src}")`)};image.src=src;image.classList.toggle('cutout',false);image.alt=`${name} car`;$('#brand-name').textContent=name;$('.brands').style.setProperty('--brand-image',`url("${src}")`);image.style.opacity='1'},180);$$('#brand-logo-track button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.index)===marqueIndex)));const selected=brandTrack.children[marqueIndex],logoViewport=brandTrack.parentElement;const left=logoViewport.scrollLeft+selected.getBoundingClientRect().left-logoViewport.getBoundingClientRect().left-(logoViewport.clientWidth-selected.clientWidth)/2;logoViewport.scrollTo({left,behavior:reducedMotion.matches?'instant':'smooth'})}
$('#brand-prev').addEventListener('click',()=>showMarque(marqueIndex-1));
$('#brand-next').addEventListener('click',()=>showMarque(marqueIndex+1));
showMarque(0);
let brandsPaused=false;const brands=$("#brands");brands.addEventListener('mouseenter',()=>brandsPaused=true);brands.addEventListener('mouseleave',()=>brandsPaused=false);brands.addEventListener('focusin',()=>brandsPaused=true);brands.addEventListener('focusout',()=>brandsPaused=false);setInterval(()=>{if(!brandsPaused&&!reducedMotion.matches&&document.visibilityState==='visible')showMarque(marqueIndex+1)},6000);
const hero=$("#hero");let heroPaused=false;hero.addEventListener('mouseenter',()=>heroPaused=true);hero.addEventListener('mouseleave',()=>heroPaused=false);hero.addEventListener('focusin',()=>heroPaused=true);hero.addEventListener('focusout',()=>heroPaused=false);setInterval(()=>{if(!heroPaused&&!reducedMotion.matches&&document.visibilityState==='visible')showHero(heroIndex+1)},7200);
const benefits=[
  ['Specialist approach.','Guidance shaped around your car and the work it needs.','assets/india/pexels-8985448.jpg','Specialist inspecting a vehicle'],
  ['Clear communication.','Discuss the concern, the process and every next step with our team.','assets/india/pexels-8986172.jpg','Technician working on a grand touring car'],
  ['One destination.','Mechanical, body, paint and detailing care under one roof.','assets/india/pexels-30250199.jpg','Careful detailing of a red car']
];
const benefitIcons=['fa-screwdriver-wrench','fa-comments','fa-location-dot'];
$$('[data-benefit]').forEach((button,index)=>{button.insertAdjacentHTML('afterbegin',`<i class="fa-solid ${benefitIcons[index]}" aria-hidden="true"></i>`);button.addEventListener('click',()=>{const index=Number(button.dataset.benefit),[title,copy,src,alt]=benefits[index],image=$('#benefit-image');$$('[data-benefit]').forEach(b=>b.setAttribute('aria-selected',String(b===button)));image.style.opacity='0';setTimeout(()=>{image.src=src;image.alt=alt;image.style.opacity='1'},160);$('#benefit-title').textContent=title;$('#benefit-copy').textContent=copy})});
const enquiry=$('#enquiry');
$('#finder-form').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;enquiry.elements.service.value=$('#need').value;if($('#brand').value)enquiry.elements.brand.value=$('#brand').value;$('#contact').scrollIntoView({behavior:'smooth'})});
$$('[data-service]').forEach(link=>link.addEventListener('click',()=>{enquiry.elements.service.value=link.dataset.service}));
enquiry.addEventListener('submit',e=>{e.preventDefault();if(!enquiry.reportValidity())return;const data=new FormData(enquiry);const subject=`MOTR1 service enquiry — ${data.get('brand')}`;const body=`Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nCar brand: ${data.get('brand')}\nService: ${data.get('service')}\nDetails: ${data.get('message')||'Not provided'}`;$('#form-status').textContent='Opening your email app with your enquiry ready to send.';location.href=`mailto:info@motr1.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`});
$$('main>section').forEach(section=>{section.querySelectorAll(':scope>.contained,.kicker,h1,h2,.intro,.portrait-card,.precision-glass,.brand-stage,.about-panel,.work-rail figure,.testimonial-slide,.insight-rail a,.faq-content,.contact-panel').forEach((el,index)=>{el.dataset.reveal='';el.style.setProperty('--reveal-delay',`${Math.min(index,5)*90}ms`)})});
if(!reducedMotion.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});$$('[data-reveal]').forEach(el=>observer.observe(el))}else $$('[data-reveal]').forEach(el=>el.classList.add('visible'));







