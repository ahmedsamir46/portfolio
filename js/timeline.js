document.addEventListener('DOMContentLoaded', async function () {
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('Failed to load data');
    const data = await response.json();

    const experienceContainer = document.querySelector('#experience .timeline');
    const educationContainer = document.querySelector('#education .timeline');

    if (experienceContainer) {
      renderTimeline(data.experience, experienceContainer, 'experience');
    }

    if (educationContainer) {
      renderTimeline(data.education, educationContainer, 'education');
    }

  } catch (error) {
    console.error('Error loading timeline data:', error);
  }
});

function renderTimeline(items, container, type) {
  container.innerHTML = '';
  
  items.forEach((item, index) => {
    const isLeft = index % 2 === 0;
    const sideClass = isLeft ? 'left' : 'right';
    
    const timelineContainer = document.createElement('div');
    timelineContainer.className = `timeline-container ${sideClass} wow animate__animated animate__fadeInUp`;
    timelineContainer.dataset.wowDelay = `${index * 0.05}s`;
    
    if (type === 'experience') {
      const skillsHTML = (item.skills || []).map(skill => `<span>${skill}</span>`).join('');
      
      timelineContainer.innerHTML = `
        <div class="timeline-content">
          <h3><i class="fas fa-laptop-code"></i> ${item.role}</h3>
          <h4>${item.company}</h4>
          <span class="timeline-date">${item.duration}</span>
          <div class="timeline-location"><i class="fas fa-map-marker-alt"></i> ${item.location}</div>
          <p>${item.description}</p>
          <div class="timeline-skills">
            ${skillsHTML}
          </div>
        </div>
      `;
    } else if (type === 'education') {
      timelineContainer.innerHTML = `
        <div class="timeline-content">
          <div class="edu-header">
            <i class="fas ${item.icon || 'fa-graduation-cap'} fa-2x" style="color:var(--primary-accent);"></i>
            <div>
              <h3>${item.degree}</h3>
              <h4>${item.institution}</h4>
            </div>
          </div>
          <span class="timeline-date">${item.duration}</span>
        </div>
      `;
    }
    
    container.appendChild(timelineContainer);
  });

  // Re-sync WOW.js
  if (window.wow) {
    window.wow.sync();
  }
}
