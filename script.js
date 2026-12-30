const $ = (id) => document.getElementById(id);
const safe = (value='') => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const link = (url, label, extra='') => url ? `<a href="${safe(url)}" ${extra}>${safe(label)}</a>` : '';
async function load(file){ const r=await fetch(`content/${file}.json`,{cache:'no-store'}); if(!r.ok) throw new Error(`Unable to load ${file}.json`); return r.json(); }
function tags(items=[]){return `<div class="tag-list">${items.map(x=>`<span>${safe(x)}</span>`).join('')}</div>`;}
function renderProfile(p){
 const full=p.name||'Hafiz Hawarizmi';

 $('brand-name').textContent=(p.short_name||full).toUpperCase();
 $('footer-name').textContent=(p.short_name||full).toUpperCase();
 $('copyright-name').textContent=full;

 $('hero-title').textContent=p.hero_title||'';
 $('hero-emphasis').textContent=p.hero_emphasis||'';
 $('hero-intro').textContent=p.hero_intro||'';
 $('hero-focus').textContent=p.focus||'';
 $('hero-location').textContent=p.location||'';
 $('availability').textContent='● '+(p.availability_label||'AVAILABLE FOR CONNECTION');
 $('hero-linkedin').href=p.linkedin_url||'#';

 const heroVisual=document.querySelector('.hero-visual');

 if(p.hero_image){
   heroVisual.innerHTML=`
     <div class="visual-top">
       <span>SECURITY / PROFILE</span>
       <span class="live-dot">●</span>
     </div>

     <div class="hero-photo-wrap">
       <div class="hero-photo-orbit"></div>
       <img
         class="hero-photo"
         src="${safe(p.hero_image)}"
         alt="${safe(full)}"
       >
       <div class="hero-photo-label">
         <span>CYBERSECURITY PROFESSIONAL</span>
         <strong>BLUE TEAM · IT SECURITY · GRC</strong>
       </div>
     </div>

     <div class="visual-bottom">
       <span>DEFENSE IN DEPTH</span>
       <span>01 — 07</span>
     </div>
   `;
 }

 $('about-copy').innerHTML=`
   <p class="large-copy">${safe(p.about_lead||'')}</p>
   ${(p.about_paragraphs||[]).map(t=>`<p>${safe(t)}</p>`).join('')}
 `;

 $('about-facts').innerHTML=(p.about_facts||[]).map((f,i)=>`
   <div class="fact">
     <span class="fact-number">${String(i+1).padStart(2,'0')}</span>
     <div>
       <strong>${safe(f.title)}</strong>
       <p>${safe(f.description)}</p>
     </div>
   </div>
 `).join('');
}
function renderSkills(s){$('skills-grid').innerHTML=(s.groups||[]).map((g,i)=>`<article class="skill-card"><div class="skill-icon">${['⌁','◈','⌕','▦','◎','⌘'][i%6]}</div><span class="card-kicker">${safe(g.kicker)}</span><h3>${safe(g.title)}</h3><p>${safe(g.description)}</p>${tags(g.tags)}</article>`).join('');}
function renderProjects(p){$('projects-list').innerHTML=(p.items||[]).map((x,i)=>`<article class="project-card"><div class="project-number">P / ${String(i+1).padStart(2,'0')}</div><div class="project-main"><div class="project-type">${safe(x.category)}</div><h3>${safe(x.title)}</h3><p>${safe(x.description)}</p>${tags(x.tools)}${x.url?`<p class="project-link">${link(x.url,'View project ↗','target="_blank" rel="noreferrer"')}</p>`:''}${x.image?`<p class="project-link">${link(x.image,'View project evidence ↗','target="_blank" rel="noreferrer"')}</p>`:''}</div><div class="project-status">${safe(x.status||'PROJECT')}<br><span>${String(i+1).padStart(2,'0')}</span></div></article>`).join(''); $('projects-note').innerHTML=`<span>NOTE</span> ${safe(p.note||'Add project evidence and describe the actual work completed.')}`;}
function renderExperience(e){$('experience-list').innerHTML=(e.items||[]).map(x=>`<article class="timeline-item"><div class="timeline-date">${safe(x.date)}</div><div class="timeline-marker"></div><div class="timeline-content"><div class="role-top"><h3>${safe(x.role)}</h3><span class="role-type">${safe(x.type)}</span></div><h4>${safe(x.company)} · ${safe(x.location)}</h4><ul>${(x.highlights||[]).map(h=>`<li>${safe(h)}</li>`).join('')}</ul></div></article>`).join('');}
function renderCerts(c){$('certifications-list').innerHTML=(c.items||[]).map(x=>`<div class="cert-item"><span class="cert-mark">${safe(x.acronym)}</span><div><strong>${safe(x.name)}</strong><small>${safe(x.issuer||'Issuer not specified')}${x.year?' · '+safe(x.year):''}</small></div>${x.url?link(x.url,'↗','class="cert-arrow" target="_blank" rel="noreferrer"'):''}</div>`).join('');$('certifications-note').innerHTML=`<span>VERIFY</span> ${safe(c.note||'Verify credential titles and issuers before publishing.')}`;}
function renderEducation(e){$('education-list').innerHTML=(e.items||[]).map(x=>`<div class="education-card"><div class="edu-symbol">TU</div><div><span class="card-kicker">${safe(x.period)}</span><h3>${safe(x.degree)}</h3><h4>${safe(x.institution)}</h4><p>${safe(x.details)}</p></div><span class="edu-location">${safe(x.location)}</span></div>`).join('');}
function renderContact(c){$('contact-headline').textContent=c.headline||'Let’s make security matter.'; $('contact-description').textContent=c.description||''; $('contact-links').innerHTML=`${c.linkedin_url?`<a href="${safe(c.linkedin_url)}" target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>${safe(c.linkedin_label||'Connect professionally ↗')}</strong></a>`:''}${c.github_url?`<a href="${safe(c.github_url)}" target="_blank" rel="noreferrer"><span>GITHUB</span><strong>${safe(c.github_label||'Explore repositories ↗')}</strong></a>`:''}${c.email?`<a href="mailto:${safe(c.email)}"><span>EMAIL</span><strong>${safe(c.email_label||'Send a message ↗')}</strong></a>`:''}`;}
(async()=>{try{const [p,e,c,pr,s,ed,co]=await Promise.all(['profile','experience','certifications','projects','skills','education','contact'].map(load));renderProfile(p);renderExperience(e);renderCerts(c);renderProjects(pr);renderSkills(s);renderEducation(ed);renderContact(co);}catch(err){console.error(err);document.querySelector('main').insertAdjacentHTML('afterbegin','<p class="content-error">Some portfolio content could not be loaded. Please refresh the page later.</p>');}
 $('year').textContent=new Date().getFullYear();$('hero-year').textContent=new Date().getFullYear();const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));})();
