function gallery(){const families=[...new Set(ROUTES.map(r=>r.family))];return head("Phase 1 · design review","Design gallery","Open any screen with fictional data. Use Design states below each page to inspect recovery and access boundaries.")+'<div class="stack">'+a("/style-guide","Open component studio","btn")+families.map(f=>'<details><summary>'+esc(f==="Administration"?"Synthetic administrator preview":f)+' · '+ROUTES.filter(r=>r.family===f).length+'</summary>'+navList(Object.fromEntries(ROUTES.filter(r=>r.family===f).map(r=>[r.path,r.title])))+'</details>').join("")+'</div>'}
function studio(){return head("Design system","Component studio","Inspect common patterns in their consumer screens.")+'<div class="split">'+panel("Actions & feedback",actions(btn("Show toast","toast","","btn"),btn("Open confirmation","example-confirm"),btn("Unavailable","toast","","ghost",true))+actions(tag("Planned"),tag("Protected · simulated","good"),tag("Needs attention","warn"),tag("Denied","bad"))+'<details><summary>Loading and empty states</summary><div class="skeleton"></div><p>No items match the demo filter.</p></details>')+panel("Pattern examples",navList({"/products/halo-one":"Product gallery and price","/shop":"Filter drawer","/account/photo":"Photo review","/privacy-lab/camera":"Permission and lifecycle","/lab/impact/idor":"Incident evidence","/cookies":"Consent preferences","/gallery":"Dashboard examples in gallery"}))+'</div>'+section("Product card","Store components",cards(PRODUCTS.slice(0,2)))}
function editorial(r){switch(r.path){
 case "/about":return head("SecZero portfolio","About the creator","SecZero connects a fictional electronics store with lessons about the information a store handles.")+'<div class="split">'+panel("Creator introduction",'<p>[Owner introduction pending]</p><p>Skills and interests · [owner-approved skills pending]</p><p>Contact and social profiles · [owner links pending]</p>')+panel("Selected work",'<h3>SecZero</h3><p>Explore the design of a mock purchase, its privacy choices and the controls that will protect it.</p><p>Additional projects · [owner selection pending]</p>'+a("/security-center","Visit Security Center"))+'</div>'+section("Support demonstration","Optional preview",actions(a("/privacy-lab/screen-sharing","Preview screen sharing"),btn("Use a sample text description","support-text")));
 case "/privacy":return head("Draft policy · owner review pending","Privacy notice","This local prototype uses authored records and keeps selections in page memory.")+panel("How data moves",rows([["In this prototype","Nothing submitted or retained on a server"],["On reload","Demo selections reset"],["Future test receipt","Proposed 10-minute retention"],["Profile photo","Proposed retention until replacement or deletion"],["Policy contact","Owner contact pending"]])+a("/cookies","Review preferences")+a("/privacy-lab/server-exposure","Inspect the sample lifecycle"));
 case "/cookies":return cookiePreferences();
 default:return head("Store recovery",r.path==="/404"?"Page unavailable":"Something went wrong","Return to a known page to continue the preview.")+actions(a("/","Return home","btn"),a("/shop","Browse products","ghost"))}}
const extraViews={Collection:["Empty"],Checkout:["Validation error"],Identity:["Validation error","Invalid credentials","Expired session"],Account:["Empty","Incomplete profile","Expired session","Denied","Validation error"],Administration:["Empty","Denied"],Result:["Denied"],Impact:["Denied"],Report:["Denied"],Remediation:["Denied"],Retest:["Denied"]};
function sampleViews(r){
 const views=["Default","Loading","Failure"];
 if(r.family==="Account"){
  views.push("Expired session","Denied");
  if(["/account/orders","/account/addresses"].includes(r.path))views.push("Empty");
  if(["/account","/account/profile"].includes(r.path))views.push("Incomplete profile");
  if(r.path==="/account/profile")views.push("Validation error");
  return views;
 }
 if(r.family==="Identity"&&r.path==="/auth/sign-out")return [...views,"Expired session"];
 return [...views,...(extraViews[r.family]||[])];
}
function stateExample(r){
 const v=state.view,help={"Failure":"The sample could not be loaded. Retry to return to the same screen.","Loading":"Preparing the fictional "+r.title.toLowerCase()+" record.","Denied":"Access requires the appropriate owner or administrator. The future server must enforce this decision.","Empty":r.path==="/account/orders"?"You have no demo orders.":r.path==="/account/addresses"?"No saved addresses.":"No matching records in this view.","Incomplete profile":"Your optional profile details are incomplete.","Validation error":r.family==="Checkout"?"Choose a sample delivery address before placing an order.":r.family==="Identity"?"Choose the supplied demo identity to continue.":"Choose a valid sample value.","Expired session":"Your demo session has expired.","Invalid credentials":"The sign-in details could not be verified."};
 const invalid=v==="Validation error",field=r.family==="Checkout"?"Delivery address":r.family==="Identity"?"Demo identity":"Profile selection";
 const correction=invalid?'<label>'+field+'<select id="correct-fixture" aria-invalid="true" aria-describedby="example-message"><option value="">Select a sample</option><option value="sample">Use supplied fixture</option></select></label>':"";
 return head("Design state preview",r.title,v)+(r.path.startsWith("/lab/")?tag("SIMULATED SECURITY INCIDENT","bad"):"")+panel(v,(v==="Loading"?'<div class="skeleton"></div>':'')+correction+'<p id="example-message" class="callout '+(["Validation error","Failure","Denied","Invalid credentials"].includes(v)?"bad":"")+'" role="status">'+esc(help[v])+'</p>'+actions(btn(v==="Failure"?"Retry preview":"Return to default","default","","btn"),v==="Expired session"?a("/auth/sign-in","Preview sign in"):v==="Denied"?a("/","Leave restricted view"):v==="Incomplete profile"?a("/account/profile","Complete profile"):v==="Empty"&&r.path==="/account/orders"?a("/shop","Browse the store"):""))}
function pageBody(r){
 if(state.view!=="default")return stateExample(r);
 switch(r.family){
 case "Home":return home();case "Collection":return collection(r);case "Product":return product(PRODUCTS.find(p=>p.slug===slugNow()));case "Cart":return cart();case "Checkout":return checkout();case "Confirmation":return confirmation();case "Identity":return identity(r);case "Account":return account(r);case "Editorial":return editorial(r);
 case "Education hub":return securityHub();case "Tour":return tour();case "Control":return control(CONTROLS.find(c=>c.slug===slugNow()));
 case "Privacy hub":return privacyHub();case "Experiment":return experiment(slugNow());case "Inspector":return head("Privacy & Exposure Lab",r.title,"Fictional evidence and privacy settings.")+'<div class="stack">'+inspector(slugNow())+'</div>';
 case "Scenario hub":case "Scenario category":return labHub(r);case "Impact hub":return impactHub();case "Scenario":return scenario(SCENARIOS.find(s=>s.slug===slugNow()));
 case "Result":case "Impact":case "Remediation":case "Retest":case "Report":return caseView(r,SCENARIOS.find(s=>s.slug===slugNow().replace(/^demo-/,"")));
 case "Administration":return adminPage(r);case "Review":return r.path==="/gallery"?gallery():studio()+studioTabs();
 }}
function render(){
 const prev=document.activeElement,hadFocus=$("#content").contains(prev),r=byPath[state.path]||byPath["/404"];
 const act=prev?.dataset.act,val=prev?.dataset.val,id=prev?.id;
 document.title=r.title+" · SecZero";chrome();
 $("#content").innerHTML=wrap((r.path!=="/"?breadcrumb(r):"")+pageBody(r)+'<details class="statebar"><summary>Design states</summary>'+select("Preview a screen state","preview-state",pairs(sampleViews(r)),state.view==="default"?"Default":state.view)+'</details>');
 if(r.family==="Product"){
  const p=PRODUCTS.find(item=>item.slug===slugNow());
  const art=$("#content .detail .art");
  if(art&&state.image===1&&p.art!=="halo"){art.classList.add("crop");art.querySelector("img").alt="Close view of the "+p.finish+" finish on "+p.name}
  document.querySelectorAll('[data-act="product-image"]').forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.val)===state.image)));
 }
 for(const navLink of document.querySelectorAll(".navlinks a"))if(navLink.hash==="#"+state.path)navLink.setAttribute("aria-current","page");
 if(hadFocus){const match=id?document.getElementById(id):[...document.querySelectorAll("#content [data-act]")].find(b=>b.dataset.act===act&&b.dataset.val===val);(match||$("#content")).focus({preventScroll:true})}
}
function changeRoute(){
 closeModal();const previous=state.path;state.path=location.hash.slice(1)||"/";if(!byPath[state.path])state.path="/404";
 if(previous.startsWith("/privacy-lab/"))state.resources[previous.split("/").pop()]=false;
 if(state.path!=="/privacy-lab/camera")state.origin="";
 state.view="default";state.experimentStep="intro";state.quantity=1;state.image=0;state.tour=0;state.page=1;render();window.scrollTo(0,0);$("#content").focus({preventScroll:true});
}
Object.assign(handle,{default:()=>{state.view="default";render()},toast:()=>notify("Sample action completed"),"example-confirm":()=>modal("Confirm example change?",actions(btn("Cancel","close"),btn("Confirm sample","example-done","","btn"))),"example-done":()=>{closeModal();notify("Example confirmed")},"support-text":()=>modal("Sample support description",'<p>“My sample dock does not appear in the fictional setup.” This example requires no screen access.</p>')});
document.addEventListener("click",event=>{
 const skip=event.target.closest(".skip");if(skip){event.preventDefault();$("#content").focus();return}
 const b=event.target.closest("[data-act]");if(b&&!b.disabled){handle[b.dataset.act]?.(b.dataset.val);return}
 const link=event.target.closest('a[href^="#/"]');if(link){closeModal();if(link.hash===location.hash)changeRoute()}
});
document.addEventListener("submit",event=>{
 event.preventDefault();const id=event.target.id;
 if(id==="search-form"||id==="collection-search"){state.query=$(id==="search-form"?"#global-search":"#query").value;if(id==="search-form")state.category="all";state.page=1;id==="search-form"?go("/shop"):render()}
 if(id==="events-filter"){state.adminFilter=$("#event-filter").value;state.adminSearch=$("#event-query").value;state.adminRange=$("#event-range").value;render()}
});
document.addEventListener("change",event=>{const t=event.target;switch(t.id){
 case "qty":state.quantity=Number(t.value);break;
 case "correct-fixture":state.view="default";render();notify("Sample selection accepted");break;
 case "address-mode":state.addressMode=t.value;render();break;case "demo-city":state.demoCity=t.value;break;
 case "profile-name":state.profile=t.value;notify("Demo profile updated");break;
 case "analytics-range":state.adminRange=t.value;render();break;
 case "preview-state":state.view=t.value==="Default"?"default":t.value;render();$("#content").focus();$("#content").scrollIntoView();break;
 }if(t.dataset.check!==undefined)state.checklist[t.dataset.check]=t.checked});
function studioTabs(){
 const choices=["Typography","Surfaces","Focus"];
 const notes=["Use the native system family. Prices and metrics use tabular numerals.","Use white for reading, off-white for grouped content and lavender for the product stage.","A three-pixel blue outline with an offset identifies the focused control."];
 const i=state.studioTab||0;
 return panel("Design tokens",'<div role="tablist" aria-label="Design tokens" class="pills">'+choices.map((label,n)=>'<button class="pill" id="token-tab-'+n+'" role="tab" aria-selected="'+(i===n)+'" aria-controls="token-panel" tabindex="'+(i===n?'0':'-1')+'" data-act="tab" data-val="'+n+'">'+label+'</button>').join("")+'</div><div id="token-panel" role="tabpanel" tabindex="0" aria-labelledby="token-tab-'+i+'">'+notes[i]+'</div>');
}
handle.tab=v=>{state.studioTab=Number(v);render();$("#token-tab-"+v).focus()};
document.addEventListener("keydown",e=>{if(e.target.getAttribute("role")!=="tab")return;const i=Number(e.target.dataset.val),next={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key];if(next!==undefined){e.preventDefault();handle.tab(next)}});
window.addEventListener("hashchange",changeRoute);
state.path=byPath[location.hash.slice(1)]?location.hash.slice(1):location.hash?"/404":"/";
render();

