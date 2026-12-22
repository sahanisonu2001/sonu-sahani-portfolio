const skillData={
 quality:[
  ["Quality Control","Inspection, defect identification and quality checkpoints across manufacturing processes."],
  ["CT Scanning","Hands-on use of CT scanning systems to support cell quality and product reliability."],
  ["PFMEA & Control Plans","Working with cross-functional teams on PFMEA and Control Plans."],
  ["Process Validation","Supporting process validation, equipment calibration and quality improvement."],
  ["HIRA & IMS Audits","HIRA and Aspect-Impact audits under Integrated Management Systems."],
  ["Kaizen & 5S","Continuous improvement and workplace organization initiatives."]
 ],
 production:[
  ["Cell Formation & Assembly","Experience across lithium-ion cell formation, assembly and manufacturing."],
  ["Process Optimization","Improving yield, reducing defects and strengthening operational efficiency."],
  ["Plan vs. Actual","Monitoring process yield and reviewing production performance against plan."],
  ["Downtime Reduction","Understanding conveyor and machine interlock issues to prevent avoidable downtime."],
  ["Cross-functional Teams","Collaborating with process engineers and CFTs to solve manufacturing issues."],
  ["Lab Infrastructure","Setting up testing infrastructure, including installation and validation."]
 ],
 analytics:[
  ["Power BI","Production and quality data analysis, trend identification and interactive dashboards."],
  ["Excel Query","Using Excel for data analysis and production/quality reporting."],
  ["Data Analysis","Identifying abnormalities and supporting data-driven decisions."],
  ["KPI Dashboards","Analyzing current and historical production data and measurement trends."],
  ["Power Point","Presentations and communication of information."],
  ["Basic SolidWorks","Basic exposure to SolidWorks."]
 ],
 systems:[
  ["ISO 14001","IMS training and audit experience aligned with ISO 14001."],
  ["ISO 45001","IMS training and audit experience aligned with ISO 45001."],
  ["PFMEA","Working with cross-functional teams to develop PFMEA."],
  ["Process Flow Diagrams","Developing Process Flow Diagrams (PFD) with cross-functional teams."],
  ["Control Plans","Contributing to Control Plan development and quality checkpoints."],
  ["Kaizen & 5S","Structured continuous improvement and workplace organization."]
 ]
};
const panel=document.getElementById('skillsPanel');
function renderSkills(key){panel.innerHTML=skillData[key].map((s,i)=>`<article class="skill-card" style="animation-delay:${i*45}ms"><span class="skill-number">0${i+1} / CAPABILITY</span><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('')}
renderSkills('quality');
document.querySelectorAll('.skill-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.skill-tab').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});btn.classList.add('active');btn.setAttribute('aria-selected','true');renderSkills(btn.dataset.skill)}));
const projects={
 dashboard:{category:'01 / DATA ANALYTICS · JAN 2025 – FEB 2025',title:'KPI, Measurement Value Trend & Cost Dashboard',body:`<p><b>Focus:</b> Production data analysis and decision support.</p><h3>What I worked on</h3><ul><li>Developed streamlined data models to identify trends, detect abnormalities and support data-driven decision-making.</li><li>Developed interactive dashboards to analyze current and historical production data.</li><li>Supported continuous process improvement by highlighting abnormal trends.</li></ul>`},
 downtime:{category:'02 / DOWNTIME REDUCTION · APR 2024',title:'Machine & Conveyor Error Downtime Reduction',body:`<p><b>Problem:</b> Material shifting on the conveyor triggered the minor sensor, stopping the conveyor and causing a machine interlock error.</p><h3>Process insight</h3><p>A 2-minute gap exists between the conveyor and machine errors. Resolving the conveyor issue within this window prevents the machine error.</p><h3>Improvement focus</h3><p>Use the available response window to address the conveyor issue before it escalates into a machine interlock error.</p>`},
 jig:{category:'03 / SAFETY IMPROVEMENT · AUG 2022',title:'Short Circuit Prevention Sliding Jig',body:`<p><b>Existing process:</b> A tray contains 30 cells arranged in 3 columns. The inspector picks each cell individually, inspects it under a microscope for visual defects, then returns it to its original location.</p><h3>Designed solution</h3><p>A sliding jig for cell inspection trays that exposes only the row under inspection while covering the remaining rows.</p><h3>Purpose</h3><p>Prevents accidental contact between cells during handling, reducing the risk of short circuits and improving inspection safety.</p>`}
};
const modal=document.getElementById('projectModal');
document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>{const p=projects[card.dataset.project];document.getElementById('modalCategory').textContent=p.category;document.getElementById('modalTitle').textContent=p.title;document.getElementById('modalBody').innerHTML=p.body;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Interactive software and equipment toolbox
const toolInfo={
 powerbi:{name:'Power BI',text:'Used for production and quality data analysis, KPI monitoring, trend visualisation and interactive dashboards.'},
 excel:{name:'Microsoft Excel',text:'Used for data analysis, reporting, production and quality tracking, and reviewing Plan vs. Actual performance.'},
 powerpoint:{name:'Microsoft PowerPoint',text:'Used to prepare structured presentations and communicate findings, project updates and improvement work.'},
 solidworks:{name:'SolidWorks',text:'Basic exposure to 3D CAD software, as listed in my resume.'},
 ct:{name:'CT Scanner',text:'Hands-on equipment exposure in lithium-ion cell manufacturing quality processes.'},
 cmm:{name:'CMM',text:'Hands-on exposure to coordinate measuring equipment as part of measurement and testing activities.'}
};
const toolDetail=document.getElementById('toolDetail');
document.querySelectorAll('.tool-card').forEach(card=>card.addEventListener('click',()=>{
 document.querySelectorAll('.tool-card').forEach(item=>item.classList.remove('active'));
 card.classList.add('active');
 const item=toolInfo[card.dataset.tool];
 toolDetail.innerHTML=`<strong>${item.name}</strong> <span>— ${item.text}</span>`;
 toolDetail.classList.remove('detail-pop');void toolDetail.offsetWidth;toolDetail.classList.add('detail-pop');
}));
// Reading progress line at the top of the page
const progress=document.getElementById('scrollProgress');
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%'}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
