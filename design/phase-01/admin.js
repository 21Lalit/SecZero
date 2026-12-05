const adminNav=Object.fromEntries(ROUTES.filter(r=>r.family==="Administration").map(r=>[r.path,r.title]));
const events=[
 ["EV-014","Order ownership","High","Simulation","Cross-owner order shown","idor","Week 1"],
 ["EV-016","Checkout total","High","Simulation","Fixture total mismatch","price-manipulation","Week 2"],
 ["EV-019","Receipt approval","Medium","Simulation","Missing confirmation","permission-exposure","Week 2"],
 ["EV-021","Order read","Info","Server example","Owner allowed · fictional","idor","Week 1"]
];
const metric=(v,title,meaning)=>'<div class="panel"><span class="eyebrow">'+esc(title)+'</span><strong class="metric">'+esc(v)+'</strong><p class="meta">'+esc(meaning)+'</p></div>';
function bars(items){const max=Math.max(1,...items.map(i=>i[1]));return items.map(([label,n])=>'<div><div class="line"><span>'+esc(label)+'</span><strong>'+n+'</strong></div><div class="bar" aria-hidden="true"><span style="width:'+Math.round(n/max*100)+'%"></span></div></div>').join("")}
const periods=["All weeks","Week 1","Week 2"];
const pairs=values=>values.map(v=>[v,v]);
function eventScreen(){
 const pick=events.filter(row=>(state.adminFilter==="All"||row.slice(1,4).includes(state.adminFilter))&&(state.adminRange==="All weeks"||row[6]===state.adminRange)&&row.join(" ").toLowerCase().includes(state.adminSearch.toLowerCase()));
 return panel("Filter events",'<form id="events-filter" class="row"><label>Search fixture events<input id="event-query" value="'+esc(state.adminSearch)+'" maxlength="48"></label>'+select("Severity, type or source","event-filter",pairs(["All","High","Medium","Info","Simulation","Server example","Order ownership","Checkout total","Receipt approval"]),state.adminFilter)+select("Date range","event-range",pairs(periods),state.adminRange)+'<button class="btn">Apply</button></form>')+panel("Event explorer",pick.length?table(["Event","Type","Severity","Intended source","Outcome"],pick.map(([id,t,se,so,out])=>[btn(id,"event",id),t,tag(se,se==="High"?"bad":"warn"),so+" · fictional",out])):'<p>No matching events.</p>'+btn("Clear filters","clear-events"));
}
function recordRows(slug){
 if(!state.adminRecords[slug]){const lists={
 products:PRODUCTS.map(p=>[p.name,p.kind,money(p.price)]),categories:Object.entries(CATEGORIES).map(([k,t])=>[t,"Published",PRODUCTS.filter(p=>p.category===k).length+" items"]),
 inventory:PRODUCTS.map(p=>[p.name,stock(p),p.stock<5?"Review stock":"In range"]),orders:[["SZ-1042","Demo Customer A","Pending dispatch"],["SZ-1039","Demo Customer B","Dispatched"]],
 users:[["Demo Customer A","Customer","Store access"],["Demo Administrator","Administrator","Restricted role"]],remediation:[["Order ownership","Demo reviewer","Open"],["Price authority","Demo reviewer","Ready to retest"],["Submission consent","Demo reviewer","In review"]],
 scenarios:SCENARIOS.map(s=>[s.title,s.id,"Editorial draft"])};state.adminRecords[slug]=lists[slug]||[]}
 return state.adminRecords[slug];
}
const headersByType={products:["Product","Type","Price"],categories:["Category","Visibility","Collection size"],inventory:["Product","Available","Status"],orders:["Reference","Customer","Fulfilment"],users:["Identity","Role","Access"],remediation:["Finding","Assigned to","Status"],scenarios:["Scenario","Case ID","Publication"]};
function adminPage(r){
 const slug=r.path==="/admin"?"overview":slugNow(),title=ADMINS[slug][2];let body="";
 if(slug==="overview")body='<div class="grid">'+metric("6","Products","Published fixture items")+metric("2","Stock alerts","Fewer than five units")+metric("2","Mock orders","Two sample order records")+'</div><div class="split">'+panel("Order distribution",bars([["Pending dispatch",1],["Dispatched",1]])+'<p>Illustrative gross mock sales · ₹12,480</p>')+panel("Recent activity",'<p>Sample order SZ-1042 entered the dispatch queue.</p><p>Ownership review awaits a protected retest.</p>'+actions(a("/admin/security-events","Review security events","btn"),a("/admin/orders","Open orders")))+'</div>';
 else if(slug==="security-events")body=eventScreen();
 else if(slug==="analytics"||slug==="privacy-analytics"){const privacy=slug==="privacy-analytics";const data=privacy?[["Granted",6],["Denied",3],["Unsupported",1]]:[["Incident examples",5],["Protected retest examples",3],["Pending retest",2]];const d=data.map(([k,v])=>[k,state.adminRange==="Week 1"?Math.ceil(v/2):state.adminRange==="Week 2"?Math.floor(v/2):v]);
 body=panel(title,select("Illustrative period","analytics-range",pairs(periods),state.adminRange)+bars(d)+'<p class="meta">'+(privacy?"Counts by recorded permission outcome. Intended source · minimized permission events.":"Counts by terminal case outcome. Intended source · lab runs and test records.")+'</p>')+(privacy?panel("Resource and retention totals",rows([["Active / stopped","1 / 5 sample sessions"],["Explicit submissions","3 samples"],["Deletion requested / completed","2 / 2 samples"],["Optional cookies declined","6 choices"]])):panel("Verification coverage",rows([["Controls verified","Pending implementation"],["Authorization denial examples","2 events"],["Rate limit examples","1 event"],["Detection","Illustrative review pending"]])));
 }else if(slug==="audit-log")body=panel("Administrative changes",table(["Sequence","Actor","Change","Provenance"],[...state.audits,["F-001","Demo Administrator","Opened catalogue review","SIMULATED"]].map(row=>row.map(esc))));
 else {body=panel(title,(slug==="products"?actions(btn("Create product draft","admin-add","","btn")):"")+table([...headersByType[slug],"Action"],recordRows(slug).map((row,i)=>[...row.map(esc),btn(slug==="remediation"?"Review finding":"Review","admin-edit",String(i))])))}
 return shell("Admin preview",adminNav,head("Synthetic administrator · illustrative data",r.title,ADMINS[slug][1])+'<div class="stack">'+body+'</div>')}
function editRecord(i){
 const slug=slugNow(),row=recordRows(slug)[i],config={products:["Product title",[row[0],row[0]+" · studio edition"],0],categories:["Visibility",["Published","Draft"],1],inventory:["Availability",["0 available","4 available","12 available"],1],orders:["Fulfilment",["Pending dispatch","Dispatched"],2],users:["Restricted role",["Customer","Administrator"],1],remediation:["Review status",["Open","Assigned","Ready to retest","Retest reviewed"],2],scenarios:["Editorial status",["Editorial draft","Reviewed","Ready for publication"],2]};
 const [label,values,pos]=config[slug],finding=slug==="remediation"?["idor","price-manipulation","permission-exposure"][i]:"";
 modal("Review "+row[0],'<div class="stack">'+rows(headersByType[slug].map((k,n)=>[k,row[n]]))+select(label,"record-value",pairs(values),row[pos])+actions(btn("Review change","admin-confirm",i+"|"+pos,"btn"),slug==="products"?btn("Delete draft","admin-remove",String(i)):"",finding?a("/lab/retest/"+finding,"Inspect protected retest"):"")+'</div>')}
function auditChange(description){state.audits.unshift(["F-"+String(state.audits.length+2).padStart(3,"0"),"Demo Administrator",description,"SIMULATED"])}
Object.assign(handle,{
 "clear-events":()=>{state.adminSearch="";state.adminFilter="All";state.adminRange="All weeks";render()},
 event:id=>{const [key,t,se,so,out,s]=events.find(e=>e[0]===id);modal("Event "+key,'<div class="stack">'+tag("Fictional event · SIMULATED","warn")+rows([["Type",t],["Severity",se],["Intended source",so],["Outcome",out],["Correlation",key+"-demo"],["Actor","Demo Customer A"],["Time","09:14 · sample"]])+actions(a("/admin/remediation","Review remediation","btn"),a(pFor("impact",{slug:s}),"Impact evidence"),a("/security-center/controls/"+SCENARIOS.find(c=>c.slug===s).control,"Control reference"))+'</div>')},
 "admin-edit":v=>editRecord(Number(v)),
 "admin-confirm":v=>{const [i,pos]=v.split("|"),value=$("#record-value").value;modal("Confirm administrative change",'<p>'+esc(recordRows(slugNow())[i][pos])+' to '+esc(value)+'. Save a sample audit entry.</p>'+actions(btn("Confirm change","admin-save",[i,pos,value].join("|"),"btn"),btn("Cancel","close")))},
 "admin-save":v=>{const [i,pos,value]=v.split("|"),row=recordRows(slugNow())[i];row[pos]=value;auditChange("Updated "+row[0]+" · "+value);closeModal();render();notify("Demo change recorded")},
 "admin-add":()=>modal("Create product draft",'<div class="stack">'+select("Fictional product","draft-title",pairs(["Halo Travel","Slate Mini"]),"Halo Travel")+select("Draft category","draft-category",Object.entries(CATEGORIES),"audio")+select("Illustrative price","draft-price",[["2490","₹2,490"],["4490","₹4,490"]],"2490")+btn("Save sample draft","draft-save","","btn")+'</div>'),
 "draft-save":()=>{const title=$("#draft-title").value;recordRows("products").push([title,CATEGORIES[$("#draft-category").value],money(Number($("#draft-price").value))]);auditChange("Created "+title);closeModal();render()},
 "admin-remove":v=>modal("Delete this product draft?",actions(btn("Confirm delete","admin-deleted",v,"btn"),btn("Cancel","close"))),
 "admin-deleted":v=>{const [row]=recordRows("products").splice(Number(v),1);auditChange("Deleted "+row[0]);closeModal();render()}
});
