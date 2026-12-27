const products=[
{id:"p1",name:"Wireless Accessories",category:"electronics",label:"ELECTRONICS",symbol:"⌁",desc:"Illustrative category for mobile and connectivity accessories.",detail:"Explore potential wholesale options for cables, chargers, adapters and related accessories. Exact models, compliance, specifications, MOQ and availability require supplier verification.",moq:"To be confirmed"},
{id:"p2",name:"Smart Home Essentials",category:"electronics",label:"ELECTRONICS",symbol:"⌂",desc:"Illustrative category for practical smart-home products.",detail:"A sample category covering selected home technology and everyday smart devices. Product certifications, compatibility, warranty and shipping terms must be checked per item.",moq:"To be confirmed"},
{id:"p3",name:"Kitchen & Dining",category:"home",label:"HOME & LIVING",symbol:"◒",desc:"Illustrative category for useful home and kitchen goods.",detail:"Potential sourcing category for kitchen tools, dining accessories and home essentials. Materials, food-contact suitability, packaging and destination requirements need confirmation.",moq:"To be confirmed"},
{id:"p4",name:"Home Organisation",category:"home",label:"HOME & LIVING",symbol:"▤",desc:"Illustrative category for storage and organisation products.",detail:"Sample category for storage, organisation and everyday household products. Dimensions, materials, carton quantities and shipping volume are confirmed after enquiry.",moq:"To be confirmed"},
{id:"p5",name:"Textile & Garment Supplies",category:"textile",label:"TEXTILE SUPPLIES",symbol:"✳",desc:"Illustrative category for garment-making accessories.",detail:"Potential category for selected garment and tailoring supplies. Fabric composition, sizes, colour options, packing and quality standards must be agreed before order.",moq:"To be confirmed"},
{id:"p6",name:"Fashion Accessories",category:"textile",label:"TEXTILE SUPPLIES",symbol:"◇",desc:"Illustrative category for fashion and apparel accessories.",detail:"Sample category for apparel accessories and related components. Product samples, finish, sizing, MOQ and supplier capability require individual verification.",moq:"To be confirmed"}
];
const grid=document.getElementById("productGrid"),search=document.getElementById("search"),filters=document.getElementById("filters");
let active="all";
function render(){const q=search.value.trim().toLowerCase();const list=products.filter(p=>(active==="all"||p.category===active)&&`${p.name} ${p.label} ${p.desc} ${p.detail}`.toLowerCase().includes(q));const status=document.getElementById("catalogueStatus");if(status)status.textContent=list.length?`Showing ${list.length} of ${products.length} illustrative categories`:`No categories match “${search.value.trim()}”.`;grid.innerHTML=list.length?list.map(p=>`<article class="product-card" data-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.name}"><div class="product-art art-${p.id}" aria-hidden="true"><small>${p.label}</small><div class="art-object"><i></i><b></b><em></em></div><span class="art-caption">${p.symbol}</span></div><div class="product-info"><div class="cat">${p.label}</div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><b>Request wholesale quote</b><span>VIEW DETAILS ↗</span></div></div></article>`).join(""):`<div class="catalogue-empty"><span>NO MATCHES</span><p>Try a different keyword or choose another category.</p><button type="button" class="clear-search">Clear search & show all</button></div>`;grid.querySelector(".clear-search")?.addEventListener("click",()=>{search.value="";active="all";filters.querySelectorAll("button").forEach(x=>{const selected=x.dataset.filter==="all";x.classList.toggle("active",selected);x.setAttribute("aria-pressed",String(selected))});render();search.focus()});grid.querySelectorAll(".product-card").forEach(card=>{card.addEventListener("click",()=>openProduct(card.dataset.id,card));card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openProduct(card.dataset.id,card)}})})}
filters.querySelectorAll("button[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter==="all")));filters.addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;active=b.dataset.filter;filters.querySelectorAll("button").forEach(x=>{const selected=x===b;x.classList.toggle("active",selected);x.setAttribute("aria-pressed",String(selected))});render()});
search.addEventListener("input",render);
const modal=document.getElementById("modal"),modalContent=document.getElementById("modalContent");
let lastProductTrigger=null;
function closeProduct(restoreFocus=true){if(!modal.classList.contains("open"))return;modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(restoreFocus&&lastProductTrigger?.isConnected)lastProductTrigger.focus();}
function openProduct(id,trigger=null){
 const p=products.find(x=>x.id===id);if(!p)return;
 lastProductTrigger=trigger||document.activeElement;
 modalContent.innerHTML=`<div class="product-art art-${p.id}"><small>${p.label}</small><div class="art-object" aria-hidden="true"><i></i><b></b><em></em></div><span class="art-caption">${p.symbol}</span></div>
 <div class="detail-kicker">CATALOGUE PREVIEW · ${p.label}</div><h2 id="modalTitle">${p.name}</h2><p class="detail-description">${p.detail}</p>
 <div class="detail-status-grid"><div><span>PRICING</span><b>Quotation only</b></div><div><span>MINIMUM ORDER</span><b>${p.moq}</b></div><div><span>AVAILABILITY</span><b>Not confirmed</b></div><div><span>SUPPLIER STATUS</span><b>Verification required</b></div></div>
 <div class="detail-checklist"><h3>What will be confirmed for your enquiry</h3><ul><li>Exact model, material and product specifications</li><li>Supplier availability, sample and quality requirements</li><li>Minimum order, packaging and lead time</li><li>Destination suitability, freight and applicable duties</li></ul></div>
 <p class="detail-disclaimer">This is an illustrative category, not a verified stock listing or offer to sell. No price, supplier, certification or delivery promise is currently confirmed.</p>
 <button class="btn gold" id="modalQuote" type="button">Add to wholesale enquiry <span>↗</span></button>`;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");
 const quoteButton=document.getElementById("modalQuote");
 quoteButton.onclick=()=>{document.getElementById("quoteProduct").value=p.name;closeProduct();document.getElementById("quote").scrollIntoView({behavior:"smooth"});document.querySelector('[name="quantity"]').focus({preventScroll:true})};
 const close=modal.querySelector(".modal-close");if(close)close.focus();
}
document.querySelector(".modal-close").onclick=()=>closeProduct();document.addEventListener("keydown",e=>{if(!modal.classList.contains("open"))return;if(e.key==="Escape"){e.preventDefault();closeProduct();return}if(e.key==="Tab"){const focusable=[...modal.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});modal.addEventListener("click",e=>{if(e.target===modal)closeProduct()});
document.querySelector(".menu-toggle").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("quoteForm").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const d=new FormData(form);const subject=encodeURIComponent("Wholesale enquiry — KB MERIDIAN GROUP");const body=encodeURIComponent(Array.from(d.entries()).map(([k,v])=>k+": "+String(v).trim()).join("\n"));const email="YOUR_BUSINESS_EMAIL@example.com";const hint=document.getElementById("formHint");if(email.includes("YOUR_BUSINESS_EMAIL")){hint.textContent="Enquiry setup is not complete yet. A verified KB MERIDIAN GROUP business email must be configured before this form can open an email draft.";hint.setAttribute("role","status");return}window.location.href="mailto:"+email+"?subject="+subject+"&body="+body});
render();

/* V48 — reveal-on-scroll and staggered card entrance */
(()=>{
 const targets=document.querySelectorAll('.section-head,.capability-card,.product-card,.steps article,.quote-form,.about');
 targets.forEach((el,i)=>{el.classList.add('motion-in');el.dataset.delay=String(i%4)});
 if(!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('is-visible'));return}
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}});
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 targets.forEach(el=>observer.observe(el));
})();


/* V50 — subtle reading progress and accessible keyboard navigation */
(()=>{
 const bar=document.createElement('div');bar.id='scrollProgress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
 let ticking=false;
 const update=()=>{
  const root=document.documentElement;
  const max=root.scrollHeight-root.clientHeight;
  bar.style.width=(max>0?Math.min(100,root.scrollTop/max*100):0)+'%';
  ticking=false;
 };
 window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});
 window.addEventListener('resize',update,{passive:true});update();
 document.querySelectorAll('.product-card[tabindex]').forEach(card=>{
  card.addEventListener('keydown',event=>{if(event.key===' '){event.preventDefault();card.click()}});
 });
 const menu=document.querySelector('.menu-toggle');
 const nav=document.getElementById('nav');
 if(menu&&nav){
  menu.setAttribute('aria-expanded','false');
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.contains('open'))));
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menu.setAttribute('aria-expanded','false')));
 }
})();


/* V53 — coordinated reveal timing for the new editorial brand section */
(()=>{
 const items=document.querySelectorAll('.trade-standard-head,.trade-standard-list article,.trade-standard-foot');
 items.forEach((el,i)=>{el.classList.add('motion-in');el.dataset.delay=String(i%3)});
 if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('is-visible'));return}
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}});
 },{threshold:.14,rootMargin:'0px 0px -30px 0px'});
 items.forEach(el=>observer.observe(el));
})();


/* V56 — workspace section entrance */
(()=>{
 const items=document.querySelectorAll('.workspace-head,.workspace-card,.workspace-foot');
 items.forEach((el,i)=>{el.classList.add('motion-in');el.dataset.delay=String(i%3)});
 if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('is-visible'));return}
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}});
 },{threshold:.12,rootMargin:'0px 0px -28px 0px'});
 items.forEach(el=>observer.observe(el));
})();

/* V62 — administrator catalogue interface prototype; local demo data only */
(()=>{
 const list=document.getElementById("adminRecordList");
 if(!list)return;
 const demoRecords=[
  {id:"KM-001",name:"Wireless Accessories",category:"Electronics",status:"published",note:"Illustrative category record"},
  {id:"KM-002",name:"Smart Home Essentials",category:"Electronics",status:"draft",note:"Specifications awaiting review"},
  {id:"KM-003",name:"Kitchen & Dining",category:"Home & Living",status:"published",note:"Illustrative category record"},
  {id:"KM-004",name:"Home Organisation",category:"Home & Living",status:"draft",note:"Image and dimensions not verified"},
  {id:"KM-005",name:"Textile & Garment Supplies",category:"Textile Supplies",status:"draft",note:"Supplier details not confirmed"},
  {id:"KM-006",name:"Fashion Accessories",category:"Textile Supplies",status:"archived",note:"Hidden from public catalogue"}
 ];
 const searchBox=document.getElementById("adminSearch");
 const statusBox=document.getElementById("adminStatus");
 const count=document.getElementById("adminCount");
 const empty=document.getElementById("adminEmpty");
 const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 function draw(){
  const query=searchBox.value.trim().toLowerCase();
  const status=statusBox.value;
  const records=demoRecords.filter(record=>(status==="all"||record.status===status)&&[record.id,record.name,record.category,record.note].join(" ").toLowerCase().includes(query));
  list.querySelectorAll(".admin-record:not(.admin-record-header)").forEach(row=>row.remove());
  records.forEach(record=>{
   const row=document.createElement("div");
   row.className="admin-record";
   row.innerHTML=`<span class="admin-product-cell"><b>${escapeHtml(record.name)}</b><small>${escapeHtml(record.id)} · SAMPLE RECORD</small></span><span class="admin-category-cell">${escapeHtml(record.category)}</span><span><i class="admin-status status-${record.status}">${record.status}</i></span><button class="admin-review-btn" type="button" aria-expanded="false">Review <span>↗</span></button><div class="admin-record-detail" hidden><b>Record note</b><p>${escapeHtml(record.note)}. This is demonstration content only; verify all details before any real publication.</p><small>Pricing: quote only · MOQ: unconfirmed · Availability: unconfirmed</small></div>`;
   const review=row.querySelector(".admin-review-btn");
   review.addEventListener("click",()=>{
    const detail=row.querySelector(".admin-record-detail");
    const opening=detail.hidden;
    detail.hidden=!opening;
    review.setAttribute("aria-expanded",String(opening));
    review.innerHTML=opening?'Close <span>−</span>':'Review <span>↗</span>';
    row.classList.toggle("expanded",opening);
   });
   list.appendChild(row);
  });
  count.textContent=records.length+" RECORD"+(records.length===1?"":"S");
  empty.hidden=records.length>0;
 }
 searchBox.addEventListener("input",draw);
 statusBox.addEventListener("change",draw);
 draw();
})();
