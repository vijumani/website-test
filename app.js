const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const icons={
search:'<circle cx="10.5" cy="10.5" r="7.7"/><path d="m16.1 16.1 5.5 5.5"/>',
heart:'<path d="M12 21C10 19 2 14 2 8.4a5.4 5.4 0 0 1 10-2.8 5.4 5.4 0 0 1 10 2.8C22 14 14 19 12 21Z"/>',
bag:'<path d="M4.2 7.7h15.6l1.1 13.6H3.1zM8.2 9V6a3.8 3.8 0 1 1 7.6 0v3"/>',
down:'<path d="m6 9 6 6 6-6"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',close:'<path d="m4 4 16 16m0-16L4 20"/>',
email:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
phone:'<path d="M4 3h4l2 5-2.7 2.3a17 17 0 0 0 6.4 6.4L16 14l5 2v4a2 2 0 0 1-2.2 2A19.2 19.2 0 0 1 2 5.2 2 2 0 0 1 4 3Z"/>',
wa:'<path d="M3.7 17.1a10 10 0 1 1 3.6 3.5L2 22Z"/><path stroke="none" fill="currentColor" d="M8 6.5q.8-.2 1.2.5l1 2q.2.5-.4 1.2l-.6.7q1.1 2.4 4 3.6l1.1-1.3q.4-.5 1-.2l2.2 1.1q.5.2.2 1.4c-.5 1.8-2.7 2.1-4 1.6q-4.7-1.5-7-6Q5 8 8 6.5"/>',
facebook:'<path fill="currentColor" stroke="none" d="M14 22v-9h3l.6-3.6H14V7.1c0-1 .4-2 2-2h1.9V2.2Q16 2 15 2q-5 0-5 5v2.4H7V13h3v9z"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[n]+'</svg>';

const products=[
[69,'Elegance Blue','Misk Al Khaleej','Eau de Parfum · 100 ml',60,[],'A royal blue bottle with a gold sphere for a cap. Elegance Blue is one of the individual eaux de parfum in the Misk Al Khaleej collection.'],
[86,'Khamrah & Khumrati','Lattafa & Khumrati','5 piece set',120,[2,3,5],'At the centre of this set is Lattafa Khamrah. Cinnamon and nutmeg give way to the sweetness of dates and praline, with vanilla and amber wood in the finish.'],
[63,'Destiny Black','Misk Al Khaleej','Eau de Parfum · 100 ml',60,[],'Destiny Black comes in a matte black bottle with a spherical gold cap. Choose the individual eau de parfum here or discover it alongside three other scents in the Premium Fragrance Collection.'],
[95,'Moment Parfums Trio','Moment Parfums','3 piece set',89.99,[0,1],'Three interpretations of woods in one set. Try Oudh & Roses alongside Summer Oudh and Ben Shaikh to compare the florals with the deeper woody scents.'],
[108,'Premium Fragrance Collection','Misk Al Khaleej','4 piece set',150,[],'A set of four gold capped perfumes from our own line. Explore Elegance Blue and Destiny Black alongside two more scents from the collection.'],
[34,'Sultan & Oud','Misk Al Khaleej selection','5 piece set',120,[1],'Explore oud in a collection of five perfumes. Sultan Black and Sultan White sit alongside Spark Oud, Shay Oud and Murooj.'],
[105,'Lattafa Yara Gift Set','Lattafa & more','5 piece set',89.99,[0,2,4,3],'A gift set built around Lattafa Yara. Tangerine and soft florals give way to a tropical sweetness, then settle into a creamy finish of vanilla, musk and sandalwood.'],
[22,'Murooj & Oudh and Roses','Caliph & Moment Parfums','4 piece set',120,[0,1],'Two pairs to keep or share. This set brings together Murooj from Caliph and Oudh & Roses from Moment Parfums.'],
[83,'Four Signature Scents','Kahani','4 × 100 ml',140,[],'Compare four eaux de parfum from Kahani in a single gift set. Each comes in a full 100 ml bottle.'],
[11,'Floral Collection','Jean Paris & more','10 piece set',99.99,[0],'A mix of floral perfumes, Jean Paris fragrances and body sprays. A choice for someone who enjoys a different scent throughout the day.'],
[51,'Eight Fragrance Collection','Armaf, Lattafa & more','8 piece set',200,[1,2,3,5],'A selection from Moment Parfums, Jean Paris, Armaf and Lattafa. Try the spiced sweetness of Khamrah alongside the oud scents in the set.'],
[37,'Shay Oud & Khamrah','Misk Al Khaleej selection','6 piece set',50,[1,2,3,5],'Shay Oud and Khamrah feature in this six piece set with body sprays. It pairs the richness of woods with a warm blend of cinnamon and dates.']
].map(([id,name,brand,size,price,tags,desc])=>({id,name,brand,size,price,tags,desc,single:[63,69].includes(id)}))
const families=[
['Floral','floral','In Full <i>Bloom</i>','Find soft florals, from delicate orchid to rose paired with oud.'],
['Woody','oud','The Art of <i>Oud</i>','Discover rich woods, smoky oud and the warmth of Arabian perfumery.'],
['Citrus','citrus','A Citrus <i>Prelude</i>','Bright notes of bergamot and tangerine open these fragrances.'],
['Amber','amber','Golden <i>Amber</i>','Explore the warmth of amber wood, vanilla and sweet resins.'],
['Musk','note4','Soft <i>Musk</i>','Discover the soft musk beneath Yara’s tropical fruit and vanilla.'],
['Spicy','spicy','A Touch of <i>Spice</i>','Follow cinnamon and nutmeg into a heart of dates and praline.']
].map(([name,img,title,desc],id)=>({name,img,title,desc,id}))
const featured=[1,0,3,2,5].map(i=>families[i])
const byId=id=>products.find(p=>p.id===Number(id)), money=n=>'AED '+(Number.isInteger(n)?n:n.toFixed(2))
const shop='shop.html', link=p=>'perfume.html?id='+p.id, photo=p=>'images/p'+p.id+'.webp', scent=f=>shop+'?scent='+f.name.toLowerCase()
const main=$('main'), dialog=$('dialog'),drawer=$('.drawer'),q=new URLSearchParams(location.search)
const chat=t=>'https://wa.me/971521178314?text='+encodeURIComponent(t),ext='target="_blank" rel="noopener noreferrer"',call='tel:+971521178314',email='mailto:info@miskalkhaleej.ae'
const btn=(action,label,symbol)=>`<button aria-label="${label}" data-action="${action}">${icon(symbol)}</button>`
const logo=`<a class="brand" href="./" aria-label="Misk Al Khaleej Perfumes home"><img src="mark.svg" alt=""><span>Misk Al Khaleej<small>Perfumes</small></span></a>`
const nav=`<a href="shop.html">Shop All</a><a href="shop.html?type=sets">Gift Sets</a><a href="./#families">Scent Families</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a>`
const socials=`<div class="social"><a href="${chat('Hello Misk Al Khaleej, I have a fragrance enquiry.')}" ${ext} aria-label="WhatsApp">${icon('wa')}</a><a href="${call}" aria-label="Phone">${icon('phone')}</a><a href="${email}" aria-label="Email">${icon('email')}</a></div>`
const share=(url)=>`<div class="social">Share <a ${ext} href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" aria-label="Share on Facebook">${icon('facebook')}</a><a ${ext} href="https://wa.me/?text=${encodeURIComponent(url)}" aria-label="Share on WhatsApp">${icon('wa')}</a>${btn('share','Share or copy link','share')}</div>`
$('header').innerHTML=`<div class="mobile">${btn('menu','Menu','menu')}${btn('search','Search','search')}</div>${logo}<nav>${nav}</nav><div class="right">${btn('search','Search','search')}${btn('wishlist','Wishlist','heart')}${btn('bag','Enquiry bag','bag')}</div>`
$('footer').innerHTML=`<div class="cols"><div>${logo}${socials}</div><div><h3>Explore</h3>${nav}</div><div><h3>Customer Care</h3><a href="contact.html#faq">Delivery &amp; Returns</a><a href="privacy.html">Privacy Policy</a><a href="cookies.html">Cookie Policy</a><button data-action="choices">Cookie preferences</button></div><div><h3>Get in touch</h3><a href="${call}">+971 52 117 8314</a><a href="${email}">info@miskalkhaleej.ae</a><p>United Arab Emirates</p>${share(new URL('./',location.href).href)}</div></div><div class="end"><span>© 2026 Misk Al Khaleej Perfumes</span><span>United Arab Emirates &nbsp; / &nbsp; AED</span></div>`
function read(k,storage='localStorage'){try{return JSON.parse(window[storage].getItem('mak:'+k))}catch{return null}}
function write(k,v,storage='localStorage'){try{if(v===null)window[storage].removeItem('mak:'+k);else window[storage].setItem('mak:'+k,JSON.stringify(v))}catch{}}
let choice=read('choice'), state={likes:[],bag:{}}
const saved=read('items',choice==='accept'?'localStorage':'sessionStorage')
for(const p of products){
 if(Array.isArray(saved?.likes)&&saved.likes.includes(p.id))state.likes.push(p.id)
 const n=saved?.bag?.[p.id];if(Number.isSafeInteger(n)&&n>0)state.bag[p.id]=n
}
function sync(){
  write('items',state,choice==='accept'?'localStorage':'sessionStorage')
  for(const [action,n] of [['wishlist',state.likes.length],['bag',Object.values(state.bag).reduce((s,v)=>s+v,0)]]){
    const el=$('.right [data-action="'+action+'"]')
    el.innerHTML=icon(action==='bag'?'bag':'heart')+(n?'<b>'+n+'</b>':'')
    el.ariaLabel=(action==='bag'?'Enquiry bag':'Wishlist')+', '+n+(n===1?' item':' items')
  }
  $$('[data-like]').forEach(el=>{
    const on=state.likes.includes(+el.dataset.like)
    el.setAttribute('aria-pressed',on)
    el.ariaLabel=(on?'Remove from wishlist, ':'Save to wishlist, ')+byId(el.dataset.like).name
  })
}
const heart=p=>`<button class="heart" data-like="${p.id}">${icon('heart')}</button>`
const add=p=>`<button class="btn" data-add="${p.id}">${icon('bag')} Add to Bag</button>`
const cards=list=>`<div class="cards">${list.map(p=>`<article><a href="${link(p)}"><img src="${photo(p)}" alt="${p.name}" loading="lazy"><small>${p.brand}</small><h3>${p.name}</h3><p>${p.size}</p><strong>${money(p.price)}</strong></a>${heart(p)}<button class="quick" aria-label="Add ${p.name} to bag" data-add="${p.id}">${icon('plus')}</button></article>`).join('')}</div>`
const tiles=`<section class="section" id="families"><h2 class="decor">Shop by Scent</h2><div class="tiles">${families.map(f=>`<a href="${scent(f)}"><img src="images/note${f.id}.webp" alt=""><span>${f.name}</span></a>`).join('')}</div></section>`
function home(){
 main.innerHTML=`<section class="hero" aria-label="Featured fragrances" aria-roledescription="carousel">
 ${featured.map((f,i)=>`<div class="slide ${!i?'current':''}" ${i?'inert':''}><img draggable="false" fetchpriority="${i?'low':'high'}" src="images/${f.img}.webp" alt=""><div class="copy"><div class="eyebrow">The Fragrance Edit</div><h1>${f.title}</h1><p>${f.desc}</p><a class="btn ivory" href="${scent(f)}">Explore Collection</a></div></div>`).join('')}
 <div class="dots">${featured.map((f,i)=>`<button data-slide="${i}" aria-pressed="${!i}" aria-label="Show ${f.name} fragrances"></button>`).join('')}</div>
 ${btn('prev','Previous slide','left')}${btn('next','Next slide','right')}</section>
 ${tiles}<section class="section"><h2 class="decor">The Perfume Edit</h2>${cards(products.slice(0,4))}<a class="btn middle" href="shop.html">Shop All Perfumes</a></section>
 <section class="split"><img loading="lazy" src="images/p108.webp" alt="Four Misk Al Khaleej fragrances"><div><div class="eyebrow">Our own collection</div><h2>Four scents, one gift</h2><p>From the deep blue of Elegance to the matte black of Destiny, discover four Misk Al Khaleej perfumes in a single set.</p><a class="btn" href="${link(byId(108))}">Discover the Set</a></div></section>`
 const hero=$('.hero'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let n=0,timer,start,freeze=false
 function schedule(){clearTimeout(timer);if(!freeze&&!reduced.matches&&!document.hidden&&!dialog.open)timer=setTimeout(()=>show(n+1),10500)}
 function show(i){
   n=(i+featured.length)%featured.length
   $$('.slide').forEach((el,j)=>{el.classList.toggle('current',n===j);el.inert=n!==j})
   $$('[data-slide]').forEach((el,j)=>el.setAttribute('aria-pressed',n===j))
   schedule()
 }
 hero.onclick=e=>{let b=e.target.closest('button');if(b)show(b.dataset.slide!==undefined?+b.dataset.slide:n+(b.dataset.action==='prev'?-1:1))}
 hero.onpointerdown=e=>{if(!e.target.closest('a,button')){start=e.clientX;hero.setPointerCapture(e.pointerId);clearTimeout(timer)}}
 hero.onpointerup=e=>{if(start==null)return;let dx=e.clientX-start;start=null;if(Math.abs(dx)>45)show(n-Math.sign(dx));else schedule()}
 hero.onpointercancel=()=>{start=null;schedule()}
 hero.onfocusin=()=>{freeze=true;clearTimeout(timer)}
 hero.onfocusout=()=>{freeze=false;schedule()}
 document.addEventListener('visibilitychange',schedule)
 dialog.addEventListener('close',schedule)
 schedule()
}


const fine='<p class="fine">Catalogue prices are in AED. Confirm current prices, availability and delivery with the store on WhatsApp.</p>'
function catalogue(){
 const f=families.find(x=>x.name.toLowerCase()===q.get('scent')),type=q.get('type'),title=f?f.name+' Fragrances':type==='sets'?'Gift Sets':type==='single'?'Individual Perfumes':'All Perfumes'
 const list=products.filter(p=>f?p.tags.includes(f.id):type==='sets'?!p.single:type==='single'?p.single:true)
 document.title=title+' | Misk Al Khaleej'
 main.innerHTML=`<section class="section listing"><h1>${title}</h1>${f?'<p>'+f.desc+'</p>':''}
 <div class="filters"><div><a href="shop.html">All</a><a href="shop.html?type=single">Perfumes</a><a href="shop.html?type=sets">Gift Sets</a>${families.map(f=>`<a href="${scent(f)}">${f.name}</a>`).join('')}</div>
 <label><select aria-label="Sort fragrances"><option value="0">Featured</option><option value="1">Price low to high</option><option value="-1">Price high to low</option><option value="az">Name A to Z</option></select>${icon('down')}</label></div>
 <div id="results">${cards(list)}</div>${fine}</section>`
 $$('.filters a').forEach(a=>{if(a.search===location.search)a.setAttribute('aria-current','page')})
 $('select').onchange=e=>{let v=e.target.value;$('#results').innerHTML=cards([...list].sort((a,b)=>v==='az'?a.name.localeCompare(b.name):Number(v)*(a.price-b.price)));sync()}
}
function detail(){
 const p=byId(q.get('id'));if(!p)return catalogue()
 const notes=p.id===105?['Lattafa Yara','Tangerine, heliotrope, orchid','Tropical fruit, gourmand accord','Vanilla, sandalwood, musk']:[86,37,51].includes(p.id)?['Lattafa Khamrah','Bergamot, cinnamon, nutmeg','Dates, lily of the valley, praline, tuberose','Tonka, benzoin, myrrh, Akigalawood, vanilla, amber wood']:null
 document.title=p.name+' | Misk Al Khaleej'
 main.innerHTML=`<section class="section detail"><img src="${photo(p)}" alt="${p.name}"><div><div class="eyebrow">${p.brand}</div><h1>${p.name}</h1><p>${p.size}</p><strong>${money(p.price)}</strong><p>${p.desc}</p>
 ${notes?`<details><summary>Fragrance notes for ${notes[0]}</summary>${['Top','Heart','Base'].map((key,i)=>`<p><b>${key}</b> &nbsp; ${notes[i+1]}</p>`).join('')}</details>`:''}
 <div class="buy">${add(p)}${heart(p)}</div>
 <a class="btn outline" ${ext} href="${chat('Hello Misk Al Khaleej, is '+p.name+' ('+p.size+') available? Please confirm the price and delivery options.')}">${icon('wa')} Enquire on WhatsApp</a>${fine}${share(location.href)}</div></section>
 <section class="section"><h2 class="decor">More to Explore</h2>${cards(products.filter(x=>x!==p).slice(0,4))}</section>`
}
const choiceUI=()=>`<div class="consent"><p>Remember your wishlist and bag on this device for future visits? <a class="under" href="cookies.html">Cookie policy</a></p><div class="buy"><button data-choice="accept" class="btn">Accept</button><button data-choice="decline" class="btn outline">Decline</button></div></div>`
function page(){
 const route=location.pathname.replace(/\/$/,'').split('/').pop().replace('.html','')
 if(route==='shop')return catalogue()
 if(route==='perfume')return detail()
 if(route==='about')main.innerHTML=`<section class="split about"><img src="images/p108.webp" alt="Misk Al Khaleej’s four signature perfumes"><div><div class="eyebrow">About Us</div><h1>Misk Al Khaleej</h1><p>We’re a perfume retailer serving the United Arab Emirates. Our collection brings together our own eaux de parfum, perfumes from houses including Lattafa and Kahani, and gift sets that let you explore several scents at once.</p><p>Our gold cap marks a family of four bottles. Two of them, Elegance Blue and Destiny Black, are also available to explore individually.</p><a class="btn" href="shop.html?type=single">Discover Our Perfumes</a></div></section>
 <section class="text"><h2>Choosing a gift</h2><p>Start with a note they already enjoy. For rose and warm woods, try the Moment Parfums trio. For someone drawn to the scent of cinnamon and dates, look for a set with Lattafa Khamrah.</p><h2>Our approach to sourcing</h2><p>We source original fragrances from trusted suppliers. If you’d like to know more about a bottle, its packaging or what comes in a set, contact us before ordering.</p><a class="under" href="contact.html">Contact us</a></section>`
 else if(route==='contact')main.innerHTML=`<section class="text"><div class="eyebrow">Customer care</div><h1>Contact Us</h1><p>Looking for a fragrance or checking an order? Send the perfume name or your order reference so we can help.</p><div class="channels">
 <a ${ext} href="${chat('Hello Misk Al Khaleej, I have a question about your perfumes.')}">${icon('wa')} Chat on WhatsApp</a>
 <a href="${call}">${icon('phone')} +971 52 117 8314</a>
 <a href="${email}">${icon('email')} info@miskalkhaleej.ae</a></div>
 <h2 id="faq">Delivery &amp; Returns</h2>
 <details open><summary>Where do you deliver?</summary><p>Delivery is available across the seven emirates. Perfume sets qualify for free UAE delivery. Please confirm timing and any charges for individual bottles when you enquire.</p></details>
 <details><summary>How do I place an order?</summary><p>Add items to your bag, open the WhatsApp enquiry and send it to the store. We’ll confirm the order details, price and delivery. Cash on delivery is available in the UAE.</p></details>
 <details><summary>Can I return a fragrance?</summary><p>Contact the store on WhatsApp about returns. Keep unopened items in their original packaging and include your order reference. If an item is damaged or incorrect, please let us know what happened.</p></details></section>`
 else if(route==='privacy')main.innerHTML=`<section class="text"><h1>Privacy Policy</h1><p>Updated 14 December 2026</p>
 <h2>Browsing this catalogue</h2><p>Searches, filters, your wishlist and your enquiry bag run in your browser. This catalogue has no account registration, payment form, advertising pixels or analytics scripts. The hosting service receives technical request data such as your IP address, browser information and page address to deliver and secure the site.</p>
 <h2>Preferences on this device</h2><p>Your selections stay in the current tab unless you choose to remember them for future visits. Our <a href="cookies.html">Cookie Policy</a> explains how to change your choice and clear saved items.</p>
 <h2>Enquiries and sharing</h2><p>When you open WhatsApp, the link can include product names and quantities in a draft message. You decide whether to send it. Social sharing links can pass the page address to the service you select. These services handle information under their own privacy policies.</p>
 <p>When you contact Misk Al Khaleej by phone, WhatsApp or email, the store receives the details you provide to respond, arrange orders or handle returns. Please do not send card numbers or passwords. For information about retention of your correspondence or to request access, correction or deletion, email <a href="${email}">info@miskalkhaleej.ae</a>.</p></section>`
 else if(route==='cookies')main.innerHTML=`<section class="text"><h1>Cookie Policy</h1><p>Updated 14 December 2026</p>
 <h2>Cookies and browser storage</h2><p>This catalogue uses browser storage for your shopping choices. It sets no advertising or analytics cookies. The hosting provider may use essential cookies for security and access.</p><p>By default your wishlist and bag stay in this tab for the session. Choosing Accept saves product IDs and quantities on this device between visits. Decline removes any persistent copy and keeps the current tab’s items for this session only.</p><p>Your choice is stored locally until you change it or clear this site’s data. External sites such as WhatsApp and Facebook have their own cookie policies.</p>
 <h2>Your preference</h2><p id="preference">${choice==='accept'?'Accepted':choice==='decline'?'Declined':'Session only'}</p>${choiceUI()}<p>To remove all saved choices and items, clear this site’s data in your browser settings. For further information, read our <a href="privacy.html">Privacy Policy</a>.</p></section>`
 else return home()
}
let timer
function notify(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2300)}
function panel(title,html){
 drawer.innerHTML=`<div class="panelhead"><h2 id="paneltitle">${title}</h2>${btn('close','Close','close')}</div>${html}`
 dialog.setAttribute('aria-labelledby','paneltitle')
 if(!dialog.open)dialog.showModal()
 sync()
}
function row(p,action=''){
 return `<div class="item"><a href="${link(p)}"><img src="${photo(p)}" alt=""><span>${p.name}<small>${p.size}</small>${money(p.price)}</span></a>${action}</div>`
}
function list(bag){
 let items=products.filter(p=>bag?state.bag[p.id]:state.likes.includes(p.id))
 let total=items.reduce((v,p)=>v+p.price*state.bag[p.id],0)
 const msg='Hello Misk Al Khaleej, please confirm availability, current prices and UAE delivery for the following items.\n'+items.map(p=>state.bag[p.id]+' × '+p.name+' ('+p.size+')').join('\n')
 const rows=items.map(p=>row(p,bag?`<div class="qty"><button data-qty="-1" data-id="${p.id}" aria-label="Reduce ${p.name} quantity">${icon('minus')}</button>${state.bag[p.id]}<button data-qty="1" data-id="${p.id}" aria-label="Increase ${p.name} quantity">${icon('plus')}</button></div>`:`<div>${heart(p)}<button aria-label="Add ${p.name} to bag" data-add="${p.id}">${icon('bag')}</button></div>`)).join('')
 panel(bag?'Enquiry Bag':'Wishlist',!items.length?`<p>Your ${bag?'bag':'wishlist'} is empty.</p><a class="btn" href="shop.html">Explore Perfumes</a>`:rows+(bag?`<div class="estimate">Estimated total <strong>${money(total)}</strong></div><a class="btn" ${ext} href="${chat(msg)}">${icon('wa')} Enquire on WhatsApp</a>${fine}`:'')+(!choice?choiceUI():''))
}
function search(){
 panel('Search',`<input aria-label="Search the collection" type="search" placeholder="Search perfumes, brands or notes"><div id="matches"></div>`)
 const input=$('input')
 input.oninput=()=>{const term=input.value.toLowerCase().trim(),list=products.filter(p=>[p.name,p.brand,p.desc,p.size,...p.tags.map(t=>families[t].name)].join(' ').toLowerCase().includes(term))
 $('#matches').innerHTML=list.length?list.map(p=>row(p)).join(''):'<p>No matches. Try oud, rose or Yara.</p>'}
 input.oninput();input.focus()
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.action==='menu')panel('Menu','<div class="links">'+nav+'</div>')
 if(d.action==='close')dialog.close()
 if(d.action==='search')search()
 if(d.action==='wishlist')list(false)
 if(d.action==='bag')list(true)
 if(d.action==='choices')panel('Cookie preferences',choiceUI())
 if(d.choice){
  choice=d.choice;write('choice',choice);write('items',null,choice==='accept'?'sessionStorage':'localStorage');sync()
  const txt=choice==='accept'?'Accepted':'Declined'
  if($('#preference'))$('#preference').textContent=txt
  if(dialog.open){if($('#paneltitle').textContent==='Cookie preferences')dialog.close();else $('.drawer .consent')?.remove()}
  notify('Preference saved · '+txt)
 }
 if(d.add||d.qty){
   let id=d.add||d.id, v=(state.bag[id]||0)+(d.add?1:Number(d.qty))
   if(v>0)state.bag[id]=v;else delete state.bag[id]
   list(true)
 }
 if(d.like){
   let id=+d.like, on=state.likes.includes(id)
   state.likes=on?state.likes.filter(x=>x!==id):[...state.likes,id];sync()
   if(dialog.open)list(false);else notify(on?'Removed from wishlist':'Saved to wishlist')
 }
 if(d.action==='share'){
  let url=b.closest('footer')?new URL('./',location.href).href:location.href
  try{if(navigator.share)await navigator.share({url});else{await navigator.clipboard.writeText(url);notify('Link copied')}}catch(err){if(err.name!=='AbortError')panel('Share link','<p class="url"></p>');if($('.url'))$('.url').textContent=url}
 }
})
page();sync()
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())

