(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=i(o);fetch(o.href,s)}})();const I="personahire_",r={get(e,t=null){try{const i=localStorage.getItem(I+e);return i!==null?JSON.parse(i):t}catch{return t}},set(e,t){try{return localStorage.setItem(I+e,JSON.stringify(t)),!0}catch{return!1}},remove(e){localStorage.removeItem(I+e)},clear(){Object.keys(localStorage).filter(e=>e.startsWith(I)).forEach(e=>localStorage.removeItem(e))},setCache(e,t,i){this.set(e,{data:t,expiresAt:Date.now()+i})},getCache(e){const t=this.get(e);return t?Date.now()>t.expiresAt?(this.remove(e),null):t.data:null}},ye={name:"Boniface Mundia",initials:"BM",skills:["Electrical Engineering","Electronic Engineering","Telecommunications","Networking","RF Signals","Microwave Engineering","Fiber Optics","Python","React","Data Analysis","Project Management"],preferredTitles:["Electrical Engineer","Electronic Engineer","Telecommunications Engineer","Network Engineer","IP Engineer","Software Engineer","Full Stack Developer","Data Analyst","Project Manager"],experienceLevel:"junior_mid",locationPreferences:["Kenya","Remote","Worldwide"],targetSalary:null,targetCompanies:["Safaricom","Airtel","Nokia","Ericsson","Huawei","Liquid Telecom","Microsoft","Google"],onboardingComplete:!1,notificationsEnabled:!1,createdAt:null},P={"Electrical Engineering":["electrical","circuit","embedded","power system","pcb","schematic","plc","scada","ee","electrotechnical"],"Electronic Engineering":["electronics","electronic","firmware","hardware","microcontroller","fpga","vhdl","verilog","arduino"],Telecommunications:["telecom","telecommunications","5g","lte","4g","3g","gsm","voip","sip","pstn","ims","nsa","sa","nr","ran","core network"],Networking:["network","cisco","router","switch","bgp","ospf","tcp/ip","lan","wan","mpls","vlan","sdwan","network engineer","ccna","ccnp"],"RF Signals":["rf","radio frequency","microwave","antenna","spectrum","propagation","rf engineer","transmission","satellite","mimo"],"Microwave Engineering":["microwave","mw link","point to point","backhaul","ericsson mini-link","huawei optix"],"Fiber Optics":["fiber","fibre","optical","dwdm","ftth","otn","wdm","sdh","pdh","gpon","epon","splice"],Python:["python","django","flask","fastapi","pandas","numpy","scipy","matplotlib","jupyter"],React:["react","reactjs","jsx","tsx","redux","next.js","nextjs","hooks"],"Data Analysis":["data analysis","data analytics","tableau","power bi","sql","pandas","excel","bi analyst","data visualization"],"Project Management":["project management","pmp","agile","scrum","prince2","stakeholder","jira","confluence","project manager"]},be={"Electrical Engineer":["electrical engineer","electrotechnical engineer","power engineer","ee"],"Electronic Engineer":["electronics engineer","electronic engineer","hardware engineer","firmware engineer"],"Telecommunications Engineer":["telecom engineer","telecommunications engineer","telco engineer","rf engineer","transmission engineer"],"Network Engineer":["network engineer","network administrator","network analyst","systems administrator","ip engineer"],"Software Engineer":["software engineer","software developer","backend developer","backend engineer"],"Full Stack Developer":["full stack","fullstack","frontend developer","frontend engineer","web developer"],"Data Analyst":["data analyst","data engineer","business intelligence","bi analyst","data scientist"],"Project Manager":["project manager","program manager","delivery manager","pmo"]},x={junior:["junior","entry level","entry-level","graduate","fresh graduate","0-2 years","1-3 years","trainee","associate"],mid:["mid","mid-level","intermediate","2-5 years","3-5 years","3+ years","experienced"],senior:["senior","lead","principal","5+ years","7+ years","8+ years","expert"]},we=["Electrical Engineering","Electronic Engineering","Telecommunications","Networking","RF Signals","Fiber Optics","Microwave Engineering","Python","React","JavaScript","TypeScript","Node.js","Data Analysis","SQL","Power BI","Tableau","Project Management","Agile","Scrum","AWS","Azure","Docker","Linux","CCNA","CCNP","PMP","AutoCAD"],Z=[{id:"saved",label:"Saved",color:"#636366",emoji:"⭐"},{id:"applied",label:"Applied",color:"#0a84ff",emoji:"📤"},{id:"phone_screen",label:"Phone Screen",color:"#ff9f0a",emoji:"📞"},{id:"interview",label:"Interview",color:"#5e5ce6",emoji:"💬"},{id:"offer",label:"Offer",color:"#30d158",emoji:"🎉"},{id:"rejected",label:"Rejected",color:"#ff453a",emoji:"✕"}],ke=[{name:"LinkedIn Jobs",url:"https://www.linkedin.com/jobs/search/?keywords=telecommunications+engineer&location=Kenya",icon:"linkedin"},{name:"Indeed Kenya",url:"https://ke.indeed.com/jobs?q=engineer&l=Kenya",icon:"search"},{name:"Glassdoor",url:"https://www.glassdoor.com/Job/kenya-engineer-jobs-SRCH_IL.0,5_IN130.htm",icon:"search"},{name:"BrighterMonday",url:"https://www.brightermonday.co.ke/jobs",icon:"search"},{name:"MyJobMag Kenya",url:"https://www.myjobmag.co.ke/jobs-in-engineering",icon:"search"},{name:"Jobs in Kenya",url:"https://jobsinkenya.co.ke",icon:"search"}],xe=30*60*1e3,Se=30*60*1e3,A=15;function V(e){if(!e)return"Unknown date";const t=new Date(e);if(isNaN(t))return"Unknown date";const n=new Date-t,o=Math.floor(n/6e4),s=Math.floor(n/36e5),a=Math.floor(n/864e5),c=Math.floor(a/7);return o<1?"Just now":o<60?`${o}m ago`:s<24?`${s}h ago`:a<7?`${a}d ago`:c<4?`${c}w ago`:t.toLocaleDateString("en-KE",{month:"short",day:"numeric"})}function oe(e,t=120){return!e||e.length<=t?e||"":e.slice(0,t).trimEnd()+"…"}function se(e){let t=0;for(let i=0;i<e.length;i++){const n=e.charCodeAt(i);t=(t<<5)-t+n,t|=0}return Math.abs(t).toString(36)}function $e(e){const t=new Date().getHours();return t<5?`Good night, ${e}`:t<12?`Good morning, ${e}`:t<17?`Good afternoon, ${e}`:t<21?`Good evening, ${e}`:`Good night, ${e}`}function Ee(e){return e.split(" ").map(t=>t[0]).join("").toUpperCase().slice(0,2)}function Ce(e,t){if(e=e.toLowerCase().trim(),t=t.toLowerCase().trim(),e===t)return 1;if(e.includes(t)||t.includes(e))return .8;const i=e.split(/\s+/),n=t.split(/\s+/);return i.filter(s=>n.some(a=>a.includes(s)||s.includes(a))).length/Math.max(i.length,n.length)}function Le(e,t){let i;return(...n)=>{clearTimeout(i),i=setTimeout(()=>e(...n),t)}}function J(){return Date.now().toString(36)+Math.random().toString(36).slice(2)}function m(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function j(e){const t=document.createElement("div");return t.innerHTML=e,t.textContent||t.innerText||""}const ae=["welcome","identity","skills","preferences","complete"];let u=0,d={};const ee={logo:'<svg viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#0a84ff"/><path d="M12 20h16M20 12v16" stroke="white" stroke-width="2.5" stroke-linecap="round"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>'};function re(e){return e.map(t=>`
    <span class="skill-tag-chip" data-skill="${t}">
      ${t}
      <button class="skill-tag-remove" onclick="removeSkillTag('${t}')" aria-label="Remove">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </span>
  `).join("")}function K(e){return we.filter(t=>!e.includes(t)).map(t=>`<button class="skill-suggestion-btn" onclick="addSkillSuggestion('${t}')">${t}</button>`).join("")}function T(e,t){if(e===0)return`
    <div class="onboarding-step active" id="step-welcome">
      <div class="success-step" style="padding-top:0">
        <div class="onboarding-brand" style="justify-content:center;margin-bottom:var(--space-8)">
          ${ee.logo}<span>PersonaHire</span>
        </div>
        <h1 class="step-title" style="font-size:var(--text-3xl);margin-bottom:var(--space-4)">Your personal job<br>command center.</h1>
        <p class="step-description" style="max-width:360px;margin:0 auto var(--space-10)">
          We'll set up a personalized dashboard that finds the right jobs for your skills — and ranks them for you.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.next()">Get started</button>
      </div>
    </div>`;if(e===1)return`
    <div class="onboarding-step active" id="step-identity">
      <h2 class="step-title">Let's personalize<br>your experience</h2>
      <p class="step-description">A few details so we can tailor everything to you.</p>
      <div class="onboarding-fields">
        <div class="form-group">
          <label class="form-label">Your name</label>
          <input class="form-input" id="ob-name" type="text" placeholder="e.g. Boniface Mundia" value="${t.name||""}">
        </div>
        <div class="form-group">
          <label class="form-label">Experience level</label>
          <div class="level-grid">
            ${[{id:"junior",label:"Junior",sub:"0–2 years"},{id:"junior_mid",label:"Junior–Mid",sub:"1–4 years"},{id:"mid",label:"Mid-level",sub:"3–6 years"},{id:"senior",label:"Senior",sub:"6+ years"}].map(i=>`
              <div class="level-card ${t.experienceLevel===i.id?"selected":""}"
                   onclick="window._onboarding.selectLevel('${i.id}')">
                <div class="level-card-title">${i.label}</div>
                <div class="level-card-sub">${i.sub}</div>
              </div>`).join("")}
          </div>
        </div>
      </div>
      <div class="onboarding-nav">
        <button class="btn btn-ghost" onclick="window._onboarding.prev()">Back</button>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.next()">Continue</button>
      </div>
    </div>`;if(e===2)return`
    <div class="onboarding-step active" id="step-skills">
      <h2 class="step-title">What are your<br>top skills?</h2>
      <p class="step-description">Add your skills so we can rank jobs by how well they match you.</p>
      <div class="onboarding-fields">
        <div class="form-group">
          <label class="form-label">Your skills</label>
          <div class="skill-tags-container" id="skill-tags-container" onclick="document.getElementById('skill-input').focus()">
            ${re(t.skills||[])}
            <input class="skill-tag-input" id="skill-input" placeholder="Type a skill and press Enter…"
              onkeydown="window._onboarding.handleSkillKey(event)">
          </div>
        </div>
        <div>
          <div class="form-label" style="margin-bottom:var(--space-2)">Suggestions</div>
          <div class="skill-suggestions" id="skill-suggestions">
            ${K(t.skills||[])}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Preferred job titles (comma separated)</label>
          <input class="form-input" id="ob-titles" type="text"
            placeholder="e.g. Network Engineer, Software Developer"
            value="${(t.preferredTitles||[]).join(", ")}">
        </div>
      </div>
      <div class="onboarding-nav">
        <button class="btn btn-ghost" onclick="window._onboarding.prev()">Back</button>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.next()">Continue</button>
      </div>
    </div>`;if(e===3)return`
    <div class="onboarding-step active" id="step-prefs">
      <h2 class="step-title">Where do you<br>want to work?</h2>
      <p class="step-description">Select all that apply — we'll filter and rank jobs accordingly.</p>
      <div class="onboarding-fields">
        <div class="form-group">
          <label class="form-label">Location preferences</label>
          <div class="toggle-group">
            ${["Kenya","Remote","Worldwide"].map(i=>`
              <button class="toggle-option ${(t.locationPreferences||[]).includes(i)?"selected":""}"
                onclick="window._onboarding.toggleLocation('${i}')">${i}</button>`).join("")}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Target companies <span style="color:var(--text-disabled)">(optional)</span></label>
          <input class="form-input" id="ob-companies" type="text"
            placeholder="e.g. Safaricom, Airtel, Nokia, Ericsson"
            value="${(t.targetCompanies||[]).join(", ")}">
        </div>
        <div class="form-group">
          <label class="form-label">Enable browser notifications for new matching jobs?</label>
          <div class="toggle-group">
            <button class="toggle-option ${t.notificationsEnabled?"selected":""}"
              id="notif-yes" onclick="window._onboarding.toggleNotif(true)">Yes, notify me</button>
            <button class="toggle-option ${t.notificationsEnabled?"":"selected"}"
              id="notif-no" onclick="window._onboarding.toggleNotif(false)">Not now</button>
          </div>
        </div>
      </div>
      <div class="onboarding-nav">
        <button class="btn btn-ghost" onclick="window._onboarding.prev()">Back</button>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.finish()">Start exploring</button>
      </div>
    </div>`;if(e===4)return`
    <div class="onboarding-step active" id="step-complete">
      <div class="success-step">
        <div class="success-icon">${ee.check}</div>
        <h2 class="step-title">You're all set,<br>${t.name||"there"}!</h2>
        <p class="step-description" style="max-width:320px;margin:0 auto var(--space-8)">
          Your personalized job dashboard is ready. We found jobs ranked specifically for your profile.
        </p>
        <button class="btn btn-primary btn-lg" onclick="window._onboarding.launch()">Open my dashboard</button>
      </div>
    </div>`}function Ae(){const e=document.createElement("div");e.className="onboarding-overlay",e.id="onboarding-overlay",e.innerHTML=`
    <div class="onboarding-container">
      <div class="onboarding-step-indicator" id="step-indicator">
        ${ae.map((t,i)=>`<div class="step-dot ${i===0?"active":""}"></div>`).join("")}
      </div>
      <div id="step-content">${T(0,d)}</div>
    </div>`,document.getElementById("app").appendChild(e)}function H(e){document.querySelectorAll(".step-dot").forEach((i,n)=>{i.className="step-dot"+(n<e?" done":n===e?" active":"")})}function te(){var e,t,i;if(u===1&&(d.name=((e=document.getElementById("ob-name"))==null?void 0:e.value.trim())||d.name),u===2){const n=(t=document.getElementById("ob-titles"))==null?void 0:t.value.trim();n&&(d.preferredTitles=n.split(",").map(o=>o.trim()).filter(Boolean))}if(u===3){const n=(i=document.getElementById("ob-companies"))==null?void 0:i.value.trim();n&&(d.targetCompanies=n.split(",").map(o=>o.trim()).filter(Boolean))}}function Me(e){const t=r.get("user_profile");if(t!=null&&t.onboardingComplete){e(t);return}d={...ye,createdAt:new Date().toISOString()},u=0,Ae(),window.removeSkillTag=i=>{d.skills=d.skills.filter(o=>o!==i);const n=document.getElementById("skill-tags-container");if(n){const o=n.querySelector(".skill-tag-input");n.innerHTML=re(d.skills),n.appendChild(o||(()=>{const s=document.createElement("input");return s.className="skill-tag-input",s.id="skill-input",s.placeholder="Type a skill…",s.onkeydown=a=>window._onboarding.handleSkillKey(a),s})())}document.getElementById("skill-suggestions").innerHTML=K(d.skills)},window.addSkillSuggestion=i=>{if(!d.skills.includes(i)){d.skills.push(i);const n=document.getElementById("skill-tags-container");if(n){const o=document.createElement("span");o.innerHTML=`<span class="skill-tag-chip" data-skill="${i}">${i}<button class="skill-tag-remove" onclick="removeSkillTag('${i}')"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></span>`;const s=n.querySelector(".skill-tag-input");n.insertBefore(o.firstChild,s)}document.getElementById("skill-suggestions").innerHTML=K(d.skills)}},window._onboarding={next(){te(),u<ae.length-2&&(u++,H(u),document.getElementById("step-content").innerHTML=T(u,d))},prev(){u>0&&(u--,H(u),document.getElementById("step-content").innerHTML=T(u,d))},selectLevel(i){d.experienceLevel=i,document.querySelectorAll(".level-card").forEach(n=>{n.classList.toggle("selected",n.getAttribute("onclick").includes(`'${i}'`))})},handleSkillKey(i){if(i.key==="Enter"||i.key===","){i.preventDefault();const n=i.target.value.trim().replace(/,$/,"");n&&!d.skills.includes(n)&&window.addSkillSuggestion(n),i.target.value=""}},toggleLocation(i){const n=d.locationPreferences||[];n.includes(i)?d.locationPreferences=n.filter(o=>o!==i):d.locationPreferences=[...n,i],document.querySelectorAll(".toggle-option").forEach(o=>{const s=o.textContent.trim();["Kenya","Remote","Worldwide"].includes(s)&&o.classList.toggle("selected",d.locationPreferences.includes(s))})},toggleNotif(i){var n,o;d.notificationsEnabled=i,(n=document.getElementById("notif-yes"))==null||n.classList.toggle("selected",i),(o=document.getElementById("notif-no"))==null||o.classList.toggle("selected",!i)},finish(){te(),u=4,H(u),document.getElementById("step-content").innerHTML=T(4,d)},launch(){d.onboardingComplete=!0,r.set("user_profile",d);const i=document.getElementById("onboarding-overlay");i&&(i.style.opacity="0",i.style.transition="opacity 0.4s",setTimeout(()=>i.remove(),400)),e(d)}}}function N(e){const t=e.toLowerCase(),i=[];for(const[n,o]of Object.entries(P))o.some(s=>t.includes(s.toLowerCase()))&&i.push(n);return i}function O(e){if(!e)return new Date().toISOString();const t=new Date(e);return isNaN(t)?new Date().toISOString():t.toISOString()}function le(e){if(!e)return"remote";const t=e.toLowerCase();return t.includes("hybrid")?"hybrid":t.includes("on-site")||t.includes("onsite")||t.includes("in-office")||t.includes("on site")?"onsite":"remote"}function R(e,t,i){return i+"_"+se(`${e}|${t}`)}function Ie(e){return e.map(t=>{const i=j(t.description||"");return{id:R(t.title,t.company_name,"remotive"),title:t.title||"",company:t.company_name||"",location:t.candidate_required_location||"Remote",type:le(t.job_type),description:i,skills:N(i+" "+(t.tags||[]).join(" ")),salary:t.salary||null,url:t.url||"#",source:"remotive",postedDate:O(t.publication_date),fetchedAt:new Date().toISOString(),tags:t.tags||[]}})}function _e(e){return e.map(t=>{const i=j(t.description||"");return{id:R(t.title,t.company_name,"arbeitnow"),title:t.title||"",company:t.company_name||"",location:t.location||"Remote",type:t.remote?"remote":le(t.location),description:i,skills:N(i+" "+(t.tags||[]).join(" ")),salary:null,url:t.url||"#",source:"arbeitnow",postedDate:O(t.created_at?t.created_at*1e3:null),fetchedAt:new Date().toISOString(),tags:t.tags||[]}})}function Te(e){return e.map(t=>{const i=j(t.jobDescription||t.description||"");return{id:R(t.jobTitle,t.companyName,"jobicy"),title:t.jobTitle||"",company:t.companyName||"",location:t.jobGeo||"Remote",type:"remote",description:i,skills:N(i+" "+(t.jobIndustry||[]).join(" ")),salary:t.annualSalaryMin?`$${t.annualSalaryMin}–$${t.annualSalaryMax}`:null,url:t.url||"#",source:"jobicy",postedDate:O(t.pubDate),fetchedAt:new Date().toISOString(),tags:t.jobIndustry||[]}})}function De(e){return e.map(t=>{var n,o,s;const i=j(t.description||t.applicationInstructions||"");return{id:R(t.title,((n=t.company)==null?void 0:n.name)||"","himalayas"),title:t.title||"",company:((o=t.company)==null?void 0:o.name)||t.companyName||"",location:((s=t.locationRestrictions)==null?void 0:s.join(", "))||"Remote",type:"remote",description:i,skills:N(i),salary:t.minSalary?`$${t.minSalary}–$${t.maxSalary}`:null,url:t.applyUrl||t.applicationLink||"#",source:"himalayas",postedDate:O(t.publishedAt||t.createdAt),fetchedAt:new Date().toISOString(),tags:[]}})}function Be(e){const t=new Map;return e.filter(i=>{const n=se(`${i.title.toLowerCase()}|${i.company.toLowerCase()}`);return t.has(n)?!1:(t.set(n,!0),!0)})}const q="jobs_cache",ce=[{id:"mock_1",title:"Telecommunications Engineer",company:"Safaricom PLC",location:"Nairobi, Kenya",type:"onsite",description:"Join Safaricom's network operations team to maintain and optimize our 5G/LTE infrastructure across Kenya. You will work on RAN optimization, transmission planning, and network rollout. Requirements: degree in Telecommunications or Electrical Engineering, 1-3 years experience, knowledge of LTE/5G networks, fiber optics, and microwave links.",skills:["Telecommunications","Networking","RF Signals","Fiber Optics"],salary:"KES 80,000–120,000/mo",url:"https://www.safaricom.co.ke/careers",source:"mock",postedDate:new Date(Date.now()-1*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_2",title:"Network Engineer",company:"Liquid Intelligent Technologies",location:"Nairobi, Kenya",type:"onsite",description:"We are seeking a Network Engineer to design and maintain our pan-African IP/MPLS network. Responsibilities include BGP/OSPF routing, VLAN configuration, network monitoring, and troubleshooting. Must have CCNA or equivalent, experience with Cisco/Juniper routers and fiber optic systems.",skills:["Networking","Fiber Optics","Telecommunications"],salary:"KES 90,000–140,000/mo",url:"https://www.liquidtelecom.com/careers",source:"mock",postedDate:new Date(Date.now()-2*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_3",title:"Junior Software Engineer (Python)",company:"Microsoft Kenya",location:"Nairobi, Kenya / Remote",type:"hybrid",description:"Join Microsoft's engineering team to build scalable cloud services. You'll work with Python, React, and Azure. We value fresh perspectives — junior engineers with strong fundamentals are welcome. Requirements: Python, React, REST APIs, Git, problem-solving skills.",skills:["Python","React","Data Analysis"],salary:"USD 30,000–50,000/yr",url:"https://careers.microsoft.com",source:"mock",postedDate:new Date(Date.now()-3*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_4",title:"RF Engineer",company:"Ericsson East Africa",location:"Nairobi, Kenya",type:"onsite",description:"Ericsson is looking for an RF Engineer to support 5G NR and LTE network optimization across East Africa. Responsibilities: coverage analysis, drive testing, parameter tuning, capacity planning, antenna configuration, and reporting. Strong knowledge of RF propagation, microwave links, and SON features required.",skills:["RF Signals","Telecommunications","Microwave Engineering"],salary:"KES 100,000–160,000/mo",url:"https://jobs.ericsson.com",source:"mock",postedDate:new Date(Date.now()-1*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_5",title:"Full Stack Developer",company:"Andela",location:"Remote (Worldwide)",type:"remote",description:"Andela is hiring full stack developers to work with global tech companies. You'll build features using React, Node.js, and Python. Requirements: 1–3 years experience with React and Python, REST API design, SQL databases, Git. Remote-first, great for mid-level developers looking for international exposure.",skills:["React","Python","Data Analysis"],salary:"USD 40,000–80,000/yr",url:"https://andela.com/talent",source:"mock",postedDate:new Date(Date.now()-4*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_6",title:"Data Analyst",company:"KCB Group",location:"Nairobi, Kenya",type:"onsite",description:"Seeking a Data Analyst to transform raw data into actionable business insights. You will build dashboards in Power BI, write SQL queries, and collaborate with business teams. Requirements: Python or R for data analysis, SQL proficiency, Power BI or Tableau, strong analytical mindset.",skills:["Data Analysis","Python"],salary:"KES 60,000–100,000/mo",url:"https://kcbgroup.com/careers",source:"mock",postedDate:new Date(Date.now()-5*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_7",title:"Electrical & Electronic Engineer",company:"Kenya Power",location:"Nairobi, Kenya",type:"onsite",description:"Kenya Power seeks an Electrical & Electronic Engineer to support substation design, maintenance, and commissioning. Responsibilities include power systems analysis, protection relay settings, SCADA configuration, and preventive maintenance of high-voltage equipment. BSc Electrical Engineering required.",skills:["Electrical Engineering","Electronic Engineering","Project Management"],salary:"KES 70,000–110,000/mo",url:"https://kplc.co.ke/careers",source:"mock",postedDate:new Date(Date.now()-6*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]},{id:"mock_8",title:"IP/MPLS Network Engineer",company:"Airtel Kenya",location:"Nairobi, Kenya",type:"onsite",description:"Airtel Kenya is hiring an IP/MPLS Network Engineer for our core network team. You will configure and maintain Cisco and Juniper routers, implement BGP/OSPF routing, manage VPN tunnels, and support fiber optic transport links. CCNP or equivalent preferred.",skills:["Networking","Telecommunications","Fiber Optics"],salary:"KES 85,000–130,000/mo",url:"https://airtel.africa/careers",source:"mock",postedDate:new Date(Date.now()-2*864e5).toISOString(),fetchedAt:new Date().toISOString(),tags:[]}];async function Pe(){const e=["software-dev","data","engineering"],t=[];for(const i of e)try{const n=await fetch(`/proxy/remotive/api/remote-jobs?category=${i}&limit=30`,{signal:AbortSignal.timeout(8e3)});if(!n.ok)throw new Error(`HTTP ${n.status}`);const o=await n.json();t.push(...Ie(o.jobs||[]))}catch{}return t}async function je(){try{const e=await fetch("/proxy/arbeitnow/api/job-board-api?page=1",{signal:AbortSignal.timeout(8e3)});if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json();return _e(t.data||[])}catch{return[]}}async function Ne(){try{const e=await fetch("/proxy/jobicy/api/v2/remote-jobs?count=30&tag=engineering",{signal:AbortSignal.timeout(8e3)});if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json();return Te(t.jobs||[])}catch{return[]}}async function Oe(){try{const e=await fetch("/proxy/himalayas/jobs/api?limit=30",{signal:AbortSignal.timeout(8e3)});if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json();return De(t.jobs||[])}catch{return[]}}async function de(e=!1){if(!e){const c=r.getCache(q);if(c&&c.length)return c}const[t,i,n,o]=await Promise.all([Pe(),je(),Ne(),Oe()]),s=[...t,...i,...n,...o],a=Be([...ce,...s]);return r.setCache(q,a,xe),a}function ie(){return r.getCache(q)||ce}function Re(e,t){const i=e.toLowerCase();let n=0;for(const o of t){const s=Ce(i,o.toLowerCase());s>n&&(n=s);const a=be[o]||[];for(const c of a)if(i.includes(c.toLowerCase())){n=Math.max(n,.9);break}}return Math.round(n*30)}function He(e,t){if(!t.length)return 0;const i=(e.title+" "+e.description+" "+(e.tags||[]).join(" ")).toLowerCase();let n=0;for(const o of t)(P[o]||[o.toLowerCase()]).some(a=>i.includes(a.toLowerCase()))&&n++;return Math.round(n/t.length*40)}function Je(e,t){if(!t.length)return 15;const i=(e.location+" "+e.type).toLowerCase();return t.includes("Worldwide")||t.includes("Remote")&&(e.type==="remote"||i.includes("remote"))||t.includes("Kenya")&&(i.includes("kenya")||i.includes("nairobi")||i.includes("mombasa"))?15:t.includes("Remote")&&e.type==="remote"?12:3}function Ke(e,t){const i=(e.title+" "+e.description).toLowerCase();return t==="junior"||t==="junior_mid"?x.junior.some(n=>i.includes(n))?10:x.mid.some(n=>i.includes(n))?t==="junior_mid"?8:5:x.senior.some(n=>i.includes(n))?2:6:t==="mid"?x.mid.some(n=>i.includes(n))?10:x.junior.some(n=>i.includes(n))?6:x.senior.some(n=>i.includes(n))?4:7:6}function qe(e){const t=(Date.now()-new Date(e))/864e5;return t<=1?5:t<=7?4:t<=14?3:t<=30?2:1}function ze(e,t){const i=Re(e.title,t.preferredTitles||[]),n=He(e,t.skills||[]),o=Je(e,t.locationPreferences||[]),s=Ke(e,t.experienceLevel||"junior_mid"),a=qe(e.postedDate),c=i+n+o+s+a;return Math.min(100,c)}function Fe(e){return e>=80?{level:"excellent",label:"Excellent",class:"excellent"}:e>=60?{level:"good",label:"Good",class:"good"}:e>=40?{level:"possible",label:"Possible",class:"possible"}:{level:"low",label:"Low",class:"low"}}function pe(e,t){const i=(e.title+" "+e.description+" "+(e.tags||[]).join(" ")).toLowerCase();return t.filter(n=>(P[n]||[n.toLowerCase()]).some(s=>i.includes(s.toLowerCase())))}function Ge(e,t){return(e.skills||[]).filter(n=>!t.some(o=>o.toLowerCase().includes(n.toLowerCase())))}function z(e,t){return e.map(i=>({...i,matchScore:ze(i,t)})).sort((i,n)=>n.matchScore-i.matchScore)}function Ye(e,t){const i=pe(e,t.skills||[]),n=Ge(e,t.skills||[]),o=oe(e.description,400),s=[];i.length&&s.push(`Your skills in <strong>${i.slice(0,3).join(", ")}</strong> are directly relevant.`),e.type==="remote"&&(t.locationPreferences||[]).includes("Remote")&&s.push("This is a remote role matching your location preferences."),(e.location||"").toLowerCase().includes("kenya")&&(t.locationPreferences||[]).includes("Kenya")&&s.push("Based in Kenya — ideal for your local preference.");const a=Ue(e);return{matched:i,missing:n,description:o,whyMatches:s,tips:a}}function Ue(e,t){const i=[],n=e.title.toLowerCase();return e.type==="remote"&&i.push("Emphasize your ability to work independently and communicate asynchronously."),(n.includes("engineer")||n.includes("developer"))&&i.push("Include links to relevant projects on GitHub or a portfolio site."),(n.includes("network")||n.includes("telecom"))&&i.push("Highlight any certifications (CCNA, CCNP) or hands-on lab experience."),n.includes("data")&&i.push("Showcase a data project with clear business impact metrics."),i.push("Tailor your CV summary to mirror key phrases from the job description."),i.slice(0,3)}function We(e,t){const i=["Your telecom and networking background makes you competitive for Africa's growing 5G rollout market — highlight your RF or fiber experience prominently.","Python is in the top 5 most requested skills globally. Even basic scripting projects show initiative for network/telecom roles.","Consider pursuing a free CCNA prep course — Cisco certification adds significant weight to network engineer applications.","Kenya's tech ecosystem is growing fast. LinkedIn Kenya has active hiring from Safaricom, Equity Bank, and international NGOs.","For remote roles, a strong GitHub profile with 2–3 relevant projects can replace years of listed experience.","Project management skills (PMP/Agile) combined with your engineering background open hybrid PM-Engineer roles at higher salaries.","Huawei, Nokia, and Ericsson hire regularly in East Africa. Direct applications via their career portals often beat job boards."];return i[Math.floor(Math.random()*i.length)]}function Ve(e,t){return!e.length||!t.length?[]:t.map(i=>{const n=P[i]||[i.toLowerCase()],o=e.filter(s=>{const a=(s.title+" "+s.description).toLowerCase();return n.some(c=>a.includes(c.toLowerCase()))});return{skill:i,count:o.length,pct:Math.round(o.length/e.length*100)}}).sort((i,n)=>n.count-i.count)}const F={check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>',info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',error:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>'};function f(e,t="",i="info",n=4e3){const o=document.getElementById("toast-container");if(!o)return;const s=document.createElement("div");s.className=`toast ${i}`,s.innerHTML=`
    <div class="toast-icon">${F[i==="success"?"check":i==="error"?"error":i==="warning"?"warn":"info"]}</div>
    <div class="toast-content">
      <div class="toast-title">${e}</div>
      ${t?`<div class="toast-message">${t}</div>`:""}
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">${F.close}</button>`,o.appendChild(s),Qe({title:e,message:t,type:i}),n>0&&setTimeout(()=>{s.classList.add("removing"),setTimeout(()=>s.remove(),300)},n)}function Qe(e){const t=r.get("alerts",[]);t.unshift({...e,id:J(),timestamp:new Date().toISOString()}),r.set("alerts",t.slice(0,50)),Q()}function Q(){const t=r.get("alerts",[]).filter(n=>!n.read).length,i=document.querySelector('.nav-badge[data-for="alerts"]');i&&(i.textContent=t,i.style.display=t>0?"":"none")}async function Xe(){return"Notification"in window?Notification.permission==="granted"?!0:await Notification.requestPermission()==="granted":!1}function Ze(e,t,i="/favicon.svg"){if(!(!("Notification"in window)||Notification.permission!=="granted"))try{new Notification(e,{body:t,icon:i})}catch{}}function ue(e,t){if(!e.length)return;const i=e.filter(n=>(n.matchScore||0)>=70);if(i.length){const n=i[0];f(`${i.length} new matching job${i.length>1?"s":""}`,`Best: ${n.title} at ${n.company}`,"info"),Ze(`${i.length} new job${i.length>1?"s":""} match your profile`,`Top pick: ${n.title} at ${n.company}`)}}function et(){const e=r.get("alerts",[]);return e.forEach(t=>{t.read=!0}),r.set("alerts",e),Q(),e.length?`<div class="alerts-list">
    ${e.map(t=>`
      <div class="alert-item">
        <div class="alert-item-dot ${t.type==="success"?"green":t.type==="warning"?"orange":"blue"}"></div>
        <div class="alert-item-body">
          <div class="alert-item-title">${t.title}</div>
          ${t.message?`<div style="font-size:var(--text-xs);color:var(--text-secondary);margin-top:2px">${t.message}</div>`:""}
          <div class="alert-item-time">${V(t.timestamp)}</div>
        </div>
      </div>`).join("")}
  </div>`:`<div class="empty-state">
      ${F.bell}
      <h3>No alerts yet</h3>
      <p>New job matches and activity will appear here.</p>
    </div>`}const g={location:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>',starFill:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>',dismiss:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',brain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2A2.5 2.5 0 017 4.5v.5a2.5 2.5 0 010 5v.5a2.5 2.5 0 012.5 2.5h5A2.5 2.5 0 0117 10.5V10a2.5 2.5 0 010-5v-.5A2.5 2.5 0 0114.5 2h-5z"/><path d="M9.5 12.5v9"/><path d="M14.5 12.5v9"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20,6 9,17 4,12"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',salary:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>'};function tt(e){return(e||"C").charAt(0).toUpperCase()}function it(e){const t={remote:{label:"Remote",cls:"tag-teal"},hybrid:{label:"Hybrid",cls:"tag-indigo"},onsite:{label:"On-site",cls:"tag-muted"}};return t[e]||t.onsite}function nt(e,t){const{matchScore:i=0}=e,n=Fe(i),o=pe(e,t.skills||[]),s=G(e.id),a=lt(e.id),c=it(e.type),y=(e.skills||[]).slice(0,6);return`
    <article class="job-card${a?" dismissed":""}" data-job-id="${e.id}" id="card-${e.id}">
      <div class="job-card-top">
        <div class="company-logo">${tt(e.company)}</div>
        <div class="job-card-meta">
          <div class="job-title" title="${m(e.title)}">${m(e.title)}</div>
          <div class="company-name">${m(e.company)}</div>
        </div>
        <div class="match-badge">
          <div class="match-circle ${n.class}">${i}</div>
          <div class="match-label">${n.label}</div>
        </div>
      </div>

      <div class="job-card-info">
        ${e.location?`<span class="info-item">${g.location} ${m(oe(e.location,30))}</span>`:""}
        <span class="info-item">${g.clock} ${V(e.postedDate)}</span>
        ${e.salary?`<span class="info-item">${g.salary} ${m(e.salary)}</span>`:""}
        <span class="tag ${c.cls}" style="margin-left:auto">${c.label}</span>
        <span class="source-badge source-${e.source}">${e.source}</span>
      </div>

      ${y.length?`
        <div class="skill-chips">
          ${y.map(l=>`
            <span class="skill-chip ${o.some(p=>p.toLowerCase()===l.toLowerCase())?"matched":"unmatched"}">${m(l)}</span>
          `).join("")}
        </div>`:""}

      <div class="job-card-actions">
        <button class="action-btn save-btn${s?" saved":""}" onclick="window._jobCard.toggleSave('${e.id}')" title="${s?"Unsave":"Save"}">
          ${s?g.starFill:g.star} ${s?"Saved":"Save"}
        </button>
        <button class="action-btn" onclick="window._jobCard.toggleSummary('${e.id}')" title="AI Summary">
          ${g.brain} Summary
        </button>
        <button class="action-btn" onclick="window._jobCard.dismiss('${e.id}')" title="Dismiss">
          ${g.dismiss}
        </button>
        <a class="action-btn apply-btn" href="${m(e.url)}" target="_blank" rel="noopener">
          ${g.link} Apply
        </a>
      </div>

      <div class="job-detail-panel" id="panel-${e.id}"></div>
    </article>`}function ot(e){window._jobCard={toggleSave(t){G(t)?(rt(t),f("Job removed","","info",2e3)):(at(t),dt(t),f("Job saved","Added to your pipeline","success",2500));const n=document.querySelector(`#card-${t} .save-btn`);if(n){const o=G(t);n.classList.toggle("saved",o),n.innerHTML=`${o?g.starFill:g.star} ${o?"Saved":"Save"}`}},toggleSummary(t){const i=document.getElementById(`panel-${t}`);if(!i)return;if(i.classList.contains("open")){i.classList.remove("open");return}const s=r.get("jobs_ranked",[]).find(c=>c.id===t);if(!s){i.classList.toggle("open");return}const a=Ye(s,e);i.innerHTML=st(a),i.classList.add("open")},dismiss(t){ct(t);const i=document.getElementById(`card-${t}`);i&&(i.style.transition="opacity 0.3s, transform 0.3s",i.style.opacity="0",i.style.transform="translateX(20px)",setTimeout(()=>i.remove(),300))}}}function st(e){return`
    <div class="ai-summary-section">
      <div class="ai-summary-header">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
        AI Summary
      </div>
      <div class="ai-summary-content">${e.description||"No description available."}</div>
    </div>
    ${e.whyMatches.length?`
    <div class="match-details">
      ${e.whyMatches.map(t=>`
        <div class="match-row">
          <span class="match-row-icon check">${g.check}</span>
          <span class="match-row-text">${t}</span>
        </div>`).join("")}
    </div>`:""}
    ${e.missing.length?`
    <div class="match-details" style="margin-top:var(--space-2)">
      <div class="match-row">
        <span class="match-row-icon x">${g.x}</span>
        <span class="match-row-text">Skills to develop: <strong>${e.missing.join(", ")}</strong></span>
      </div>
    </div>`:""}
    ${e.tips.length?`
    <div class="match-details" style="margin-top:var(--space-3);padding-top:var(--space-3);border-top:1px solid var(--separator)">
      <div style="font-size:var(--text-xs);color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:var(--space-2)">Application tips</div>
      ${e.tips.map(t=>`
        <div class="match-row">
          <span class="match-row-icon info">${g.info}</span>
          <span class="match-row-text">${t}</span>
        </div>`).join("")}
    </div>`:""}`}function G(e){return r.get("saved_jobs",[]).includes(e)}function at(e){const t=r.get("saved_jobs",[]);t.includes(e)||r.set("saved_jobs",[...t,e])}function rt(e){r.set("saved_jobs",r.get("saved_jobs",[]).filter(t=>t!==e))}function lt(e){return r.get("dismissed_jobs",[]).includes(e)}function ct(e){const t=r.get("dismissed_jobs",[]);t.includes(e)||r.set("dismissed_jobs",[...t,e])}function dt(e,t){const i=r.get("pipeline",{});i.saved||(i.saved=[]);const o=r.get("jobs_ranked",[]).find(s=>s.id===e);o&&(i.saved.some(s=>s.jobId===e)||(i.saved.push({jobId:e,title:o.title,company:o.company,url:o.url,addedAt:new Date().toISOString(),notes:""}),r.set("pipeline",i)))}const S={refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="23,4 23,10 17,10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',external:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',briefcase:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>',bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21h6m-6-3h6m-5.27-4A4 4 0 018 10a4 4 0 118 0 4 4 0 01-2.73 3.99L13 17H11l-.27-.01z"/></svg>'};let v=[],D=[],b=A,C="all",Y="match",U="",w={};async function pt(e){w=e,ot(w);const t=document.getElementById("page-dashboard");t&&(t.innerHTML=ut(e),vt(),await ge(!1),mt())}function ut(e){return`
    <div class="dashboard-greeting">
      <div class="greeting-text">${$e(e.name)}</div>
      <div class="greeting-sub">Here's your personalized job feed, ranked for your profile.</div>
    </div>
    <div class="stats-grid" id="stats-grid">
      ${gt()}
    </div>
    <div class="dashboard-grid">
      <div class="dashboard-main">
        <div class="feed-controls">
          <div class="search-bar" style="flex:1;min-width:200px">
            ${S.search}
            <input class="form-input" id="job-search" placeholder="Search jobs, companies, skills…"
              oninput="window._dashboard.onSearch(this.value)">
          </div>
          <div class="feed-sort">
            <label>Sort:</label>
            <select class="form-input" onchange="window._dashboard.onSort(this.value)">
              <option value="match">Best Match</option>
              <option value="date">Most Recent</option>
              <option value="company">Company A–Z</option>
            </select>
          </div>
        </div>
        <div class="filter-row" style="margin-bottom:var(--space-4)">
          ${["all","remote","onsite","hybrid","kenya"].map(t=>`
            <button class="filter-pill${t==="all"?" active":""}"
              onclick="window._dashboard.onFilter('${t}')">
              ${t==="all"?"All Jobs":t==="kenya"?"Kenya":t.charAt(0).toUpperCase()+t.slice(1)}
            </button>`).join("")}
        </div>
        <div class="refresh-bar">
          <span id="last-refresh-label">Loading…</span>
          <button class="refresh-btn" id="refresh-btn" onclick="window._dashboard.refresh()">
            ${S.refresh} Refresh
          </button>
        </div>
        <div class="job-feed" id="job-feed"></div>
      </div>
      <div class="dashboard-sidebar-right" id="dashboard-right"></div>
    </div>`}function gt(){return["Total Jobs","New Today","Great Matches","Applied"].map(e=>`
    <div class="stat-card">
      <div class="skeleton skeleton-line short" style="height:28px;margin-bottom:6px"></div>
      <div class="stat-label">${e}</div>
    </div>`).join("")}function vt(){const e=document.getElementById("job-feed");e&&(e.innerHTML=Array(4).fill(0).map(()=>`
    <div class="skeleton-card">
      <div style="display:flex;gap:12px;margin-bottom:12px">
        <div class="skeleton" style="width:44px;height:44px;border-radius:10px;flex-shrink:0"></div>
        <div style="flex:1">
          <div class="skeleton skeleton-line medium" style="margin-bottom:8px"></div>
          <div class="skeleton skeleton-line short"></div>
        </div>
      </div>
      <div class="skeleton skeleton-line full"></div>
    </div>`).join(""))}async function ge(e=!1){const t=document.getElementById("refresh-btn");t&&t.classList.add("spinning");try{const i=await de(e),n=v.length;if(v=z(i,w),r.set("jobs_ranked",v),e&&n>0){const o=v.filter(s=>!ie().some(a=>a.id===s.id));o.length&&ue(o,w)}ne(),M(),ft()}catch{v=z(ie(),w),r.set("jobs_ranked",v),M(),ne()}finally{t&&t.classList.remove("spinning")}}function ne(){const e=document.getElementById("stats-grid");if(!e)return;r.get("saved_jobs",[]).length;const t=r.get("pipeline",{}),i=(t.applied||[]).length;(t.interview||[]).length+(t.phone_screen||[]).length;const n=v.filter(a=>a.matchScore>=80).length,o=v.filter(a=>{const c=new Date(a.postedDate);return Date.now()-c<864e5}).length,s=[{value:v.length,label:"Total Jobs",change:null},{value:o,label:"New Today",change:null},{value:n,label:"Great Matches",change:null,color:"var(--green)"},{value:i,label:"Applied",change:null,color:"var(--blue)"}];e.innerHTML=s.map(a=>`
    <div class="stat-card">
      <div class="stat-value" style="${a.color?`color:${a.color}`:""}">${a.value}</div>
      <div class="stat-label">${a.label}</div>
    </div>`).join("")}function M(){let e=[...v];const t=r.get("dismissed_jobs",[]);if(e=e.filter(i=>!t.includes(i.id)),U){const i=U.toLowerCase();e=e.filter(n=>n.title.toLowerCase().includes(i)||n.company.toLowerCase().includes(i)||n.description.toLowerCase().includes(i)||(n.skills||[]).some(o=>o.toLowerCase().includes(i)))}C==="remote"&&(e=e.filter(i=>i.type==="remote")),C==="onsite"&&(e=e.filter(i=>i.type==="onsite")),C==="hybrid"&&(e=e.filter(i=>i.type==="hybrid")),C==="kenya"&&(e=e.filter(i=>(i.location||"").toLowerCase().includes("kenya"))),Y==="date"&&e.sort((i,n)=>new Date(n.postedDate)-new Date(i.postedDate)),Y==="company"&&e.sort((i,n)=>i.company.localeCompare(n.company)),D=e,ve()}function ve(){const e=document.getElementById("job-feed");if(!e)return;const t=D.slice(0,b);if(!t.length){e.innerHTML=`<div class="empty-state">
      ${S.briefcase}
      <h3>No jobs found</h3>
      <p>Try adjusting your search or filters.</p>
    </div>`;return}if(e.innerHTML=t.map(i=>nt(i,w)).join(""),D.length>b){const i=document.createElement("button");i.className="load-more-btn",i.textContent=`Show more (${D.length-b} remaining)`,i.onclick=()=>{b+=A,ve()},e.appendChild(i)}}function mt(){const e=document.getElementById("dashboard-right");if(!e)return;const t=Ve(v,w.skills||[]),i=We();e.innerHTML=`
    <div>
      <div class="widget">
        <div class="widget-title">Quick Search</div>
        <div class="quick-links">
          ${ke.map(n=>`
            <a class="quick-link-item" href="${m(n.url)}" target="_blank" rel="noopener">
              ${S.external}
              <span>${n.name}</span>
              <span class="external-icon">${S.external}</span>
            </a>`).join("")}
        </div>
      </div>

      ${t.length?`
      <div class="widget">
        <div class="widget-title">Your Skill Coverage</div>
        <div class="skill-overview">
          ${t.slice(0,6).map(n=>`
            <div class="skill-row">
              <span class="skill-row-label" title="${n.skill}">${n.skill}</span>
              <div class="skill-bar-track">
                <div class="skill-bar-fill ${n.pct>=50?"high":n.pct>=25?"medium":"low"}"
                  style="width:${n.pct}%"></div>
              </div>
              <span class="skill-row-pct">${n.pct}%</span>
            </div>`).join("")}
        </div>
      </div>`:""}

      <div class="widget">
        <div class="widget-title">${S.bulb} Career Insight</div>
        <div class="market-tip">${i}</div>
      </div>
    </div>`}function ft(){const e=document.getElementById("last-refresh-label");e&&(e.textContent=`${v.length} jobs · Updated now`)}const ht=Le(e=>{U=e,b=A,M()},300);window._dashboard={onSearch:ht,onFilter(e){C=e,b=A,document.querySelectorAll(".filter-pill").forEach(t=>{t.classList.toggle("active",t.textContent.trim().toLowerCase().replace(/\s/g,"")===e||e==="all"&&t.textContent.trim()==="All Jobs")}),M()},onSort(e){Y=e,M()},async refresh(){b=A,await ge(!0),f("Jobs refreshed",`${v.length} jobs loaded`,"success",2500)}};const B={trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>',note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>'};function me(){const e=r.get("pipeline",{});r.get("jobs_ranked",[]);const t=Z.reduce((s,a)=>(s[a.id]=(e[a.id]||[]).length,s),{}),i=Object.values(t).reduce((s,a)=>s+a,0),n=(t.interview||0)+(t.phone_screen||0),o=t.offer||0;return`
    <div class="pipeline-stats">
      <div class="pipeline-stat">
        <div class="pipeline-stat-value">${i}</div>
        <div class="pipeline-stat-label">Total Applications</div>
      </div>
      <div class="pipeline-stat">
        <div class="pipeline-stat-value">${t.applied||0}</div>
        <div class="pipeline-stat-label">Applied</div>
      </div>
      <div class="pipeline-stat">
        <div class="pipeline-stat-value" style="color:var(--indigo)">${n}</div>
        <div class="pipeline-stat-label">Interviews</div>
      </div>
      <div class="pipeline-stat">
        <div class="pipeline-stat-value" style="color:var(--green)">${o}</div>
        <div class="pipeline-stat-label">Offers</div>
      </div>
    </div>
    <div class="pipeline-board" id="pipeline-board">
      ${Z.map(s=>yt(s,e[s.id]||[])).join("")}
    </div>`}function yt(e,t){return`
    <div class="pipeline-column" data-column="${e.id}">
      <div class="column-header">
        <div class="column-dot" style="background:${e.color}"></div>
        <span class="column-title">${e.label}</span>
        <span class="column-count">${t.length}</span>
      </div>
      <div class="column-cards" data-column="${e.id}"
           ondragover="event.preventDefault();this.classList.add('drag-over')"
           ondragleave="this.classList.remove('drag-over')"
           ondrop="window._pipeline.onDrop(event,'${e.id}')">
        ${t.map(i=>bt(i,e)).join("")}
        <div class="add-card-zone" onclick="window._pipeline.promptAddCard('${e.id}')">
          ${B.plus} Add card
        </div>
      </div>
    </div>`}function bt(e,t){return`
    <div class="pipeline-card" draggable="true" id="pcard-${e.jobId||e.id}"
         data-job-id="${e.jobId||e.id}" data-column="${t.id}"
         ondragstart="window._pipeline.onDragStart(event)">
      <div class="pipeline-card-title">${m(e.title)}</div>
      <div class="pipeline-card-company">${m(e.company)}</div>
      ${e.notes?`<div class="pipeline-card-note">${m(e.notes)}</div>`:""}
      <div class="pipeline-card-footer">
        <span class="pipeline-card-date">${V(e.addedAt)}</span>
        <div class="pipeline-card-actions">
          <button class="pipeline-icon-btn" title="Add note"
            onclick="window._pipeline.editNote('${e.jobId||e.id}','${t.id}')">${B.note}</button>
          ${e.url?`<a class="pipeline-icon-btn" href="${m(e.url)}" target="_blank" rel="noopener" title="View job">${B.link}</a>`:""}
          <button class="pipeline-icon-btn" title="Remove"
            onclick="window._pipeline.removeCard('${e.jobId||e.id}','${t.id}')"
            style="color:var(--red)">${B.trash}</button>
        </div>
      </div>
    </div>`}function fe(){let e=null,t=null;window._pipeline={onDragStart(i){const n=i.currentTarget;e=n.dataset.jobId,t=n.dataset.column,n.classList.add("dragging"),i.dataTransfer.effectAllowed="move"},onDrop(i,n){i.preventDefault(),i.currentTarget.classList.remove("drag-over"),document.querySelectorAll(".pipeline-card.dragging").forEach(o=>o.classList.remove("dragging")),e&&(wt(e,t,n),e=null,t=null,_())},removeCard(i,n){const o=r.get("pipeline",{});o[n]&&(o[n]=o[n].filter(a=>(a.jobId||a.id)!==i),r.set("pipeline",o));const s=r.get("saved_jobs",[]);r.set("saved_jobs",s.filter(a=>a!==i)),_(),f("Card removed","","info",2e3)},editNote(i,n){const o=prompt("Add a note for this application:");if(o===null)return;const s=r.get("pipeline",{}),c=(s[n]||[]).find(y=>(y.jobId||y.id)===i);c&&(c.notes=o,r.set("pipeline",s),_())},promptAddCard(i){const n=prompt("Job title:");if(!n)return;const o=prompt("Company name:")||"",s=r.get("pipeline",{});s[i]||(s[i]=[]),s[i].push({id:J(),jobId:J(),title:n,company:o,url:"",addedAt:new Date().toISOString(),notes:""}),r.set("pipeline",s),_()}}}function wt(e,t,i){if(t===i)return;const n=r.get("pipeline",{}),o=n[t]||[],s=o.findIndex(c=>(c.jobId||c.id)===e);if(s===-1)return;const[a]=o.splice(s,1);n[t]=o,n[i]||(n[i]=[]),n[i].push(a),r.set("pipeline",n),f(`Moved to ${i.replace("_"," ")}`,a.title,"success",2e3)}function _(){const e=document.getElementById("page-pipeline");if(!e||!e.classList.contains("active"))return;const t=e.querySelector(".pipeline-content");t&&(t.innerHTML=me()),fe()}function kt(e){return`
    <div style="max-width:600px">
      <div class="card" style="margin-bottom:var(--space-6)">
        <div style="padding:var(--space-6)">
          <div class="section-title" style="margin-bottom:var(--space-5)">Profile</div>
          <div style="display:flex;flex-direction:column;gap:var(--space-5)">
            <div class="form-group">
              <label class="form-label">Your name</label>
              <input class="form-input" id="set-name" type="text" value="${e.name||""}">
            </div>
            <div class="form-group">
              <label class="form-label">Experience level</label>
              <select class="form-input" id="set-level">
                <option value="junior"     ${e.experienceLevel==="junior"?"selected":""}>Junior (0–2 years)</option>
                <option value="junior_mid" ${e.experienceLevel==="junior_mid"?"selected":""}>Junior–Mid (1–4 years)</option>
                <option value="mid"        ${e.experienceLevel==="mid"?"selected":""}>Mid-level (3–6 years)</option>
                <option value="senior"     ${e.experienceLevel==="senior"?"selected":""}>Senior (6+ years)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Skills (comma separated)</label>
              <input class="form-input" id="set-skills" type="text"
                value="${(e.skills||[]).join(", ")}"
                placeholder="Python, React, Networking…">
            </div>
            <div class="form-group">
              <label class="form-label">Preferred job titles (comma separated)</label>
              <input class="form-input" id="set-titles" type="text"
                value="${(e.preferredTitles||[]).join(", ")}"
                placeholder="Network Engineer, Software Developer…">
            </div>
            <div class="form-group">
              <label class="form-label">Target companies (comma separated)</label>
              <input class="form-input" id="set-companies" type="text"
                value="${(e.targetCompanies||[]).join(", ")}"
                placeholder="Safaricom, Nokia, Microsoft…">
            </div>
            <div class="form-group">
              <label class="form-label">Location preferences</label>
              <div style="display:flex;gap:var(--space-2);flex-wrap:wrap">
                ${["Kenya","Remote","Worldwide"].map(t=>`
                  <button class="filter-pill${(e.locationPreferences||[]).includes(t)?" active":""}"
                    onclick="this.classList.toggle('active');window._settings.toggleLoc('${t}',this.classList.contains('active'))">
                    ${t}</button>`).join("")}
              </div>
            </div>
          </div>
          <div style="margin-top:var(--space-6)">
            <button class="btn btn-primary" onclick="window._settings.saveProfile()">Save changes</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:var(--space-6)">
        <div style="padding:var(--space-6)">
          <div class="section-title" style="margin-bottom:var(--space-5)">Notifications</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-4)">
            <div>
              <div style="font-size:var(--text-sm);font-weight:var(--weight-medium);color:var(--text-primary)">Browser notifications</div>
              <div style="font-size:var(--text-xs);color:var(--text-tertiary);margin-top:2px">Get notified when new high-match jobs appear</div>
            </div>
            <button class="btn ${e.notificationsEnabled?"btn-primary":"btn-secondary"} btn-sm"
              id="notif-toggle-btn" onclick="window._settings.toggleNotifications()">
              ${e.notificationsEnabled?"Enabled":"Enable"}
            </button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:var(--space-6)">
        <div style="padding:var(--space-6)">
          <div class="section-title" style="margin-bottom:var(--space-5)">Data</div>
          <div style="display:flex;flex-direction:column;gap:var(--space-3)">
            <button class="btn btn-secondary" onclick="window._settings.exportData()">Export all data (JSON)</button>
            <button class="btn btn-secondary" onclick="window._settings.clearCache()">Clear job cache (force refresh)</button>
            <button class="btn btn-danger" onclick="window._settings.resetApp()">Reset everything</button>
          </div>
        </div>
      </div>

      <div style="font-size:var(--text-xs);color:var(--text-disabled);text-align:center;padding-bottom:var(--space-8)">
        PersonaHire v1.0 · Built for Boniface Mundia
      </div>
    </div>`}function xt(e,t){let i=[...e.locationPreferences||[]];window._settings={toggleLoc(n,o){o?i.includes(n)||i.push(n):i=i.filter(s=>s!==n)},saveProfile(){var l,p,$,k,X;const n=((l=document.getElementById("set-name"))==null?void 0:l.value.trim())||e.name,o=((p=document.getElementById("set-level"))==null?void 0:p.value)||e.experienceLevel,s=($=document.getElementById("set-skills"))==null?void 0:$.value.split(",").map(E=>E.trim()).filter(Boolean),a=(k=document.getElementById("set-titles"))==null?void 0:k.value.split(",").map(E=>E.trim()).filter(Boolean),c=(X=document.getElementById("set-companies"))==null?void 0:X.value.split(",").map(E=>E.trim()).filter(Boolean),y={...e,name:n,experienceLevel:o,skills:s,preferredTitles:a,targetCompanies:c,locationPreferences:i};r.set("user_profile",y),r.remove("jobs_cache"),f("Profile saved","Your dashboard will refresh with new rankings","success"),t(y)},async toggleNotifications(){if(await Xe()){const o={...e,notificationsEnabled:!0};r.set("user_profile",o);const s=document.getElementById("notif-toggle-btn");s&&(s.className="btn btn-primary btn-sm",s.textContent="Enabled"),f("Notifications enabled","You'll be notified of new matches","success")}else f("Permission denied","Please allow notifications in your browser settings","warning")},exportData(){const n={profile:r.get("user_profile"),savedJobs:r.get("saved_jobs"),pipeline:r.get("pipeline"),dismissedJobs:r.get("dismissed_jobs"),alerts:r.get("alerts")},o=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),s=URL.createObjectURL(o),a=document.createElement("a");a.href=s,a.download="personahire-export.json",a.click(),URL.revokeObjectURL(s),f("Data exported","","success",2e3)},clearCache(){r.remove("jobs_cache"),f("Cache cleared","Jobs will refresh on next load","info",2e3)},resetApp(){confirm("This will delete all your data. Are you sure?")&&(r.clear(),window.location.reload())}}}const h={logo:'<svg viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#0a84ff"/><path d="M12 20h16M20 12v16" stroke="white" stroke-width="2.5" stroke-linecap="round"/></svg>',dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',pipeline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="2" y="4" width="6" height="16" rx="2"/><rect x="10" y="4" width="6" height="12" rx="2"/><rect x="18" y="4" width="4" height="8" rx="2"/></svg>',insights:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>',alerts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5.75.76 1.23 1.52 1.41 2.5"/></svg>'},St=[{id:"dashboard",label:"Dashboard",icon:h.dashboard},{id:"pipeline",label:"Applications",icon:h.pipeline},{id:"insights",label:"Insights",icon:h.insights},{id:"alerts",label:"Alerts",icon:h.alerts,badge:!0},{id:"settings",label:"Settings",icon:h.settings}];let W="dashboard",L=null;function $t(e){var i;const t=Ee(e.name);return`
    <div class="app-layout">
      <aside class="sidebar">
        <a class="sidebar-brand" href="#dashboard">
          ${h.logo}
          <span class="sidebar-brand-text">PersonaHire</span>
        </a>
        <nav class="sidebar-nav">
          ${St.map(n=>`
            <button class="nav-item${n.id==="dashboard"?" active":""}"
              data-page="${n.id}" onclick="window._app.navigate('${n.id}')">
              ${n.icon}
              <span>${n.label}</span>
              ${n.badge?'<span class="nav-badge" data-for="alerts" style="display:none">0</span>':""}
            </button>`).join("")}
        </nav>
        <div class="sidebar-footer">
          <div class="user-avatar-row" onclick="window._app.navigate('settings')">
            <div class="user-avatar">${t}</div>
            <div class="user-info">
              <div class="user-name">${e.name}</div>
              <div class="user-role">${((i=e.experienceLevel)==null?void 0:i.replace("_","–"))||"Engineer"}</div>
            </div>
          </div>
        </div>
      </aside>

      <main class="main-content">
        <div id="page-dashboard" class="page active">
          <div style="padding:var(--space-8)">Loading dashboard…</div>
        </div>
        <div id="page-pipeline" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Applications</h1>
            <p class="page-subtitle">Track your job application pipeline</p>
          </div>
          <div class="pipeline-content"></div>
        </div>
        <div id="page-insights" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Insights</h1>
            <p class="page-subtitle">AI-powered market analysis for your skills</p>
          </div>
          <div id="insights-content"></div>
        </div>
        <div id="page-alerts" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Alerts</h1>
            <p class="page-subtitle">Notifications and activity history</p>
          </div>
          <div id="alerts-content"></div>
        </div>
        <div id="page-settings" class="page" style="padding:var(--space-8)">
          <div class="page-header">
            <h1 class="page-title">Settings</h1>
            <p class="page-subtitle">Manage your profile and preferences</p>
          </div>
          <div id="settings-content"></div>
        </div>
      </main>
    </div>`}function Et(e){const t=r.get("jobs_ranked",[]);if(!t.length)return`<div class="empty-state">
      ${h.chart}
      <h3>No data yet</h3>
      <p>Visit the Dashboard first to load job data.</p>
    </div>`;const i=t.length,n=t.filter(l=>l.type==="remote").length,o=t.filter(l=>(l.location||"").toLowerCase().includes("kenya")).length,s=t.filter(l=>l.matchScore>=80).length,a=t.filter(l=>l.matchScore>=60&&l.matchScore<80).length,c={};for(const l of t)for(const p of l.skills||[])c[p]=(c[p]||0)+1;const y=Object.entries(c).sort((l,p)=>p[1]-l[1]).slice(0,10);return`
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--space-6)">
      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">${h.chart} Market Overview</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-4)">
          ${[{label:"Total jobs loaded",value:i,color:""},{label:"Remote positions",value:n,color:"var(--teal)"},{label:"Kenya-based roles",value:o,color:"var(--green)"},{label:"Excellent matches",value:s,color:"var(--green)"},{label:"Good matches",value:a,color:"var(--blue)"}].map(l=>`
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:var(--text-sm);color:var(--text-secondary)">${l.label}</span>
              <span style="font-size:var(--text-base);font-weight:var(--weight-semibold);color:${l.color||"var(--text-primary)"}">${l.value}</span>
            </div>`).join("")}
        </div>
      </div>

      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">${h.chart} In-Demand Skills</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-3)">
          ${y.map(([l,p])=>{const $=Math.round(p/i*100),k=(e.skills||[]).includes(l);return`
              <div style="display:flex;align-items:center;gap:var(--space-3)">
                <span style="font-size:var(--text-xs);color:${k?"var(--green)":"var(--text-secondary)"};width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${k?"✓ ":""}${l}
                </span>
                <div style="flex:1;height:4px;background:var(--bg-tertiary);border-radius:2px">
                  <div style="width:${$}%;height:100%;background:${k?"var(--green)":"var(--blue)"};border-radius:2px"></div>
                </div>
                <span style="font-size:var(--text-xs);color:var(--text-tertiary);width:28px;text-align:right">${$}%</span>
              </div>`}).join("")}
        </div>
      </div>

      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">${h.bulb} Career Advice</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-3)">
          ${["Your Telecom + Python combination is rare and valuable — highlight both in every application.","Safaricom, Liquid Telecom, and Airtel Kenya post jobs directly on their websites, often before job boards.","CCNA/CCNP certification significantly increases salaries for network engineering roles by 20–40%.","For remote global roles, a clean LinkedIn profile with 500+ connections improves recruiter outreach dramatically.","Upwork and Toptal accept entry-level engineers with strong portfolios — consider building 2–3 showcase projects."].map(l=>`
            <div style="display:flex;gap:var(--space-3);padding:var(--space-3);background:var(--bg-secondary);border-radius:var(--radius-md)">
              <span style="color:var(--blue);margin-top:1px;flex-shrink:0">${h.bulb}</span>
              <span style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.6">${l}</span>
            </div>`).join("")}
        </div>
      </div>

      <div class="card" style="padding:var(--space-6)">
        <div class="widget-title" style="margin-bottom:var(--space-5)">Match Distribution</div>
        ${[{label:"Excellent (80+)",count:s,color:"var(--green)"},{label:"Good (60–79)",count:a,color:"var(--blue)"},{label:"Possible (40–59)",count:t.filter(l=>l.matchScore>=40&&l.matchScore<60).length,color:"var(--orange)"},{label:"Low (<40)",count:t.filter(l=>l.matchScore<40).length,color:"var(--separator-opaque)"}].map(l=>{const p=i>0?Math.round(l.count/i*100):0;return`
            <div style="margin-bottom:var(--space-3)">
              <div style="display:flex;justify-content:space-between;margin-bottom:5px">
                <span style="font-size:var(--text-xs);color:var(--text-secondary)">${l.label}</span>
                <span style="font-size:var(--text-xs);color:var(--text-tertiary)">${l.count} (${p}%)</span>
              </div>
              <div style="height:6px;background:var(--bg-tertiary);border-radius:3px">
                <div style="width:${p}%;height:100%;background:${l.color};border-radius:3px;transition:width 0.8s"></div>
              </div>
            </div>`}).join("")}
      </div>
    </div>`}function he(){const e=document.getElementById("settings-content");e&&(e.innerHTML=kt(L),xt(L,t=>{L=t,he()}))}window._app={navigate(e){if(W===e)return;W=e,document.querySelectorAll(".page").forEach(n=>n.classList.remove("active")),document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));const t=document.getElementById(`page-${e}`),i=document.querySelector(`.nav-item[data-page="${e}"]`);if(t&&t.classList.add("active"),i&&i.classList.add("active"),window.location.hash=e,e==="pipeline"){const n=t==null?void 0:t.querySelector(".pipeline-content");n&&(n.innerHTML=me(),fe())}if(e==="insights"){const n=document.getElementById("insights-content");n&&(n.innerHTML=Et(L))}if(e==="alerts"){const n=document.getElementById("alerts-content");n&&(n.innerHTML=et())}e==="settings"&&he()}};function Ct(e){setInterval(async()=>{try{const t=await de(!0),i=z(t,e),n=r.get("jobs_ranked",[]),o=i.filter(s=>!n.some(a=>a.id===s.id)&&(s.matchScore||0)>=70);o.length&&ue(o,e),r.set("jobs_ranked",i)}catch{}},Se)}async function Lt(){await new Promise(t=>setTimeout(t,700));const e=document.getElementById("loading-screen");e&&(e.classList.add("fade-out"),await new Promise(t=>setTimeout(t,350)),e.remove()),Me(async t=>{L=t;const i=document.getElementById("app");i.innerHTML=$t(t);const n=window.location.hash.replace("#","")||"dashboard";W="dashboard",await pt(t),n!=="dashboard"&&setTimeout(()=>window._app.navigate(n),100),Q(),t.notificationsEnabled&&Ct(t)})}Lt();
