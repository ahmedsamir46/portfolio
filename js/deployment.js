document.addEventListener("DOMContentLoaded",function(){const n=document.getElementById("cert-gallery");const a=document.querySelector(".cert-tabs");let s=[];const o=[{category:"ai",icon:"fas fa-brain",label:"AI"},{category:"back",icon:"fas fa-server",label:"Backend"},{category:"cyber",icon:"fas fa-shield-alt",label:"Security"},{category:"front",icon:"fas fa-code",label:"Frontend"},{category:"python",icon:"fab fa-python",label:"Python"},{category:"all",icon:"fas fa-certificate",label:"All"},{category:"others",icon:"fas fa-certificate",label:"Others"}];function i(){a.innerHTML="";o.filter(e=>e.category!=="all").forEach(e=>{const t=document.createElement("button");t.className="cert-tab";t.dataset.category=e.category;t.setAttribute("role","tab");t.setAttribute("aria-selected","false");t.innerHTML=`<i class="${e.icon}"></i> ${e.label}`;a.appendChild(t)});const e=o.find(e=>e.category==="all");if(e){const t=document.createElement("button");t.className="cert-tab";t.dataset.category=e.category;t.setAttribute("role","tab");t.setAttribute("aria-selected","false");t.innerHTML=`<i class="${e.icon}"></i> ${e.label}`;a.appendChild(t)}}fetch("data.json").then(e=>{if(!e.ok)throw new Error("Failed to load data");return e.json()}).then(e=>{s=e.certifications;i();const t=document.querySelectorAll(".cert-tab");if(t.length>0&&s.length>0){const a=Array.from(t).find(t=>t.dataset.category!=="all"&&s.some(e=>e.shortcut===t.dataset.category));const o=a||t[t.length-1];o.classList.add("active");o.setAttribute("aria-selected","true");c(o.dataset.category)}t.forEach(e=>{e.addEventListener("click",function(){t.forEach(e=>{e.classList.remove("active");e.setAttribute("aria-selected","false")});this.classList.add("active");this.setAttribute("aria-selected","true");c(this.dataset.category)})})})["catch"](e=>{console.error("Error:",e);n.innerHTML=`
                <div class="no-certs">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>Could not load certifications. Please refresh the page.</p>
                </div>
            `});function c(t){n.innerHTML="";if(t==="all"){s.forEach(a=>{a.cert.forEach((e,t)=>{r(e,a.category,t)})})}else{const a=s.find(e=>e.shortcut===t);if(a?.cert?.length){a.cert.forEach((e,t)=>{r(e,a.category,t)})}else{n.innerHTML=`
                    <div class="no-certs">
                        <i class="fas fa-certificate"></i>
                        <p>No certifications in this category yet</p>
                    </div>
                `}}}function r(e,t,a){const o=document.createElement("div");o.className="cert-card wow animate__fadeInUp";o.style.animationDelay=`${a*.04}s`;o.innerHTML=`
            <div class="cert-img-container">
                <img 
                    class="cert-img" 
                    src="${e.img}" 
                    alt="${e.alt||e.name}" 
                    loading="lazy"
                >
            </div>
            <div class="cert-content">
                <h3 class="cert-title">${e.name}</h3>
                <div class="cert-meta">
                    <span class="cert-category">${t}</span>
                    ${e.url?`
                    <a href="${e.url}" class="cert-link" target="_blank" rel="noopener noreferrer">
                        View <i class="fas fa-external-link-alt"></i>
                    </a>
                    `:""}
                </div>
            </div>
        `;n.appendChild(o)}});document.addEventListener("DOMContentLoaded",function(){const c=document.getElementById("contact-form");if(typeof toastr!=="undefined"){toastr.options={t:true,o:true,i:"toast-bottom-right",l:"5000"}}if(c){c.addEventListener("submit",function(e){e.preventDefault();const t=document.getElementById("name").value.trim();const a=document.getElementById("email").value.trim();const o=document.getElementById("message").value.trim();if(!t){if(typeof toastr!=="undefined")toastr.error("Please enter your name.","Validation Error");return}if(!a){if(typeof toastr!=="undefined")toastr.error("Please enter your email address.","Validation Error");return}const n=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;if(!n.test(a)){if(typeof toastr!=="undefined")toastr.error("Please enter a valid email format.","Validation Error");return}if(!o){if(typeof toastr!=="undefined")toastr.error("Please enter your message.","Validation Error");return}const s=document.getElementById("submit");const i=s.innerHTML;s.innerHTML='<span>Sending... <i class="fas fa-spinner fa-spin"></i></span>';s.disabled=true;emailjs.sendForm(import.meta.env.VITE_EMAILJS_SERVICE_ID,import.meta.env.VITE_EMAILJS_TEMPLATE_ID,this,import.meta.env.VITE_EMAILJS_PUBLIC_KEY).then(function(){if(typeof toastr!=="undefined")toastr.success("Your message has been sent successfully!","Success");c.reset()},function(e){if(typeof toastr!=="undefined")toastr.error("Failed to send message. Please try again later.","Error");console.log("FAILED...",e)})["finally"](function(){s.innerHTML=i;s.disabled=false})})}});document.addEventListener("DOMContentLoaded",()=>{const e=window.matchMedia("(pointer: fine)").matches&&window.innerWidth>991;if(!e)return;const t=document.querySelector(".cursor-dot");const a=document.querySelector(".cursor-ring");if(!t||!a)return;const o="a, button, input, textarea, select, label, .project-card, .serv, .skill-card, .timeline-content, .cert-card";const n={u:window.innerWidth/2,m:window.innerHeight/2,p:window.innerWidth/2,v:window.innerHeight/2,visible:false};document.body.classList.add("custom-cursor-enabled");function s(e,t,a){e.style.transform=`translate(${t}px, ${a}px) translate(-50%, -50%)`}function i(){n.p+=(n.u-n.p)*.16;n.v+=(n.m-n.v)*.16;s(a,n.p,n.v);requestAnimationFrame(i)}i();window.addEventListener("mousemove",e=>{n.u=e.clientX;n.m=e.clientY;s(t,n.u,n.m);if(!n.visible){n.visible=true;document.body.classList.add("cursor-visible")}});document.addEventListener("mouseover",e=>{if(e.target.closest(o)){document.body.classList.add("cursor-hovering")}});document.addEventListener("mouseout",e=>{if(e.target.closest(o)){document.body.classList.remove("cursor-hovering")}});document.addEventListener("mousedown",()=>{document.body.classList.add("cursor-pressed")});document.addEventListener("mouseup",()=>{document.body.classList.remove("cursor-pressed")});document.addEventListener("mouseleave",()=>{document.body.classList.remove("cursor-visible","cursor-hovering","cursor-pressed");n.visible=false});window.addEventListener("blur",()=>{document.body.classList.remove("cursor-visible","cursor-hovering","cursor-pressed");n.visible=false})});console.log("DEBUG: main.js v2.0 loaded");function e(){const a=[document.getElementById("theme-toggle-desktop"),document.getElementById("mobile-theme-toggle")];const o=document.body;const t=localStorage.getItem("theme")||"light";o.setAttribute("data-theme",t);a.forEach(e=>{if(e)n(e,t)});a.forEach(e=>{if(!e)return;e.addEventListener("click",()=>{const e=o.getAttribute("data-theme");const t=e==="light"?"dark":"light";o.setAttribute("data-theme",t);localStorage.setItem("theme",t);a.forEach(e=>{if(e)n(e,t)})})})}function n(e,t){const a=e.querySelector("i");if(t==="dark"){a.classList.replace("fa-moon","fa-sun")}else{a.classList.replace("fa-sun","fa-moon")}}e();window.h=function(t){setTimeout(()=>{const e=document.querySelectorAll(t+":not(.wow)");e.forEach((e,t)=>{e.classList.add("wow","animate__zoomIn");e.setAttribute("data-wow-delay",`${t%4*.05}s`);e.style.opacity="";e.style.transform="";e.style.transition=""});if(window.wow){window.wow.sync()}},30)};document.addEventListener("DOMContentLoaded",async function(){try{const t=await fetch("data.json");if(!t.ok)throw new Error("Failed to load data");const a=await t.json();const gallery=document.getElementById("projects-gallery");const o=document.querySelector(".project-tabs");if(o){o.style.display="none"}s(a.styles);i(a.projects,gallery)}catch(e){console.error("Error:",e);c(gallery)}});function s(e){const t=document.documentElement;t.style.setProperty("--background-color",e.colors.background);t.style.setProperty("--nav-color",e.colors.nav);t.style.setProperty("--heading-color",e.colors.heading);t.style.setProperty("--hover-heading",e.colors.hover);t.style.setProperty("--addition-color",e.colors.accent)}function i(e,a){a.innerHTML="";if(!e||e.length===0){a.innerHTML=`
        <div class="no-projects">
          <i class="fas fa-folder-open"></i>
          <p>No projects found</p>
        </div>
      `;return}e.forEach((e,t)=>{o(e,a,t)});if(window.h){window.h(".project-card")}if(window.wow){window.wow.sync()}}function o(e,t,a){const o=document.createElement("div");o.className="project-card wow animate__fadeInUp";o.style.animationDelay=`${a*.04}s`;let n="";if(e.repo){n+=`
      <a href="${e.repo}" class="project-link repo-link" target="_blank" rel="noopener noreferrer">
        <i class="fab fa-github"></i> Code
      </a>
    `}if(e.demo){n+=`
      <a href="${e.demo}" class="project-link demo-link" target="_blank" rel="noopener noreferrer">
        <i class="fas fa-external-link-alt"></i> Demo
      </a>
    `}const s=(e.tech_stack||[]).map(e=>`<span class="tech-badge">${e}</span>`).join("");const i=(e.tags||[]).map(e=>`<span class="project-tag">${e}</span>`).join(" ");o.innerHTML=`
      <div class="project-img-container">
        <img class="project-img" src="${e.image}" alt="${e.title}" loading="lazy">
      </div>
      <div class="project-content">
        <div class="project-tags">${i}</div>
        <h3 class="project-title wow animate__fadeIn" data-wow-delay="0.04s">${e.title}</h3>
        <p class="project-description wow animate__fadeIn" data-wow-delay="0.08s">${e.description}</p>
        <div class="tech-stack wow animate__fadeIn" data-wow-delay="0.12s">${s}</div>
        <div class="project-links wow animate__fadeInUp" data-wow-delay="0.16s">${n}</div>
      </div>
    `;t.appendChild(o)}function c(e){if(!e)return;e.innerHTML=`
      <div class="no-projects error">
        <i class="fas fa-exclamation-triangle"></i>
        <p>Failed to load projects. Please try again later.</p>
      </div>
    `}document.addEventListener("DOMContentLoaded",async function(){try{const t=await fetch("data.json");if(!t.ok)throw new Error("Failed to load data");const a=await t.json();const o=document.querySelector(".serv-warpper");const n=document.querySelector(".acounts");if(o){r(a.services,o)}if(n){d(a.freelance_accounts,n)}}catch(e){console.error("Error loading services data:",e)}});function r(e,s){s.innerHTML="";e.forEach((e,t)=>{const a=document.createElement("div");a.className="serv";const o=(e.features||[]).map(e=>`<li>${e}</li>`).join("");const n=(e.plans||[]).map(e=>`
        <div class="serv-plan">
          <div class="serv-plan-top">
            <h4>${e.name}</h4>
            <div class="serv-price">${e.price}</div>
          </div>
          <p>${e.details}</p>
        </div>
      `).join("");a.innerHTML=`
      <span class="wow animate__zoomIn" data-wow-delay="${t*.05}s">${t+1}</span>
      <div class="serv-copy">
        <div class="serv-head wow animate__fadeIn" data-wow-delay="${t*.05+.03}s">
          <div>
            <h3>${e.title||"Service"}</h3>
            ${e.category?`<div class="serv-category">${e.category}</div>`:""}
          </div>
          ${e.price?`<div class="serv-price">${e.price}</div>`:""}
        </div>
        ${e.ideal_for?`<p class="serv-ideal wow animate__fadeIn" data-wow-delay="${t*.05+.05}s">${e.ideal_for}</p>`:""}
        <p class="wow animate__fadeIn" data-wow-delay="${t*.05+.07}s">${e.description}</p>
        ${o?`<ul class="serv-features wow animate__fadeInUp" data-wow-delay="${t*.05+.1}s">${o}</ul>`:""}
        ${n?`<div class="serv-plans wow animate__fadeInUp" data-wow-delay="${t*.05+.12}s">${n}</div>`:""}
      </div>
      <div class="serv-footer wow animate__fadeInUp" data-wow-delay="${t*.05+.14}s">
        <a href="${e.whatsapp}" target="_blank" class="serv-whatsapp"><i class="fab fa-whatsapp"></i> Chat</a>
      </div>
    `;s.appendChild(a)});if(window.wow){window.wow.sync()}}function d(e,a){a.innerHTML="";e.forEach(e=>{const t=document.createElement("a");t.href=e.url;t.target="_blank";t.className="acount";t.innerHTML=`${e.name} <i class="fa-solid fa-up-right-from-square"></i>`;a.appendChild(t)})}document.addEventListener("DOMContentLoaded",async function(){try{const t=await fetch("data.json");if(!t.ok)throw new Error("Failed to load data");const a=await t.json();const o=document.querySelector(".skills-container");if(!o)return;l(a.skills,o)}catch(e){console.error("Error loading skills:",e)}});function l(e,i){i.innerHTML="";e.forEach((e,t)=>{const a=document.createElement("div");a.className="skill-card wow animate__fadeInUp";a.style.animationDelay=`${t*.025}s`;let o="";if(e.icon){if(e.icon.includes(".")||e.icon.startsWith("http")){o=`<img src="${e.icon}" alt="${e.name}" loading="lazy">`}else{const n=e.icon.startsWith("fa-")?`fas ${e.icon}`:e.icon;const s=n.includes("fa-python")?n.replace("fas","fab"):n;o=`<i class="${s} fa-2x skill-fa-icon"></i>`}}a.innerHTML=`
      <div class="skill-header">
        ${o}
        <h3>${e.name}</h3>
      </div>
    `;i.appendChild(a)});if(window.wow){window.wow.sync()}}document.addEventListener("DOMContentLoaded",async function(){try{const t=await fetch("data.json");if(!t.ok)throw new Error("Failed to load data");const a=await t.json();const o=document.querySelector("#experience .timeline");const n=document.querySelector("#education .timeline");if(o){f(a.experience,o,"experience")}if(n){f(a.education,n,"education")}}catch(e){console.error("Error loading timeline data:",e)}});function f(e,i,c){i.innerHTML="";e.forEach((e,t)=>{const a=t%2===0;const o=a?"left":"right";const n=document.createElement("div");n.className=`timeline-container ${o} wow animate__animated animate__fadeInUp`;n.dataset.$=`${t*.05}s`;if(c==="experience"){const s=(e.skills||[]).map(e=>`<span>${e}</span>`).join("");n.innerHTML=`
        <div class="timeline-content">
          <h3><i class="fas fa-laptop-code"></i> ${e.role}</h3>
          <h4>${e.company}</h4>
          <span class="timeline-date">${e.duration}</span>
          <div class="timeline-location"><i class="fas fa-map-marker-alt"></i> ${e.location}</div>
          <p>${e.description}</p>
          <div class="timeline-skills">
            ${s}
          </div>
        </div>
      `}else if(c==="education"){n.innerHTML=`
        <div class="timeline-content">
          <div class="edu-header">
            <i class="fas ${e.icon||"fa-graduation-cap"} fa-2x" style="color:var(--primary-accent);"></i>
            <div>
              <h3>${e.degree}</h3>
              <h4>${e.institution}</h4>
            </div>
          </div>
          <span class="timeline-date">${e.duration}</span>
        </div>
      `}i.appendChild(n)});if(window.wow){window.wow.sync()}}document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("typing");const e=document.querySelector(".typing-wrapper");if(!t)return;const a=["I am a Software Engineer","I am Full Stack Engineer","I am a Freelancer","I am a Software Instructor","I am a Python Developer","I am a .NET Developer"];let o=0;let n=0;let s=false;let i=70;const c=document.createElement("span");c.className="typing-cursor";c.innerHTML="|";function r(){const e=a[o];if(s){t.textContent=e.substring(0,n-1);t.appendChild(c);n--;i=30}else{t.textContent=e.substring(0,n+1);t.appendChild(c);n++;i=55+Math.random()*25}if(!s&&n===e.length){s=true;i=900}else if(s&&n===0){s=false;o=(o+1)%a.length;i=180}setTimeout(r,i)}t.textContent="";setTimeout(r,500)});