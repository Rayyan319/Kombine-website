const projects=[
{name:"Second Cup F11",slug:"second-cup-f11",category:"Social Media Marketing",image:"assets/Second_Cup_F11.jpg"},
{name:"IINIX",slug:"iinix",category:"Branding & Social Media",image:"assets/iinix.PNG"},
{name:"Noori Gardens",slug:"noori-gardens",category:"Social Media Marketing",image:"assets/Noori_Gardens.jpg"},
{name:"Baynoon Associates",slug:"baynoon-associates",category:"Branding & Content",image:"assets/Baynoon.PNG"}
];

const track=document.getElementById("projectTrack");
if (track) {
  projects.forEach(p=>{
   const el=document.createElement("article");
   el.className="project";
   el.innerHTML=`
    <div class="project__image">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <button class="project__view" data-project="${p.slug}" aria-label="View ${p.name}">VIEW</button>
    </div>
    <div class="project__meta"><div><h3 class="project__name">${p.name}</h3><p class="project__category">${p.category}</p></div></div>`;
   track.appendChild(el);
  });
}

document.querySelectorAll(".project").forEach(project=>{
 project.addEventListener("click",()=>{
   document.querySelectorAll(".project").forEach(x=>x.classList.remove("is-selected"));
   project.classList.add("is-selected");
 });
});

// open image when the overlay 'VIEW' button is clicked
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.project__view');
  if (!btn) return;

  const project = btn.getAttribute('data-project');

  if (project) {
    window.location.href = `case_studies.html?project=${project}`;
  }
});
function setupNavigation() {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (!navToggle || !mainNav) return;

  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function loadComponent(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return Promise.resolve();

  return fetch(filePath)
    .then((response) => {
      if (!response.ok) throw new Error(`${filePath} failed to load`);
      return response.text();
    })
    .then((html) => {
      target.innerHTML = html;
    })
    .catch((error) => {
      console.error(error);
      target.innerHTML = "";
    });
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("header", "components/header.html")
    .then(() => setupNavigation())
    .then(() => loadComponent("footer", "components/footer.html"));
});

const portfolioSection = document.querySelector(".portfolio-section");
const metricNumbers = document.querySelectorAll(".metric-number");
let portfolioAnimated = false;
function animatePortfolioMetrics() {
    if (portfolioAnimated) return;
    portfolioAnimated = true;
    metricNumbers.forEach(number => {
        const target = parseFloat(number.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 1400;
        const startTime = performance.now();
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = target * eased;
            if (isDecimal) {
                number.textContent = currentValue.toFixed(1);
            } else {
                number.textContent = Math.floor(currentValue);
            }
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                number.textContent = isDecimal ? target.toFixed(1) : target;
            }
        }
        requestAnimationFrame(updateCounter);
    });
}
if (portfolioSection) {
    const portfolioObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animatePortfolioMetrics();
            }
        });
    }, { threshold: 0.35 });
    portfolioObserver.observe(portfolioSection);
}
/* =========================================
   KOMBINE SERVICES ANIMATION
========================================= */
document.addEventListener("DOMContentLoaded", function () {
    const serviceCards =
        document.querySelectorAll(".service-card");
    if (!serviceCards.length) return;
    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("service-card-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );
    serviceCards.forEach(function (card) {
        observer.observe(card);
    });
});
document.addEventListener("DOMContentLoaded",function(){
  const items=document.querySelectorAll(".industry-item,.industries-heading");
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("industry-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.15});
  items.forEach(item=>{
    item.style.opacity="0";
    item.style.transform="translateY(30px)";
    item.style.transition="opacity .7s ease,transform .7s ease";
    observer.observe(item);
  });
  const style=document.createElement("style");
  style.textContent=".industry-visible{opacity:1!important;transform:translateY(0)!important}";
  document.head.appendChild(style);
});

document.addEventListener("DOMContentLoaded",function(){
const year=document.getElementById("footer-year");
if(year){
year.textContent=new Date().getFullYear();
}
});
const caseStudyProject = new URLSearchParams(window.location.search).get("project");

if (caseStudyProject && typeof renderCaseStudy === "function") {
  renderCaseStudy(caseStudyProject);
}


/* ---------- Form submission (api/contact.php) ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var forms = document.querySelectorAll("#projectForm, .contact-form");
  forms.forEach(function (form) {
    // Honeypot field, hidden from real visitors
    var trap = document.createElement("input");
    trap.type = "text";
    trap.name = "website";
    trap.tabIndex = -1;
    trap.autocomplete = "off";
    trap.setAttribute("aria-hidden", "true");
    trap.style.cssText = "position:absolute;left:-9999px;opacity:0;height:0;width:0";
    form.appendChild(trap);

    var status = document.createElement("p");
    status.setAttribute("role", "status");
    status.style.cssText = "margin-top:14px;font-size:15px";
    form.appendChild(status);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var button = form.querySelector("button[type=submit]");
      if (button) button.disabled = true;
      status.style.color = "inherit";
      status.textContent = "Sending...";

      fetch("api/contact.php", { method: "POST", body: new FormData(form) })
        .then(function (res) {
          return res.json().then(function (data) { return { res: res, data: data }; });
        })
        .then(function (r) {
          if (r.res.ok && r.data.ok) {
            form.reset();
            status.style.color = "#1a7f37";
            status.textContent = "Thank you. Your message has been sent and we will reply soon.";
          } else {
            status.style.color = "#b42318";
            status.textContent = (r.data.errors && r.data.errors.join(" ")) ||
              r.data.error || "Something went wrong. Please email hello@kombine.pk.";
          }
        })
        .catch(function () {
          status.style.color = "#b42318";
          status.textContent = "Could not send. Please email hello@kombine.pk.";
        })
        .finally(function () { if (button) button.disabled = false; });
    });
  });
});
