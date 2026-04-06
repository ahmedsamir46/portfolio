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
    
    servDiv.innerHTML = `
      <span class="wow animate__zoomIn" data-wow-delay="${index * 0.1}s">${index + 1}</span>
      <p class="wow animate__fadeIn" data-wow-delay="${index * 0.1 + 0.1}s">${service.description}</p>
      <div class="serv-footer wow animate__fadeInUp" data-wow-delay="${index * 0.1 + 0.2}s">
        <div class="serv-price">${service.price}</div>
        <a href="${service.whatsapp}" target="_blank" class="serv-whatsapp"><i class="fab fa-whatsapp"></i> Chat</a>
      </div>
    `;
    
    container.appendChild(servDiv);
  });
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
