// Inline line icons keep the directory independent of external libraries.
const icons = {
  scholarship: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5q6 5 12 0v-5M22 9v7"/>',
  government: '<path d="m3 9 9-6 9 6H3zM5 19h14M3 22h18M7 10v8m5-8v8m5-8v8"/>',
  learning: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4m-2-13 5 3-5 3z"/>',
  exam: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M8 10l2 2 5-5m-7 9h8"/>',
  document: '<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 12h7m-7 4h7"/>',
  book: '<path d="M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 1-4-3-9-1zM12 7v13"/>',
  credit: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h5"/>',
  library: '<path d="M4 4h4v16H4zm7 0h4v16h-4zm6 2 4 13-3 1-4-13z"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[name] + '</svg>';
const categories = [
  { name: 'Scholarships', icon: 'scholarship' },
  { name: 'Government Education Services', icon: 'government' },
  { name: 'Online Learning', icon: 'learning' },
  { name: 'Entrance Exams', icon: 'exam' }
];

// URLs lead to official operators. SWAYAM's expanded name is a search alias.
const services = [
  { name: 'National Scholarship Portal', category: 'Scholarships', icon: 'scholarship', url: 'https://scholarships.gov.in/', description: 'A single portal for information and applications for participating scholarship schemes.', purpose: 'Find scholarship schemes and check application information for eligible students.' },
  { name: 'NSP OTR', category: 'Scholarships', icon: 'document', url: 'https://scholarships.gov.in/otrapplication/', description: 'The National Scholarship Portal’s One Time Registration service for students.', purpose: 'Learn about and complete the registration step required for NSP scholarship applications.' },
  { name: 'SWAYAM', aliases: 'Study Webs of Active Learning for Young Aspiring Minds', category: 'Online Learning', icon: 'learning', url: 'https://swayam.gov.in/', description: 'The Government of India’s online course platform, also known as Study Webs of Active Learning for Young Aspiring Minds.', purpose: 'Explore courses across school, undergraduate and postgraduate subjects.' },
  { name: 'NPTEL', category: 'Online Learning', icon: 'learning', url: 'https://nptel.ac.in/', description: 'The National Programme on Technology Enhanced Learning offers courses and lectures from participating institutes.', purpose: 'Study engineering, science and other subjects through online lectures and courses.' },
  { name: 'DigiLocker', category: 'Government Education Services', icon: 'document', url: 'https://www.digilocker.gov.in/', description: 'A digital document platform for accessing documents issued by participating organizations.', purpose: 'Access available digital marksheets, certificates and other issued documents.' },
  { name: 'Academic Bank of Credits', category: 'Government Education Services', icon: 'credit', url: 'https://abc.digilocker.gov.in/', description: 'A Ministry of Education platform for managing academic credits from participating institutions.', purpose: 'Learn how academic credits can be recorded and transferred under applicable rules.' },
  { name: 'AICTE', category: 'Government Education Services', icon: 'government', url: 'https://www.aicte-india.org/', description: 'The All India Council for Technical Education provides information on technical education in India.', purpose: 'Find council notices, initiatives and information about technical education.' },
  { name: 'National Digital Library of India', aliases: 'NDLI', category: 'Online Learning', icon: 'library', url: 'https://ndl.iitkgp.ac.in/', description: 'A virtual library with learning resources in multiple formats and subjects.', purpose: 'Discover books, articles, lectures and other educational materials.' },
  { name: 'ePathshala', category: 'Online Learning', icon: 'book', url: 'https://epathshala.ncert.gov.in/epathshala.php', description: 'NCERT’s digital resource collection for students, teachers and parents.', purpose: 'Read NCERT textbooks and explore supporting educational resources.' },
  { name: 'CUET', aliases: 'Common University Entrance Test', category: 'Entrance Exams', icon: 'exam', url: 'https://cuet.nta.nic.in/', description: 'The official NTA portal for the Common University Entrance Test for undergraduate admissions.', purpose: 'Check examination notices, application guidance and information bulletins.' },
  { name: 'JEE Main', aliases: 'Joint Entrance Examination', category: 'Entrance Exams', icon: 'exam', url: 'https://jeemain.nta.nic.in/', description: 'The official National Testing Agency portal for the Joint Entrance Examination (Main).', purpose: 'Find examination announcements, application information and candidate resources.' },
  { name: 'DIKSHA', aliases: 'Digital Infrastructure for Knowledge Sharing', category: 'Online Learning', icon: 'book', url: 'https://diksha.gov.in/', description: 'A national school education platform with digital learning materials and courses.', purpose: 'Explore curriculum resources and learning content for school education.' }
];

const $ = selector => document.querySelector(selector);
const search = $('#search');
const dialog = $('#details');
let selectedCategory = 'All services';
let lastTrigger = null;

// Category links carry the selection to the services page.
if ($('#category-cards')) {
  categories.forEach(category => {
    const link = document.createElement('a');
    link.className = 'category-card';
    link.href = 'services.html?category=' + encodeURIComponent(category.name);
    const count = services.filter(service => service.category === category.name).length;
    link.innerHTML = '<span class="icon-box">' + icon(category.icon) + '</span><span><strong>' + category.name + '</strong><small>' + count + ' services</small></span>';
    $('#category-cards').append(link);
  });
}

function selectCategory(name) {
  selectedCategory = name;
  document.querySelectorAll('.filter').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.category === name));
  });
  renderServices();
}

function openDetails(service, trigger) {
  lastTrigger = trigger;
  $('#detail-icon').innerHTML = icon(service.icon);
  $('#detail-category').textContent = service.category;
  $('#detail-title').textContent = service.name;
  $('#detail-description').textContent = service.description;
  $('#detail-purpose').textContent = service.purpose;
  $('#detail-link').href = service.url;
  dialog.showModal();
}

function renderServices() {
  const grid = $('#service-grid');
  if (!grid) return;
  // The home page previews three services. The directory shows all matches.
  const directory = Boolean($('#filters'));
  const query = directory ? search.value.trim().toLowerCase() : '';
  const matches = directory ? services.filter(service => {
    const name = (service.name + ' ' + (service.aliases || '')).toLowerCase();
    return (selectedCategory === 'All services' || service.category === selectedCategory) && name.includes(query);
  }) : [services[0], services[2], services[4]];
  grid.replaceChildren();
  matches.forEach(service => {
    const card = document.createElement('article');
    card.className = 'service-card';
    // Listing content comes from the local directory above.
    card.innerHTML = '<div class="card-top"><span class="icon-box">' + icon(service.icon) + '</span><span class="tag">' + service.category + '</span></div>' +
      '<button class="card-title" type="button">' + service.name + '</button><p>' + service.description + '</p>' +
      '<a class="official-link" target="_blank" rel="noopener noreferrer">Official website <span aria-hidden="true">&#8599;</span></a>';
    const title = card.querySelector('.card-title');
    title.addEventListener('click', () => openDetails(service, title));
    const link = card.querySelector('.official-link');
    link.href = service.url;
    link.setAttribute('aria-label', service.name + ' official website (opens in new tab)');
    grid.append(card);
  });
  if (directory) {
    $('#result-count').textContent = matches.length + (matches.length === 1 ? ' service' : ' services');
    $('#empty-state').hidden = matches.length > 0;
  }
}

// Initialize directory controls only on the services page.
if ($('#filters')) {
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') || '';
  const requestedCategory = params.get('category');
  if (categories.some(category => category.name === requestedCategory)) selectedCategory = requestedCategory;
  ['All services', ...categories.map(category => category.name)].forEach(name => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter';
    button.dataset.category = name;
    button.textContent = name;
    button.setAttribute('aria-pressed', String(name === selectedCategory));
    button.addEventListener('click', () => selectCategory(name));
    $('#filters').append(button);
  });
  search.addEventListener('input', renderServices);
  $('#search-form').addEventListener('submit', event => {
    event.preventDefault();
    renderServices();
  });
  $('#reset').addEventListener('click', () => {
    search.value = '';
    selectCategory('All services');
  });
}

if (dialog) {
  $('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => lastTrigger?.focus());
}

// Navigation uses real page links. The active page is marked in each HTML file.
const menu = $('.menu-toggle');
const nav = $('#main-nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
renderServices();

