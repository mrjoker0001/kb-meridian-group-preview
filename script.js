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

/* V63 — local product management studio prototype; no persistence or upload */
(()=>{
 const list=document.getElementById("adminRecordList");
 if(!list)return;
 const records=[
  {id:"KM-001",name:"Wireless Accessories",category:"Electronics",status:"published",description:"Illustrative category record for mobile and connectivity accessories.",moq:"To be confirmed",leadTime:"To be confirmed",pricing:"quote",origin:"Not confirmed",note:"Illustrative category record"},
  {id:"KM-002",name:"Smart Home Essentials",category:"Electronics",status:"draft",description:"Sample category for selected smart-home products.",moq:"To be confirmed",leadTime:"To be confirmed",pricing:"quote",origin:"Not confirmed",note:"Specifications awaiting review"},
  {id:"KM-003",name:"Kitchen & Dining",category:"Home & Living",status:"published",description:"Illustrative category for useful home and kitchen goods.",moq:"To be confirmed",leadTime:"To be confirmed",pricing:"quote",origin:"Not confirmed",note:"Illustrative category record"},
  {id:"KM-004",name:"Home Organisation",category:"Home & Living",status:"draft",description:"Sample category for storage and organisation products.",moq:"To be confirmed",leadTime:"To be confirmed",pricing:"quote",origin:"Not confirmed",note:"Image and dimensions not verified"},
  {id:"KM-005",name:"Textile & Garment Supplies",category:"Textile Supplies",status:"draft",description:"Illustrative category for garment-making accessories.",moq:"To be confirmed",leadTime:"To be confirmed",pricing:"quote",origin:"Not confirmed",note:"Supplier details not confirmed"},
  {id:"KM-006",name:"Fashion Accessories",category:"Fashion Accessories",status:"archived",description:"Sample category for fashion and apparel accessories.",moq:"To be confirmed",leadTime:"To be confirmed",pricing:"quote",origin:"Not confirmed",note:"Hidden from public catalogue"}
 ];
 let editingId=null;
 const categories=["Electronics","Home & Living","Textile Supplies","Fashion Accessories","Other"];
 let selectedImages=[];let imageUrls=[];
 const byId=id=>document.getElementById(id);
 const searchBox=byId("adminSearch"),statusBox=byId("adminStatus"),count=byId("adminCount"),empty=byId("adminEmpty");
 const form=byId("adminProductForm"),feedback=byId("adminEditorFeedback"),title=byId("productEditorTitle"),save=byId("adminSave");
 const categorySelect=byId("adminProductCategory"),categoryList=byId("adminCategoryList"),categoryForm=byId("adminCategoryForm"),categoryFeedback=byId("adminCategoryFeedback");
 const imageInput=byId("adminProductImages"),imagePreviews=byId("adminImagePreviews");
 function renderCategoryOptions(selected=""){
  categorySelect.innerHTML='<option value="">Choose category</option>'+categories.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
  if(selected&&categories.includes(selected))categorySelect.value=selected;
 }
 function renderCategories(){
  categoryList.innerHTML="";
  categories.forEach(category=>{
   const chip=document.createElement("span");chip.className="category-chip";
   const name=document.createElement("b");name.textContent=category;
   const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label","Remove "+category);
   remove.addEventListener("click",()=>{
    if(records.some(r=>r.category===category)){categoryFeedback.textContent="This category is assigned to a product record. Reassign those records before removing it.";return;}
    if(categories.length===1){categoryFeedback.textContent="Keep at least one category in the catalogue.";return;}
    categories=categories.filter(c=>c!==category);renderCategoryOptions();renderCategories();addActivity("Category removed",category+" removed from the local list");categoryFeedback.textContent=category+" removed from this local demo.";
   });
   chip.append(name,remove);categoryList.appendChild(chip);
  });
  byId("adminCategoryCount").textContent=categories.length+" CATEGOR"+(categories.length===1?"Y":"IES");
 }
 function clearImagePreviews(){
  imageUrls.forEach(url=>URL.revokeObjectURL(url));imageUrls=[];selectedImages=[];
  imagePreviews.innerHTML='<div class="image-empty-state">IMAGE PREVIEW<br><small>No images selected</small></div>';
  imageInput.value="";
 }
 function showImagePreviews(files){
  clearImagePreviews();
  const chosen=Array.from(files).filter(file=>file.type.startsWith("image/")).slice(0,5);
  if(!chosen.length)return;
  selectedImages=chosen;imagePreviews.innerHTML="";
  chosen.forEach((file,index)=>{
   const url=URL.createObjectURL(file);imageUrls.push(url);
   const figure=document.createElement("figure");figure.className="image-preview-tile";
   const img=document.createElement("img");img.src=url;img.alt="Local preview "+(index+1)+" — "+file.name;
   const caption=document.createElement("figcaption");caption.textContent=(index===0?"COVER · ":"IMAGE "+(index+1)+" · ")+file.name;
   figure.append(img,caption);imagePreviews.appendChild(figure);
  });
  if(files.length>5)feedback.textContent="Only the first five selected images are shown in this local preview.";
 }
 imageInput.addEventListener("change",()=>showImagePreviews(imageInput.files));
 categoryForm.addEventListener("submit",event=>{
  event.preventDefault();const input=byId("adminNewCategory"),name=input.value.trim();
  if(!name)return;
  if(categories.some(c=>c.toLowerCase()===name.toLowerCase())){categoryFeedback.textContent="That category already exists.";return;}
  categories.push(name);renderCategoryOptions(name);renderCategories();addActivity("Category added",name+" added to the local list");input.value="";categoryFeedback.textContent=name+" added to the local category list.";
 });
 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const slugId=()=> "KM-"+String(Math.max(6,...records.map(r=>Number(r.id.split("-")[1])||0))+1).padStart(3,"0");
 const activity=[{label:"Workspace opened",detail:"Sample catalogue overview loaded",time:"Just now"},{label:"Category review",detail:"Five illustrative categories available",time:"Session start"},{label:"Catalogue check",detail:"Six sample records loaded",time:"Session start"}];
 function addActivity(label,detail){activity.unshift({label,detail,time:"Just now"});activity.splice(8);}
 function renderOverview(){
  const grouped=categories.map(category=>({category,total:records.filter(r=>r.category===category).length})).filter(item=>item.total>0).sort((a,b)=>b.total-a.total||a.category.localeCompare(b.category));
  const max=Math.max(1,...grouped.map(item=>item.total));
  byId("adminCategoryAnalytics").innerHTML=grouped.length?grouped.map(item=>'<div class="category-analytics-row"><span>'+esc(item.category)+'</span><div class="analytics-track"><i style="width:'+Math.round(item.total/max*100)+'%"></i></div><b>'+item.total+'</b></div>').join(""):'<p class="overview-empty">No category records yet.</p>';
  const complete=records.filter(r=>[r.description,r.moq,r.leadTime,r.origin].every(v=>v&&v.trim()&&!/to be confirmed|not confirmed/i.test(v))).length;
  const percent=records.length?Math.round(complete/records.length*100):0;
  byId("adminReadinessLabel").textContent=percent+"% COMPLETE";byId("adminReadinessBar").style.width=percent+"%";
  byId("adminReadinessText").textContent=complete+" of "+records.length+" records have description, MOQ, lead time and origin details filled with confirmed values in this demo.";
  const alerts=records.map(record=>{const missing=[];if(!record.description||!record.description.trim())missing.push("description");if(!record.moq||/to be confirmed/i.test(record.moq))missing.push("MOQ");if(!record.leadTime||/to be confirmed/i.test(record.leadTime))missing.push("lead time");if(!record.origin||/not confirmed/i.test(record.origin))missing.push("origin");return{record,missing};}).filter(item=>item.missing.length);
  byId("adminAlertCount").textContent=alerts.length+" FLAGS";
  byId("adminIncompleteAlerts").innerHTML=alerts.length?alerts.slice(0,5).map(item=>'<div class="incomplete-alert"><span class="alert-mark">!</span><div><b>'+esc(item.record.name)+'</b><small>Missing or unconfirmed: '+esc(item.missing.join(", "))+'</small></div><span class="alert-status">'+item.missing.length+' ITEMS</span></div>').join(""):'<p class="overview-empty">No incomplete sample records detected.</p>';
  byId("adminActivityTimeline").innerHTML=activity.slice(0,6).map(item=>'<li><i></i><div><b>'+esc(item.label)+'</b><small>'+esc(item.detail)+'</small></div><time>'+esc(item.time)+'</time></li>').join("");
 }
 function updateStats(){
  byId("adminTotal").textContent=records.length;byId("adminPublished").textContent=records.filter(r=>r.status==="published").length;
  byId("adminDrafts").textContent=records.filter(r=>r.status==="draft").length;byId("adminArchived").textContent=records.filter(r=>r.status==="archived").length;
  renderOverview();
 }
 function draw(){
  const q=searchBox.value.trim().toLowerCase(),status=statusBox.value;
  const visible=records.filter(r=>(status==="all"||r.status===status)&&[r.id,r.name,r.category,r.description,r.origin].join(" ").toLowerCase().includes(q));
  list.querySelectorAll(".admin-record:not(.admin-record-header)").forEach(row=>row.remove());
  visible.forEach(record=>{
   const row=document.createElement("div");row.className="admin-record";
   const statusActions=record.status==="draft"?'<button type="button" data-action="publish">Publish</button>':record.status==="published"?'<button type="button" data-action="archive">Archive</button>':'<button type="button" data-action="restore">Restore</button>';
   row.innerHTML='<span class="admin-product-cell"><b>'+esc(record.name)+'</b><small>'+esc(record.id)+' · DEMO RECORD</small></span><span class="admin-category-cell">'+esc(record.category)+'</span><span><i class="admin-status status-'+record.status+'">'+record.status+'</i></span><span class="admin-row-actions"><button class="admin-review-btn" type="button" data-action="edit" aria-label="Edit '+esc(record.name)+'">Edit</button><button class="admin-review-btn" type="button" data-action="details" aria-expanded="false">Details</button></span><div class="admin-record-detail" hidden><b>Product specifications</b><p>'+esc(record.description)+'</p><p>MOQ: '+esc(record.moq||"To be confirmed")+' · Lead time: '+esc(record.leadTime||"To be confirmed")+'</p><p>Pricing: '+esc(record.pricing)+' · Origin: '+esc(record.origin||"Not confirmed")+'</p><div class="admin-status-actions">'+statusActions+'</div><small>All values are demo data and require verification before real publication.</small></div>';
   row.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{
    const action=button.dataset.action;
    if(action==="edit"){loadForEdit(record);return;}
    if(action==="details"){const detail=row.querySelector(".admin-record-detail");detail.hidden=!detail.hidden;button.setAttribute("aria-expanded",String(!detail.hidden));return;}
    if(action==="publish"){record.status="published";record.note="Demo record marked published locally.";addActivity("Record published",record.name+" moved to published status");}
    if(action==="archive"){record.status="archived";record.note="Demo record archived locally.";addActivity("Record archived",record.name+" moved to archived status");}
    if(action==="restore"){record.status="draft";record.note="Demo record restored to draft locally.";addActivity("Record restored",record.name+" returned to draft status");}
    draw();updateStats();
   }));
   list.appendChild(row);
  });
  count.textContent=visible.length+" RECORD"+(visible.length===1?"":"S");
  empty.hidden=visible.length>0;
  updateStats();
 }
 function resetEditor(){
  editingId=null;form.reset();clearImagePreviews();byId("adminRecordId").value="";
  title.textContent="Create a product record";save.innerHTML='Save as draft <span>↗</span>';
  feedback.textContent="Demo only — records exist in this browser session and reset when the page reloads.";
 }
 function loadForEdit(record){
  editingId=record.id;byId("adminRecordId").value=record.id;
  byId("adminProductName").value=record.name;renderCategoryOptions(record.category);
  byId("adminProductDescription").value=record.description;byId("adminProductMoq").value=record.moq;
  byId("adminProductLead").value=record.leadTime;byId("adminProductPricing").value=record.pricing;
  byId("adminProductOrigin").value=record.origin;
  title.textContent="Edit "+record.name;save.innerHTML='Update record <span>↗</span>';
  feedback.textContent="Editing "+record.id+". Saving updates this local demo record only.";
  byId("adminProductName").focus();byId("adminProductEditor").scrollIntoView({behavior:"smooth",block:"center"});
 }
 form.addEventListener("submit",event=>{
  event.preventDefault();if(!form.reportValidity())return;
  const data=new FormData(form),name=String(data.get("name")).trim();
  const duplicate=records.some(r=>r.name.toLowerCase()===name.toLowerCase()&&r.id!==editingId);
  if(duplicate){feedback.textContent="A demo record with this product name already exists. Choose a distinct name.";byId("adminProductName").focus();return;}
  const item={id:editingId||slugId(),name,category:String(data.get("category")),description:String(data.get("description")).trim(),moq:String(data.get("moq")).trim()||"To be confirmed",leadTime:String(data.get("leadTime")).trim()||"To be confirmed",pricing:String(data.get("pricing")),origin:String(data.get("origin")).trim()||"Not confirmed",status:"draft",note:"Created in the local V63 demonstration."};
  if(editingId){const index=records.findIndex(r=>r.id===editingId);if(index>=0){item.status=records[index].status;records[index]=item;addActivity("Product updated",name+" details updated locally");}}
  else{records.unshift(item);addActivity("Product created",name+" added as a draft");}
  feedback.textContent=editingId?"Record updated locally.":"Product added as a draft in this session.";
  resetEditor();searchBox.value="";statusBox.value="all";draw();
 });
 byId("adminReset").addEventListener("click",()=>{resetEditor();});
 searchBox.addEventListener("input",draw);statusBox.addEventListener("change",draw);
 renderCategoryOptions();renderCategories();draw();
})();

/* V66 — local enquiry inbox prototype. All records below are fictional sample data. */
(()=>{
 const host=document.getElementById("enquiryList");
 if(!host)return;
 const requests=[
  {id:"ENQ-2601",name:"Alex Morgan",email:"alex.morgan@example.com",company:"Northstar Retail (sample)",product:"Wireless Accessories",quantity:"1,000 pieces",country:"United Arab Emirates",date:"28 Dec 2026",status:"new",message:"Please share available specifications, packaging options and indicative wholesale terms for a mixed accessory order.",note:""},
  {id:"ENQ-2602",name:"Sara Khan",email:"sara.khan@example.com",company:"Cedar & Co. (sample)",product:"Kitchen & Dining",quantity:"500 sets",country:"Pakistan",date:"27 Dec 2026",status:"reviewing",message:"We are exploring a recurring order. Please clarify available materials, carton quantity and sample process.",note:"Confirm exact item details before any supplier discussion."},
  {id:"ENQ-2603",name:"Daniel Lee",email:"daniel.lee@example.com",company:"Harbour Goods (sample)",product:"Textile & Garment Supplies",quantity:"2,500 units",country:"United Kingdom",date:"26 Dec 2026",status:"replied",message:"Could you advise whether custom packaging and inspection can be discussed for this category?",note:"Demo reply status only; no email was sent."}
 ];
 const byId=id=>document.getElementById(id);
 const search=byId("enquirySearch"),filter=byId("enquiryFilter"),detail=byId("enquiryDetail"),empty=byId("enquiryEmpty"),resultCount=byId("enquiryResultCount");
 let selectedId=requests[0].id;
 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const label=status=>({new:"New",reviewing:"In review",replied:"Replied",closed:"Closed"}[status]||status);
 function updateMetrics(){
  for(const status of ["new","reviewing","replied","closed"])byId("enquiry"+({new:"New",reviewing:"Review",replied:"Replied",closed:"Closed"}[status])+"Count").textContent=requests.filter(item=>item.status===status).length;
 }
 function renderDetail(){
  const item=requests.find(entry=>entry.id===selectedId);
  if(!item){detail.innerHTML='<div class="enquiry-detail-empty"><span>✉</span><b>Select an enquiry</b><p>Choose a request from the inbox to review its details.</p></div>';return;}
  detail.innerHTML='<div class="enquiry-detail-head"><div><span class="editor-kicker">REQUEST '+esc(item.id)+'</span><h5>'+esc(item.name)+'</h5><p>'+esc(item.company)+'</p></div><span class="enquiry-status status-'+esc(item.status)+'">'+esc(label(item.status))+'</span></div>'+
   '<div class="enquiry-contact-grid"><div><small>EMAIL · SAMPLE</small><b>'+esc(item.email)+'</b></div><div><small>RECEIVED</small><b>'+esc(item.date)+'</b></div><div><small>PRODUCT / ITEM</small><b>'+esc(item.product)+'</b></div><div><small>ESTIMATED QUANTITY</small><b>'+esc(item.quantity)+'</b></div><div><small>DESTINATION</small><b>'+esc(item.country)+'</b></div></div>'+
   '<div class="enquiry-message"><span>MESSAGE</span><p>'+esc(item.message)+'</p></div>'+
   '<label class="enquiry-status-field">Update request status<select id="enquiryDetailStatus"><option value="new">New</option><option value="reviewing">In review</option><option value="replied">Replied</option><option value="closed">Closed</option></select></label>'+
   '<label class="enquiry-note-field">Internal follow-up note<textarea id="enquiryInternalNote" rows="3" maxlength="500" placeholder="Add a private demo note…">'+esc(item.note)+'</textarea></label>'+
   '<div class="enquiry-detail-actions"><button type="button" class="enquiry-save-btn" id="enquirySave">Save local update <span>↗</span></button></div><p class="enquiry-feedback" id="enquiryFeedback" role="status">Demo changes stay in this browser session only.</p>';
  byId("enquiryDetailStatus").value=item.status;
  byId("enquirySave").addEventListener("click",()=>{
   item.status=byId("enquiryDetailStatus").value;item.note=byId("enquiryInternalNote").value.trim();
   renderList();updateMetrics();renderDetail();
   const feedback=byId("enquiryFeedback");if(feedback)feedback.textContent="Local demo update saved for "+item.id+".";
  });
 }
 function renderList(){
  const q=search.value.trim().toLowerCase(),status=filter.value;
  const visible=requests.filter(item=>(status==="all"||item.status===status)&&[item.id,item.name,item.company,item.product,item.country,item.message].join(" ").toLowerCase().includes(q));
  host.innerHTML=visible.map(item=>'<button type="button" class="enquiry-list-item '+(item.id===selectedId?"selected":"")+'" data-id="'+esc(item.id)+'"><span class="enquiry-list-top"><b>'+esc(item.name)+'</b><i class="enquiry-status status-'+esc(item.status)+'">'+esc(label(item.status))+'</i></span><strong>'+esc(item.product)+'</strong><span class="enquiry-list-meta">'+esc(item.quantity)+' · '+esc(item.country)+'</span><small>'+esc(item.id)+' · '+esc(item.date)+'</small></button>').join("");
  host.querySelectorAll("[data-id]").forEach(button=>button.addEventListener("click",()=>{selectedId=button.dataset.id;renderList();renderDetail();}));
  resultCount.textContent=visible.length+" sample request"+(visible.length===1?"":"s");
  empty.hidden=visible.length>0;
  if(!visible.some(item=>item.id===selectedId)&&visible.length)selectedId=visible[0].id;
  if(!visible.length)selectedId=null;
  renderDetail();
 }
 search.addEventListener("input",renderList);filter.addEventListener("change",renderList);
 updateMetrics();renderList();
})();
