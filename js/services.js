document.addEventListener('DOMContentLoaded', async function () {
  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error('Failed to load data');
    const data = await response.json();

    const servicesContainer = document.querySelector('.serv-warpper');
    const accountsContainer = document.querySelector('.acounts');

    if (servicesContainer) {
      renderServices(data.services, servicesContainer);
    }

    if (accountsContainer) {
      renderAccounts(data.freelance_accounts, accountsContainer);
    }

  } catch (error) {
    console.error('Error loading services data:', error);
  }
});

function renderServices(services, container) {
  container.innerHTML = '';
  
  services.forEach((service, index) => {
    const servDiv = document.createElement('div');
    servDiv.className = 'serv';

    const featuresHTML = (service.features || [])
      .map(feature => `<li>${feature}</li>`)
      .join('');

    const plansHTML = (service.plans || [])
      .map(plan => `
        <div class="serv-plan">
          <div class="serv-plan-top">
            <h4>${plan.name}</h4>
            <div class="serv-price">${plan.price}</div>
          </div>
          <p>${plan.details}</p>
        </div>
      `)
      .join('');
    
    servDiv.innerHTML = `
      <span class="wow animate__zoomIn" data-wow-delay="${index * 0.05}s">${index + 1}</span>
      <div class="serv-copy">
        <div class="serv-head wow animate__fadeIn" data-wow-delay="${index * 0.05 + 0.03}s">
          <div>
            <h3>${service.title || 'Service'}</h3>
            ${service.category ? `<div class="serv-category">${service.category}</div>` : ''}
          </div>
          ${service.price ? `<div class="serv-price">${service.price}</div>` : ''}
        </div>
        ${service.ideal_for ? `<p class="serv-ideal wow animate__fadeIn" data-wow-delay="${index * 0.05 + 0.05}s">${service.ideal_for}</p>` : ''}
        <p class="wow animate__fadeIn" data-wow-delay="${index * 0.05 + 0.07}s">${service.description}</p>
        ${featuresHTML ? `<ul class="serv-features wow animate__fadeInUp" data-wow-delay="${index * 0.05 + 0.1}s">${featuresHTML}</ul>` : ''}
        ${plansHTML ? `<div class="serv-plans wow animate__fadeInUp" data-wow-delay="${index * 0.05 + 0.12}s">${plansHTML}</div>` : ''}
      </div>
      <div class="serv-footer wow animate__fadeInUp" data-wow-delay="${index * 0.05 + 0.14}s">
        <a href="${service.whatsapp}" target="_blank" class="serv-whatsapp"><i class="fab fa-whatsapp"></i> Chat</a>
      </div>
    `;
    
    container.appendChild(servDiv);
  });

  if (window.wow) {
    window.wow.sync();
  }
}

function renderAccounts(accounts, container) {
  container.innerHTML = '';
  
  accounts.forEach(account => {
    const link = document.createElement('a');
    link.href = account.url;
    link.target = '_blank';
    link.className = 'acount';
    link.innerHTML = `${account.name} <i class="fa-solid fa-up-right-from-square"></i>`;
    
    container.appendChild(link);
  });
}
