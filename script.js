const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('.mobile-menu');
menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.hidden=true;menuButton.setAttribute('aria-expanded','false')}));

const need=document.querySelector('#need');
const brand=document.querySelector('#brand');
const form=document.querySelector('#enquiry');
function setForm(name,value){const el=form.elements.namedItem(name);if(el)el.value=value}
document.querySelector('#finder-go').addEventListener('click',()=>{if(!need.value){document.querySelector('#finder-feedback').textContent='Select a service need to continue.';need.focus();return}setForm('service',need.value);if(brand.value)setForm('brand',brand.value);document.querySelector('#contact').scrollIntoView({behavior:'smooth'})});
const serviceMap={'Maintenance & servicing':'Scheduled maintenance','Engine, transmission & mechatronic repair':'Engine or transmission concern','AC services & repair':'Air conditioning','Collision repair & panel paint':'Collision or body repair','Car care, detailing & protection':'Detailing and protection'};
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>setForm('service',serviceMap[a.dataset.service])));
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const subject=`MOTR1 service enquiry — ${d.get('brand')}`;const body=`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nCar brand: ${d.get('brand')}\nService need: ${d.get('service')}\nDetails: ${d.get('message')||'Not provided'}`;document.querySelector('#form-status').textContent='Opening your email app with the enquiry ready to send.';location.href=`mailto:info@motr1.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`});

const heroImages=[{src:'assets/generated/hero-coupe.png',alt:'Black grand touring coupe on a mountain road at dusk'},{src:'assets/generated/studio-front.png',alt:'Black luxury coupe in a specialist studio'},{src:'assets/generated/studio-rear.png',alt:'Rear view of a black grand touring coupe in a specialist studio'}];
let heroIndex=0;const heroImg=document.querySelector('.hero-frame>img');
function showHero(index){heroIndex=(index+heroImages.length)%heroImages.length;heroImg.style.opacity='0';window.setTimeout(()=>{heroImg.src=heroImages[heroIndex].src;heroImg.alt=heroImages[heroIndex].alt;heroImg.style.opacity='1'},220);document.querySelector('.hero-progress i b').style.width=`${((heroIndex+1)/heroImages.length)*100}%`}
document.querySelector('#hero-prev').addEventListener('click',()=>showHero(heroIndex-1));
document.querySelector('#hero-next').addEventListener('click',()=>showHero(heroIndex+1));

const marques=[{name:'BMW',image:'assets/bmw-real-cutout.png'},{name:'Audi',image:'assets/audi.png'},{name:'Mercedes-Benz',image:'assets/mercedes.png'},{name:'Porsche',image:'assets/porsche.png'},{name:'Bentley',image:'assets/bentley.png'},{name:'Rolls-Royce',image:'assets/rolls-royce.png'}];
let marqueIndex=0;const marqueImage=document.querySelector('#brand-image');const marqueName=document.querySelector('#brand-name');const marqueTabs=[...document.querySelectorAll('#brand-tabs button')];
function showMarque(index){marqueIndex=(index+marques.length)%marques.length;const next=marques[marqueIndex];marqueImage.style.opacity='0';window.setTimeout(()=>{marqueImage.src=next.image;marqueImage.alt=`${next.name} car`;marqueName.textContent=next.name;marqueImage.style.opacity='1'},180);marqueTabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===marqueIndex));tab.tabIndex=i===marqueIndex?0:-1})}
document.querySelector('#brand-prev').addEventListener('click',()=>showMarque(marqueIndex-1));
document.querySelector('#brand-next').addEventListener('click',()=>showMarque(marqueIndex+1));
marqueTabs.forEach((tab,i)=>tab.addEventListener('click',()=>showMarque(i)));
document.querySelector('#brand-enquire').addEventListener('click',()=>setForm('brand',marques[marqueIndex].name));
