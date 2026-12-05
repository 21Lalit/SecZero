const CATEGORIES = {"audio":"Audio","wearables":"Wearables","computing":"Computing","mobile-accessories":"Mobile & Accessories"};
const PRODUCTS = [
  ["halo-one","Halo One","audio","halo",8490,12,"Over-ear headphones","Soft-touch ear cushions and a folding headband for the daily listening ritual.","Indigo mist","40 mm drivers","28 h playback"],
  ["orbit-watch","Orbit Watch","wearables","orbit",5990,5,"Everyday smartwatch","A brushed case and a soft strap with a glanceable everyday dial.","Sage","42 mm case","5-day battery"],
  ["slate-keys","Slate Keys","computing","slate",4990,8,"Wireless keyboard","A compact, low-profile board that leaves more room on your desk.","Chalk","75% layout","USB-C charging"],
  ["arc-dock","Arc Dock","mobile-accessories","arc",2990,4,"Desktop USB-C hub","Bring the ports you use most into reach in a compact metal enclosure.","Sandstone","4 ports","Braided cable"],
  ["pebble-speaker","Pebble Speaker","audio","pebble",3490,7,"Portable speaker","A rounded desktop speaker with a woven jacket and tactile controls.","Clay","12 h playback","USB-C charging"],
  ["loop-stand","Loop Stand","mobile-accessories","loop",1490,0,"Foldable phone stand","A single folded form keeps a phone upright beside your keyboard.","Silver","2 angles","Fold-flat base"]
].map(([slug,name,category,art,price,stock,kind,description,finish,spec1,spec2])=>({slug,name,category,art,price,stock,kind,description,finish,spec1,spec2}));
const EXPERIMENTS = {
 camera:["Camera","Scan a product label","Preview a fictional QR scan or profile photograph.","Look up a product","/shop","Test snapshot"],
 microphone:["Microphone","Voice product search","Preview a short voice-search session. The fixed level indicator represents a sample, with recording off.","Use text search","/shop","Test audio sample"],
 location:["Location","Nearby delivery estimate","View a one-time coarse city estimate before choosing whether to share the sample.","Select a demo city manually","/checkout","Coarse delivery zone"],
 notifications:["Notifications","Order status alerts","Preview an opt-in dispatch notice. A site can send its own notices. Existing notifications are private.","View order status","/account/orders","Order alert preference"],
 clipboard:["Clipboard","Copy or paste an order reference","Copy uses a supplied reference. Reading is a separate, explicit paste-helper choice.","Select the reference manually","/account/orders/SZ-1042","Sample reference"],
 "screen-sharing":["Screen sharing","Support demonstration","The browser asks you to choose the tab, window or screen. This preview offers a fictional tab only.","Use a sample text description","/about","Support frame"]
};
const ADMINS = {
 overview:["Overview","Review store activity and open work.","Store summary"],
 products:["Products","Manage the fictional catalogue.","Product draft"],
 categories:["Categories","Organize the four shop collections.","Category status"],
 inventory:["Inventory","Review units available for each product.","Stock allocation"],
 orders:["Mock orders","Review fulfilment and mock payment status.","Order queue"],
 users:["Users & roles","Review restricted role assignments.","Role review"],
 "security-events":["Security events","Inspect source, severity and outcome.","Event explorer"],
 analytics:["Simulation analytics","Compare the outcomes of fictional scenario runs.","Outcome distribution"],
 "privacy-analytics":["Privacy analytics","Review aggregate consent and resource states.","Experiment outcomes"],
 remediation:["Remediation","Review open findings and verification work.","Remediation queue"],
 scenarios:["Scenario content","Review the scenario catalogue and editorial status.","Scenario drafts"],
 "audit-log":["Audit log","Inspect the record designed for privileged changes.","Change history"]
};
const ACCOUNT = {"/account":"Overview","/account/profile":"Profile","/account/photo":"Profile photo","/account/addresses":"Addresses","/account/orders":"Order history","/account/privacy":"Privacy settings","/auth/sign-out":"Sign out"};
const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);

