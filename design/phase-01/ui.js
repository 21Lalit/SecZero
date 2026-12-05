const $ = selector => document.querySelector(selector);
const state = {
 path:"/", view:"default", cart:{"halo-one":1}, order:null, quantity:1, image:0,
 category:"all", query:"", sort:"featured", page:1, tour:0, photo:"choose", savedPhoto:false,
 address:true, addressMode:"saved", signed:false, consent:null, permissions:{}, transfers:{}, resources:{},
 experimentStep:"intro", origin:"", clipMode:"", adminFilter:"All", adminSearch:"", adminRange:"All weeks", adminDetail:"", adminRecords:{}, audits:[], profile:"Demo Customer A", checklist:{}
};
const esc = value => String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const a = (path,label,cls="") => '<a class="'+cls+'" href="#'+esc(path)+'">'+esc(label)+'</a>';
const btn = (label,action,value="",cls="ghost",disabled=false) => '<button type="button" class="'+cls+'" data-act="'+esc(action)+'" data-val="'+esc(value)+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>';
const img = (asset,alt,cls="")=>'<img class="'+cls+'" src="assets/'+asset+'.svg" alt="'+esc(alt)+'">';
const tag=(label,tone="")=>'<span class="tag '+tone+'">'+esc(label)+'</span>';
const head=(over,title,lead="")=>'<div class="head"><p class="eyebrow">'+esc(over)+'</p><h1>'+esc(title)+'</h1>'+(lead?'<p class="lead">'+esc(lead)+'</p>':'')+'</div>';
const rows=items=>'<dl class="rows">'+items.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join("")+'</dl>';
const table=(headers,items)=>'<div class="tablewrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+items.map(row=>'<tr>'+row.map((v,i)=>'<td data-label="'+esc(headers[i])+'">'+v+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
const tile=(path,title,desc,meta="")=>'<a class="tile" href="#'+esc(path)+'">'+(meta?'<span class="eyebrow">'+esc(meta)+'</span>':'')+'<h3>'+esc(title)+'</h3><p class="sub">'+esc(desc)+'</p></a>';
const options=(list,selected)=>list.map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)===String(selected)?' selected':'')+'>'+esc(t)+'</option>').join("");
const select=(label,id,list,value)=>'<label>'+esc(label)+'<select id="'+id+'">'+options(list,value)+'</select></label>';
const wrap=html=>'<div class="wrap">'+html+'</div>';
const panel=(title,html)=>'<section class="panel"><h2>'+esc(title)+'</h2>'+html+'</section>';
const actions=(...items)=>'<div class="actions">'+items.join("")+'</div>';
const section=(title,over,html,more="")=>'<section class="section"><div class="section-head"><div><p class="eyebrow">'+esc(over)+'</p><h2>'+esc(title)+'</h2></div>'+more+'</div>'+html+'</section>';
const paths={search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',audio:'<path d="M3 15V12a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',wearables:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="m9 6 1-5h4l1 5m-6 12 1 5h4l1-5"/>',computing:'<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M7 21h10m-5-3v3"/>',"mobile-accessories":'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/>'};
const icon=id=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[id]+'</svg>';
const tool=(id,label,act,extra="")=>'<button class="icon '+(id==="menu"?"menu-toggle":"")+'" data-act="'+act+'" aria-label="'+esc(label)+'">'+icon(id)+extra+'</button>';
function navList(entries){return '<nav class="linklist" aria-label="Section pages">'+Object.entries(entries).map(([path,title])=>'<a href="#'+path+'"'+(path===state.path?' aria-current="page"':'')+'>'+esc(title)+'</a>').join("")+'</nav>'}
function shell(title,links,body){return '<div class="shell"><aside class="side"><h2>'+esc(title)+'</h2>'+navList(links)+'</aside><div><details class="mobile-side"><summary>'+esc(title)+' menu</summary>'+navList(links)+'</details>'+body+'</div></div>'}
function chrome(){
 const count=Object.values(state.cart).reduce((sum,q)=>sum+q,0);
 $("#top").innerHTML='<div class="nav"><a class="logo" href="#/" aria-label="SecZero home">'+img("wordmark","SecZero")+'</a><nav class="navlinks" aria-label="Primary">'+a("/shop","Shop")+a("/security-center","Security Center")+btn("Labs","labs","","bare")+a("/about","About")+'</nav><div class="tools">'+tool("search","Search products","search")+tool("user","Account menu","account-menu")+'<a class="icon" aria-label="Bag, '+count+' items" href="#/cart">'+icon("bag")+'<span class="count">'+count+'</span></a>'+tool("menu","Open navigation","menu")+'</div></div>';
 $("#footer").innerHTML=wrap('<div class="row">'+img("wordmark","SecZero","footer-logo")+'<span class="sub">Shop. Secure. Explore.</span></div><div class="row">'+[["/shop","Shop"],["/about","Creator & contact"],["/security-center","Security Center"],["/privacy-lab","Privacy Lab"],["/attack-lab","Attack Lab"],["/privacy","Privacy"],["/cookies","Cookie settings"],["/gallery","Design gallery"]].map(x=>a(...x)).join("")+'</div><p class="meta">Phase 1 design preview · Fictional products, prices and records. Session choices reset on reload.</p>');
}
function breadcrumb(r){const parent=byPath[r.parent];return '<nav class="crumb" aria-label="Breadcrumb">'+a("/","Home")+(parent&&parent.path!=="/"?' / '+a(parent.path,parent.title):'')+' / <span aria-current="page">'+esc(r.title)+'</span></nav>'}
function modal(title,content){const d=$("#dialog");d.innerHTML='<div class="stack"><div class="section-head"><h2 id="dialog-title">'+esc(title)+'</h2>'+btn("Close","close")+'</div>'+content+'</div>';if(!d.open)d.showModal()}
function closeModal(){if($("#dialog").open)$("#dialog").close()}
let noticeTimer;
function notify(message){$("#notice").textContent=message;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$("#notice").textContent="",3600)}
function go(path){closeModal();if(state.path===path){render();return}location.hash=path}
const handle={close:closeModal,menu:()=>modal("Explore SecZero",navList({"/shop":"Shop","/about":"About","/security-center":"Security Center","/privacy-lab":"Privacy & Exposure Lab","/attack-lab":"Attack Lab","/lab/impact":"Impact Explorer"})),labs:()=>modal("Explore the labs",navList({"/privacy-lab":"Privacy & Exposure Lab","/attack-lab":"Attack Lab","/lab/impact":"Impact Explorer"})),"account-menu":()=>modal("Demo account",navList({"/auth/sign-in":"Preview sign in","/auth/sign-up":"Preview registration","/account":"Account overview","/account/orders":"Order history"})),search:()=>modal("Search the collection",'<form id="search-form" class="stack"><label>Product name or category<input type="search" id="global-search" maxlength="60" autocomplete="off"></label><button class="btn">Show products</button></form>')};

