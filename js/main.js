// Theme Toggle Logic
// Theme Toggle Logic
console.log("DEBUG: main.js v2.0 loaded");
function setupThemeToggle() {
  const toggles = [
    document.getElementById('theme-toggle-desktop'),
    document.getElementById('mobile-theme-toggle')
  ];

  const body = document.body;

  // Check for saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  body.setAttribute('data-theme', savedTheme);

  // Update all toggle icons
  toggles.forEach(toggle => {
    if (toggle) updateIcon(toggle, savedTheme);
  });

  toggles.forEach(toggle => {
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';

      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);

      // Update all icons
      toggles.forEach(t => {
        if (t) updateIcon(t, newTheme);
      });
    });
  });
}

function updateIcon(btn, theme) {
  const icon = btn.querySelector('i');
  if (theme === 'dark') {
    icon.classList.replace('fa-moon', 'fa-sun');
  } else {
    icon.classList.replace('fa-sun', 'fa-moon');
  }
}

// Initialize Theme Toggles
setupThemeToggle();


// Global Animation Function for dynamic content
// Global Animation Function for dynamic content
window.animateDynamicContent = function (selector) {
  setTimeout(() => {
    const elements = document.querySelectorAll(selector + ':not(.wow)');
    elements.forEach((el, index) => {
      el.classList.add('wow', 'animate__zoomIn');
      el.setAttribute('data-wow-delay', `${(index % 4) * 0.05}s`);
      
      // Clear previous inline styles if they existed to let wow take over
      el.style.opacity = '';
      el.style.transform = '';
      el.style.transition = '';
    });
    if (window.wow) {
      window.wow.sync();
    }
  }, 30);
};

// Initial triggers


