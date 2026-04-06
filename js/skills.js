document.addEventListener('DOMContentLoaded', async function () {
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('Failed to load data');
    const data = await response.json();

    const skillsContainer = document.querySelector('.skills-container');
    if (!skillsContainer) return;

    renderSkills(data.skills, skillsContainer);

  } catch (error) {
    console.error('Error loading skills:', error);
  }
});

function renderSkills(skills, container) {
  container.innerHTML = '';
  
  skills.forEach((skill, index) => {
    const card = document.createElement('div');
    card.className = 'skill-card wow animate__fadeInUp';
    card.style.animationDelay = `${index * 0.05}s`;
    
    const iconHTML = (skill.icon && skill.icon.startsWith('fa-')) 
      ? `<i class="fas ${skill.icon} fa-2x skill-fa-icon"></i>`
      : `<img src="${skill.icon}" alt="${skill.name}" loading="lazy">`;
    
    card.innerHTML = `
      <div class="skill-header">
        ${iconHTML}
        <h3>${skill.name}</h3>
      </div>
    `;
    
    container.appendChild(card);
  });

  // Re-sync WOW.js for dynamic content
  if (window.wow) {
    window.wow.sync();
  }
}
