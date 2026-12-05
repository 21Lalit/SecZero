// Canonical preview inventory. Concrete products and scenario views share families.
const ROUTES = [];
function route(path,title,family,parent,access,phase,section,states,actions,dependency,nav="Parent page or gallery") {
  ROUTES.push({path,title,family,parent,access,phase,section,states,actions,dependency,nav});
}
const pub="public", own="customer-owner", run="run-owner", adminRole="admin";
const baseStates="default | loading | failure";
function storeRoute(path,title,family,parent,states,actions,dep,access=pub) {
  route(path,title,family,parent,access,4,"5.1 / 6",states,actions,dep);
}
storeRoute("/","Shop. Secure. Explore.","Home","",baseStates,"/shop | /security-center | /about","Published collections");
storeRoute("/shop","Shop all products","Collection","/","results | empty | loading | failure","/products/halo-one | /privacy-lab/microphone","Catalogue index");
for(const [slug,title] of Object.entries(CATEGORIES)) storeRoute("/shop/category/"+slug,title,"Collection","/shop","results | empty | loading | failure","/shop | product detail","Category records");
for(const p of PRODUCTS) storeRoute("/products/"+p.slug,p.name,"Product","/shop/category/"+p.category,"in stock | out of stock | gallery | quantity | added","/cart | /security-center/controls/checkout","Product, stock and media records");
storeRoute("/cart","Your bag","Cart","/shop","populated | empty | remove | quantity","/checkout | /shop","Cart ownership and line items");
storeRoute("/checkout","Mock checkout","Checkout","/cart","address | review | validation | loading | failure | empty","/checkout/confirmation | /privacy-lab/location","Owned address and authoritative order calculation",own);
storeRoute("/checkout/confirmation","Order confirmation","Confirmation","/checkout","sample order | completed mock order","/account/orders | /shop","Order reference and snapshot",own);
for(const [path,title] of [["/about","About the creator"],["/privacy","Privacy notice"],["/cookies","Cookie preferences"],["/404","Page unavailable"],["/error","Something went wrong"]]) route(path,title,"Editorial","/",pub,3,"5.1 / 6.7 / 9","default | recovery","/shop | /cookies","Owner-approved copy or error boundary");
for(const [slug,title] of [["sign-in","Sign in"],["sign-up","Create a demo account"],["sign-out","Sign out"]]) route("/auth/"+slug,title,"Identity","/",slug==="sign-out"?own:pub,4,"5.2 / 7","default | validation | invalid credentials | loading | expired | cancel","/account | /account/profile","Provider session");
for(const [path,title] of Object.entries({...ACCOUNT,"/account/orders/SZ-1042":"Order SZ-1042"}).filter(([p])=>p.startsWith("/account"))) route(path,title,"Account",path==="/account"?"/":path.includes("/orders/")?"/account/orders":"/account",own,4,"5.2 / 6.6 / 7","populated | incomplete | empty | denied | expired | failure | confirmation","Account menu | related feature | security explanation","Owner-scoped profile, addresses, orders and consent");
route("/security-center","Security Center","Education hub","/",pub,6,"5.3 / 10",baseStates,"/security-center/tour | control detail","Reviewed feature/control mappings");
route("/security-center/tour","Guided tour","Tour","/security-center",pub,6,"10.3","first | intermediate | last | skipped | replay","Back | Next | Skip | scenario","Tour content");
for(const c of CONTROLS) route("/security-center/controls/"+c.slug,c.title,"Control","/security-center",pub,6,"5.3 / 10.1","planned | safe verification | related scenario","/attack-lab/scenarios/"+c.scenario,"Control reference and future verification evidence");
route("/privacy-lab","Privacy & Exposure Lab","Privacy hub","/",pub,7,"5.4 / 8 / 12",baseStates,"Experiment | inspector | timeline","Consent-aware services");
for(const [slug,e] of Object.entries(EXPERIMENTS)) route("/privacy-lab/"+slug,e[0],"Experiment","/privacy-lab",pub,7,"8 / 12","not requested | prompt | granted | denied | unsupported | unknown | active | stopped | receipt | expired | deleted","Continue | Stop | "+e[3]+" | /privacy-lab/server-exposure","Contextual browser capability and explicit test-transfer service");
for(const [slug,title] of [["cookies","Cookie inspector"],["permissions","Permission center"],["server-exposure","Server exposure inspector"],["timeline","Digital footprint timeline"],["checklist","Privacy remediation checklist"]]) route("/privacy-lab/"+slug,title,"Inspector","/privacy-lab",pub,slug==="server-exposure"?8:7,"5.4 / 9 / 12–14","sample | unknown | redacted | empty | deleted","/cookies | /privacy-lab | experiment","Sanitized session metadata and consent events");
route("/attack-lab","Attack Lab","Scenario hub","/",pub,7,"5.5 / 11",baseStates,"Category | scenario detail","Published scenario catalogue");
for(const [slug,title] of Object.entries(GROUPS)) route("/attack-lab/"+slug,title,"Scenario category","/attack-lab",pub,7,"11.2",baseStates,"Scenario detail","Category index");
route("/lab/impact","Impact Explorer","Impact hub","/attack-lab",pub,8,"5.6 / 13",baseStates,"Scenario impact","Published sample cases");
for(const s of SCENARIOS) {
  const start="/attack-lab/scenarios/"+s.slug, result="/lab/results/demo-"+s.slug, impact="/lab/impact/"+s.slug, remedy="/lab/remediation/"+s.slug, retest="/lab/retest/"+s.slug;
  route(start,s.title,"Scenario","/attack-lab/"+s.group,pub,7,"11.3","brief | synthetic result",result,"Scenario fixture");
  for(const [path,title,family,parent,next] of [[result,"Result","Result",start,impact],[impact,"Impact","Impact",result,remedy],["/lab/report/"+s.slug,"Incident report","Report",impact,remedy],[remedy,"Remediation","Remediation",impact,retest],[retest,"Protected retest","Retest",remedy,s.back]]) route(path,title+" · "+s.title,family,parent,run,8,"5.6 / 13 / 14","fictional evidence | expected outcome | denied | failure",next,"Run ownership and sanitized evidence");
}
for(const [slug,[title]] of Object.entries(ADMINS)) route(slug==="overview"?"/admin":"/admin/"+slug,title,"Administration",slug==="overview"?"/gallery":"/admin",adminRole,9,"5.7 / 16","populated | loading | empty | failure | denied | confirm | audit","Admin section menu | record detail | audit","Trusted admin role; scoped store or event records","Explicit design gallery / synthetic role preview");
for(const [path,title] of [["/gallery","Design gallery"],["/style-guide","Component studio"]]) route(path,title,"Review","/",pub,1,"19 / 22","default | interactive examples","All page families","None · review only");
const byPath = Object.fromEntries(ROUTES.map(r=>[r.path,r]));

