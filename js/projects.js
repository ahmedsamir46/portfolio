document.addEventListener('DOMContentLoaded', async function () {
  try {
    // Load data
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('Failed to load data');
    const data = await response.json();

    // Initialize gallery
    const gallery = document.getElementById('projects-gallery');
    
    // Hide tabs container if it exists
    const tabsContainer = document.querySelector('.project-tabs');
    if (tabsContainer) {
      tabsContainer.style.display = 'none';
    }

    // Apply styles from JSON
    applyCustomStyles(data.styles);

    // Render all projects
    renderProjects(data.projects, gallery);

  } catch (error) {
    console.error('Error:', error);
    showError(gallery);
  }
});

function applyCustomStyles(styles) {
  const root = document.documentElement;
  root.style.setProperty('--background-color', styles.colors.background);
  root.style.setProperty('--nav-color', styles.colors.nav);
  root.style.setProperty('--heading-color', styles.colors.heading);
  root.style.setProperty('--hover-heading', styles.colors.hover);
  root.style.setProperty('--addition-color', styles.colors.accent);
}

function renderProjects(projects, container) {
  container.innerHTML = '';

  if (!projects || projects.length === 0) {
    container.innerHTML = `
        <div class="no-projects">
          <i class="fas fa-folder-open"></i>
          <p>No projects found</p>
        </div>
      `;
    return;
  }

  projects.forEach((project, index) => {
    createProjectCard(project, container, index);
  });

  // Trigger GSAP animations
  if (window.animateDynamicContent) {
    window.animateDynamicContent('.project-card');
  }
  // Initialize WOW on dynamic content
  if (window.wow) {
    window.wow.sync();
  }
}

function createProjectCard(project, container, index) {
  const card = document.createElement('div');
  card.className = 'project-card wow animate__fadeInUp';
  card.style.animationDelay = `${index * 0.1}s`;

  // Generate links HTML
  let linksHTML = '';
  if (project.repo) {
    linksHTML += `
      <a href="${project.repo}" class="project-link repo-link" target="_blank" rel="noopener noreferrer">
        <i class="fab fa-github"></i> Code
      </a>
    `;
  }
  if (project.demo) {
    linksHTML += `
      <a href="${project.demo}" class="project-link demo-link" target="_blank" rel="noopener noreferrer">
        <i class="fas fa-external-link-alt"></i> Demo
      </a>
    `;
  }

  // Generate tech badges HTML
  const techHTML = (project.tech_stack || []).map(tech =>
    `<span class="tech-badge">${tech}</span>`
  ).join('');

  // Generate tags HTML
  const tagsHTML = (project.tags || []).map(tag =>
    `<span class="project-tag">${tag}</span>`
  ).join(' ');

  card.innerHTML = `
      <div class="project-img-container">
        <img class="project-img" src="${project.image}" alt="${project.title}" loading="lazy">
      </div>
      <div class="project-content">
        <div class="project-tags">${tagsHTML}</div>
        <h3 class="project-title wow animate__fadeIn" data-wow-delay="0.1s">${project.title}</h3>
        <p class="project-description wow animate__fadeIn" data-wow-delay="0.2s">${project.description}</p>
        <div class="tech-stack wow animate__fadeIn" data-wow-delay="0.3s">${techHTML}</div>
        <div class="project-links wow animate__fadeInUp" data-wow-delay="0.4s">${linksHTML}</div>
      </div>
    `;

  container.appendChild(card);
}

function showError(container) {
  if (!container) return;
  container.innerHTML = `
      <div class="no-projects error">
        <i class="fas fa-exclamation-triangle"></i>
        <p>Failed to load projects. Please try again later.</p>
      </div>
    `;
}