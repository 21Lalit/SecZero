// Run from the repository root. Only CSV inventories and check evidence are regenerated.
const fs=require("node:fs"),vm=require("node:vm"),crypto=require("node:crypto"),path=require("node:path");
const design="design/phase-01/",docs="docs/phase-01/",ev=docs+"evidence/";
const read=p=>fs.readFileSync(p,"utf8"),write=(p,data)=>fs.writeFileSync(p,data+"\n");
const csv=rows=>rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
const js=fs.readdirSync(design).filter(n=>n.endsWith(".js"));
for(const f of js)new vm.Script(read(design+f),{filename:f});
const ctx=vm.createContext({});
for(const f of ["catalog","learning","registry"])vm.runInContext(read(design+f+".js"),ctx);
const {routes,groups,scenarios,controls}=vm.runInContext("({routes:ROUTES,groups:GROUPS,scenarios:SCENARIOS,controls:CONTROLS})",ctx);
const optional=[["/account/learning","Learning progress","customer-owner",9,"5.2 / 16.4"],["/admin/learning","Learning dashboard","admin",9,"5.7 / 16.4"],["/products/[slug]#reviews","Customer reviews","public",4,"6.3"],["/auth/recover","Account recovery","public",4,"7"],["/auth/verify","Provider verification","public",4,"7"]];
const inventory=[["route","page_title","parent","access_class","navigation_entry","page_template","scope","required_states","actions_destinations","future_dependency","preview","blueprint_section","implementation_phase"]];
for(const r of routes)inventory.push([r.path,r.title,r.parent||"Root",r.access,r.nav,r.family,r.family==="Review"?"Review tool":"Required",r.states,r.actions,r.dependency,"design/phase-01/index.html#"+r.path,r.section,r.phase]);
for(const [p,t,access,phase,section] of optional)inventory.push([p,t,p.substring(0,p.lastIndexOf("/")),access,"Deferred","Future concept","Optional / deferred","Pending owner or provider selection","None approved","Owner approval or provider configuration","No preview approved",section,phase]);
write(docs+"route-inventory.csv",csv(inventory));
const trace=[["requirement","source","design_decision_or_deliverable","route_component_document","verification_evidence"]];
for(const r of routes)trace.push(["Page "+r.path,"Blueprint §"+r.section,r.title+" · "+r.states,r.family+" | "+r.path,"evidence/browser-checks.json"]);
for(const [p,t,,,section] of optional)trace.push([t,"Blueprint §"+section,"Optional / deferred",p,"scope-and-decisions.md"]);
const reqs=[
 ["G01 · brand","§2 / §19","Light shells, eight original SVGs, fluid native typography","brand-and-visual-direction.md","home-1440.png"],
 ["G02 · architecture","§5 / §22","Concrete fixtures grouped by canonical template","sitemap.md | route-inventory.csv","static-checks.json"],
 ["G03 · page design","§5–§16","Distinct templates and typed story fixtures","page-specifications.md","browser-checks.json"],
 ["G04 · journeys","§20","Five main journeys, purchase, preferences and six experiments","user-journeys.md","journey-checks.json"],
 ["G05 · accessibility","§19","Review keyboard, reading order, visual states and reflow","responsive-accessibility.md","browser-checks.json"],
 ["G06 · privacy and provenance","§8 / §9 / §12–14","Separate permission, activity, receipt and retention; fictional provenance","interaction-and-state-specs.md","journey-checks.json"],
 ["G07 · handoff","§17–19 / §22","Tokens, route responsibilities, asset replacements and access dependencies","phase-02-handoff.md","static-checks.json"],
 ["G08 · evidence","§21–22","Local browser inspection and artifact review","verification-report.md","browser-checks.json"],
 ["4.1 · tokens","§19","Colors, semantic pairings, sizing, scale, elevation and motion","design-tokens.json | design-system.md","static-checks.json"],
 ["4.2 · components","§19.1","Store, identity, account, education and admin component contracts","components.md | /style-guide","browser-checks.json"],
 ["5.1 · purchase","§6","Search, filter, sort, page, quantities, address and immutable mock summary","/shop | /cart | /checkout","journey-checks.json"],
 ["5.2 · identity","§7","Fixture sign-in and registration, field errors, photo choice and confirmation","/auth/sign-up | /account/photo","journey-checks.json"],
 ["5.3 · tour","§10","Back, Next, Skip, replay and ten control explanations","/security-center/tour | Control","journey-checks.json"],
 ["5.4 · consent","§8–9 / §12","Separate grant, usage, transfer and receipt; stop, fallback and deletion","Experiment | Inspector | /cookies","journey-checks.json"],
 ["5.5 · cases","§11–14","Seven groups, fifteen briefs, synthetic evidence, impact, report and retest","learning.js | Impact | Remediation","browser-checks.json"],
 ["5.6 · admin","§16","Synthetic admin role, CRUD drafts, metrics, filters, remediation and audit","/admin | Administration","journey-checks.json"],
 ["6 · interaction states","§19–21","Form and component states, access recovery, keyboard and cancel","interaction-and-state-specs.md","journey-checks.json"],
 ["7 · responsive evidence","§19.3–4","Seven viewport widths, text scale, semantic labels, visible focus and motion","responsive-accessibility.md","browser-checks.json"],
 ["8 · rights and privacy","§2 / §3 / §23","Local artwork and fixtures, owner content placeholders","content-and-assets.md","static-checks.json"],
 ["9–13 · delivery","§22–26","Local verification, evidence, Phase 2 inputs and phase boundary","acceptance-checklist.md | phase-02-handoff.md","static-checks.json"]
];
for(const [id,src,what,doc,file] of reqs)trace.push([id,src,what,doc,"evidence/"+file]);
const gates=[
 ["Source integrity","scope-and-decisions.md","static-checks.json"],["Brand in five shells","brand-and-visual-direction.md","home-1440.png"],["Inventory and optional scope","route-inventory.csv","browser-checks.json"],["Customer, privacy, security and admin journeys","user-journeys.md","journey-checks.json"],["Reusable patterns","components.md","browser-checks.json"],["Contextual permission boundaries","interaction-and-state-specs.md","journey-checks.json"],["Fiction and provenance labels","page-specifications.md","impact-permission-exposure-1440.png"],["Mock payment and fixtures","/checkout","checkout-1440.png"],["Responsive layouts","responsive-accessibility.md","browser-checks.json"],["Keyboard, contrast, motion and reflow","responsive-accessibility.md","browser-checks.json"],["Local links and assets","sitemap.md","journey-checks.json"],["Local-only scope and dependencies","scope-and-decisions.md","static-checks.json"],["Foundation handoff","phase-02-handoff.md","static-checks.json"]
];
gates.forEach(([what,doc,file],i)=>trace.push(["A"+String(i+1).padStart(2,"0"),"Owner §10 / blueprint §22",what,doc,"evidence/"+file]));
write(docs+"requirement-traceability.csv",csv(trace));
const sha=p=>crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex").toUpperCase();
const blueprint=sha("SecZero_Complete_Project_Blueprint.md"),expected="DBF98BA24FB75501DEC081F098F6288C47BC915FA13829B145B28ECB174BD122";
const sources=js.map(n=>read(design+n)).join("\n")+read(design+"index.html");
const forbidden=sources.match(/\b(?:fetch\s*\(|XMLHttpRequest|sendBeacon|getUserMedia|getDisplayMedia|getCurrentPosition|watchPosition|requestPermission|navigator\.clipboard|document\.cookie|localStorage|sessionStorage|indexedDB|WebSocket|FormData|type=["'](?:file|password))/gi)||[];
const tokens=JSON.parse(read(docs+"design-tokens.json")),c=tokens.color,css=read(design+"tokens.css");
function lum(hex){const vals=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return vals[0]*.2126+vals[1]*.7152+vals[2]*.0722}
const contrasts=[["ink","page"],["muted","subtle"],["ink","stage"],["info","stage"],["page","accent"],["page","hover"],["page","active"],["protected","goodSurface"],["warning","warnSurface"],["error","errorSurface"],["info","infoSurface"],["focus","stage"],["control","page"]].map(([fg,bg])=>{const l=[lum(c[fg]),lum(c[bg])].sort((a,b)=>b-a);return {fg,bg,ratio:+((l[0]+.05)/(l[1]+.05)).toFixed(2),minimum:["focus","control"].includes(fg)?3:4.5}});
const report={blueprint,blueprintMatchesSource:blueprint===expected,phases:(read("SecZero_Complete_Project_Blueprint.md").match(/^### Phase \d+ —/gm)||[]).length,routes:routes.length,required:routes.filter(r=>r.family!=="Review").length,reviewTools:2,optional:optional.length,groups:Object.keys(groups).length,scenarios:scenarios.length,controls:controls.length,jsSyntax:js,forbidden,contrasts,svg:fs.readdirSync(design+"assets"),tokenMismatches:Object.entries(tokens).flatMap(([g,items])=>Object.entries(items).filter(([k,v])=>!css.includes("--"+g+"-"+k+": "+v+";")).map(([k])=>g+"."+k))};
const requiredFiles=["README.md","scope-and-decisions.md","brand-and-visual-direction.md","design-tokens.json","design-system.md","sitemap.md","route-inventory.csv","navigation-and-access.md","page-specifications.md","user-journeys.md","interaction-and-state-specs.md","components.md","content-and-assets.md","responsive-accessibility.md","requirement-traceability.csv","acceptance-checklist.md","verification-report.md","phase-02-handoff.md"];
report.requiredDocuments=requiredFiles.length;
report.missingFiles=requiredFiles.filter(f=>!fs.existsSync(docs+f));
const routeSet=new Set(routes.map(r=>r.path)),brokenDocLinks=[];
let linkCount=0;
for(const name of requiredFiles.filter(f=>f.endsWith(".md")&&fs.existsSync(docs+f))){
 for(const match of read(docs+name).matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)){
  const [target,anchor]=match[1].split("#");linkCount++;
  if(!fs.existsSync(path.resolve(docs,target))||(anchor?.startsWith("/")&&!routeSet.has(anchor)))brokenDocLinks.push({name,target,anchor});
 }
}
report.documentationLinks=linkCount;report.brokenDocumentationLinks=brokenDocLinks;
if(report.missingFiles.length||brokenDocLinks.length)process.exitCode=1;
write(ev+"static-checks.json",JSON.stringify(report,null,2));console.log(JSON.stringify(report));
if(!report.blueprintMatchesSource||report.phases!==10||forbidden.length||contrasts.some(c=>c.ratio<c.minimum)||report.tokenMismatches.length||new Set(routes.map(r=>r.path)).size!==routes.length)process.exitCode=1;
