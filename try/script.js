// ===== ALL SECTIONS NEXT/PREV =====
const sections = document.querySelectorAll(".section");
let currentSection = 0;

function showSection(index) {
    sections.forEach(sec => sec.classList.remove("active"));
    sections[index].classList.add("active");
}

function nextSection() {
    currentSection++;
    if(currentSection >= sections.length) currentSection = 0;
    showSection(currentSection);
}

function prevSection() {
    currentSection--;
    if(currentSection < 0) currentSection = sections.length - 1;
    showSection(currentSection);
}

// ===== HOME BOX SLIDES =====
const homeBoxes = document.querySelectorAll("#home .home-box");
let currentHomeBox = 0;

function showHomeBox(index) {
    homeBoxes.forEach(box => box.classList.remove("active"));
    homeBoxes[index].classList.add("active");
}

function nextHomeBox() {
    currentHomeBox++;
    if(currentHomeBox >= homeBoxes.length) currentHomeBox = 0;
    showHomeBox(currentHomeBox);
}

function prevHomeBox() {
    currentHomeBox--;
    if(currentHomeBox < 0) currentHomeBox = homeBoxes.length - 1;
    showHomeBox(currentHomeBox);
}
// ===== PROJECT SLIDESHOW =====
const projects = document.querySelectorAll("#projects .project-card");
let currentProject = 0;

function showProject(index) {
    projects.forEach(p => p.classList.remove("active"));
    projects[index].classList.add("active");
}

function nextProject() {
    currentProject++;
    if (currentProject >= projects.length) currentProject = 0;
    showProject(currentProject);
}

function prevProject() {
    currentProject--;
    if (currentProject < 0) currentProject = projects.length - 1;
    showProject(currentProject);
}

// Auto slide every 5 seconds
setInterval(() => {
    nextProject();
}, 5000);