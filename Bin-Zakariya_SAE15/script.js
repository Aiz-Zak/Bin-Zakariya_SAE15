// Petite interaction : message dans la console
console.log("Portfolio d'Aiman – Bienvenue !");

// Optionnel : ajouter une alerte de bienvenue (décommente si voulu)
//window.addEventListener('load', function() {
//    alert("Bienvenue sur mon portfolio !");
//});
// script.js
console.log("Portfolio d'Aiman – Bienvenue !");

// Filtrage des projets
const filterButtons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');

if (filterButtons.length) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');
            
            projects.forEach(proj => {
                const categories = proj.getAttribute('data-category');
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    proj.style.display = 'block';
                } else {
                    proj.style.display = 'none';
                }
            });
            resetNavigationIndex();
        });
    });
}

// Navigation entre projets (uniquement ceux visibles)
let currentProjectIndex = 0;
let visibleProjects = [];

function updateVisibleProjects() {
    visibleProjects = Array.from(projects).filter(p => p.style.display !== 'none');
}

function resetNavigationIndex() {
    updateVisibleProjects();
    currentProjectIndex = 0;
    updateNavButtons();
}

function updateNavButtons() {
    const prevBtn = document.getElementById('prevProject');
    const nextBtn = document.getElementById('nextProject');
    if (prevBtn && nextBtn) {
        prevBtn.disabled = (visibleProjects.length === 0 || currentProjectIndex === 0);
        nextBtn.disabled = (visibleProjects.length === 0 || currentProjectIndex === visibleProjects.length - 1);
    }
}

function showProject(index) {
    if (visibleProjects.length === 0) return;
    if (index < 0) index = 0;
    if (index >= visibleProjects.length) index = visibleProjects.length - 1;
    visibleProjects[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
    currentProjectIndex = index;
    updateNavButtons();
}

const prevBtn = document.getElementById('prevProject');
const nextBtn = document.getElementById('nextProject');
const backToTop = document.getElementById('backToTop');

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentProjectIndex > 0) showProject(currentProjectIndex - 1);
    });
}
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentProjectIndex < visibleProjects.length - 1) showProject(currentProjectIndex + 1);
    });
}
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initialisation
updateVisibleProjects();
updateNavButtons();