
const text = "Rian Santos - Desenvolvedor Front-End";
let i = 0;
function typeWriter() {
    if (i < text.length) {
        document.getElementById("typeEffect").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}
typeWriter();


function revealOnScroll() {
    const elements = document.querySelectorAll(".reveal");
    elements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 50) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);


const btnTop = document.getElementById("btnTop");
window.addEventListener("scroll", () => {
    btnTop.style.display = window.scrollY > 300 ? "block" : "none";
});
btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// GitHub API integration
async function loadGitHubProjects() {
    const username = 'rian2024';
    const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;

    try {
        const response = await fetch(apiUrl);
        const repos = await response.json();

        // Filter out forked repos and get only original projects
        const originalRepos = repos.filter(repo => !repo.fork && !repo.archived);

        displayProjects(originalRepos);
    } catch (error) {
        console.error('Erro ao carregar projetos:', error);
        document.getElementById('loading-projects').innerHTML = `
            <div class="text-center text-white">
                <i class="bi bi-exclamation-triangle display-4 mb-3"></i>
                <p>Erro ao carregar projetos. Tente novamente mais tarde.</p>
            </div>
        `;
    }
}

function displayProjects(repos) {
    const container = document.getElementById('projects-container');
    const loading = document.getElementById('loading-projects');

    if (repos.length === 0) {
        loading.innerHTML = `
            <div class="text-center text-white">
                <i class="bi bi-folder display-4 mb-3"></i>
                <p>Nenhum projeto encontrado.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    repos.forEach(repo => {
        const projectCard = createProjectCard(repo);
        container.appendChild(projectCard);
    });

    loading.style.display = 'none';
    container.style.display = 'flex';
}

function createProjectCard(repo) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';

    const techBadges = repo.language ? `<span class="tech-badge">${repo.language}</span>` : '';
    const description = repo.description || 'Sem descrição disponível';
    const lastUpdate = new Date(repo.updated_at).toLocaleDateString('pt-BR');

    col.innerHTML = `
        <div class="project-card card h-100 text-white">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">
                    <i class="bi bi-folder-fill me-2 text-primary"></i>
                    ${repo.name}
                </h5>
                <p class="card-text flex-grow-1">${description}</p>
                <div class="tech-badges mb-3">
                    ${techBadges}
                </div>
                <div class="project-stats">
                    <span><i class="bi bi-star-fill"></i> ${repo.stargazers_count}</span>
                    <span><i class="bi bi-eye-fill"></i> ${repo.watchers_count}</span>
                    <span><i class="bi bi-calendar"></i> ${lastUpdate}</span>
                </div>
                <div class="mt-3">
                    <a href="${repo.html_url}" target="_blank" class="btn btn-primary me-2">
                        <i class="bi bi-github me-1"></i>Código
                    </a>
                    ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="btn btn-outline-primary"><i class="bi bi-globe me-1"></i>Demo</a>` : ''}
                </div>
            </div>
        </div>
    `;

    return col;
}

// Load projects when page loads
document.addEventListener('DOMContentLoaded', loadGitHubProjects);
