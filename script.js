// UPEDIA - Ultimate UFC Fighter Encyclopedia
// Main JavaScript File

// Global variables
let currentPage = 'home';
let currentFighter = null;
let searchResults = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    console.log('Initializing UPEDIA app...');
    console.log('Fighters data loaded:', fightersData);
    loadHomepage();
    setupEventListeners();
    hideLoadingSpinner();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            handleNavigation(targetId);
        });
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Toggle mobile search
        const navSearch = document.querySelector('.nav-search');
        if (window.innerWidth <= 768) {
            navSearch.classList.toggle('mobile-active');
        }
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Real-time search with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length > 2) {
            searchTimeout = setTimeout(() => {
                performSearch();
            }, 300);
        } else if (query.length === 0) {
            searchTimeout = setTimeout(() => {
                loadHomepage();
            }, 300);
        }
    });

    // Add focus effects to search
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.borderColor = '#f87171';
        this.parentElement.style.boxShadow = '0 0 20px rgba(220, 38, 38, 0.4)';
    });

    searchInput.addEventListener('blur', function() {
        this.parentElement.style.borderColor = '#dc2626';
        this.parentElement.style.boxShadow = 'none';
    });

    // Handle window resize for mobile search
    window.addEventListener('resize', function() {
        const navSearch = document.querySelector('.nav-search');
        if (window.innerWidth > 768) {
            navSearch.classList.remove('mobile-active');
        }
    });
}

// Navigation handling
function handleNavigation(targetId) {
    switch(targetId) {
        case 'home':
            showPage('home');
            break;
        case 'weight-classes':
            showWeightClasses();
            break;
        case 'fighters':
            showAllFighters();
            break;
        case 'rankings':
            showRankings();
            break;
    }
    
    // Close mobile menu
    document.querySelector('.nav-menu').classList.remove('active');
    document.querySelector('.hamburger').classList.remove('active');
}

// Page management
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
    }
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Loading spinner
function showLoadingSpinner() {
    document.getElementById('loadingSpinner').classList.add('active');
}

function hideLoadingSpinner() {
    setTimeout(() => {
        document.getElementById('loadingSpinner').classList.remove('active');
    }, 500);
}

// Homepage functionality
function loadHomepage() {
    showPage('home');
    loadFeaturedFighters();
    loadWeightClasses();
}

function loadFeaturedFighters() {
    const featuredContainer = document.getElementById('featuredFighters');
    const allFighters = getAllFighters();
    
    // Select 6 random fighters for featured section
    const featuredFighters = [];
    const fighterCount = Math.min(6, allFighters.length);
    
    while (featuredFighters.length < fighterCount) {
        const randomIndex = Math.floor(Math.random() * allFighters.length);
        const fighter = allFighters[randomIndex];
        
        if (!featuredFighters.find(f => f.id === fighter.id)) {
            featuredFighters.push(fighter);
        }
    }
    
    featuredContainer.innerHTML = featuredFighters.map(fighter => createFighterCard(fighter)).join('');
    
    // Add click handlers to fighter cards
    featuredContainer.querySelectorAll('.fighter-card').forEach(card => {
        card.addEventListener('click', function() {
            const fighterId = parseInt(this.dataset.fighterId);
            showFighterProfile(fighterId);
        });
    });
}

function loadWeightClasses() {
    const weightClassGrid = document.getElementById('weightClassGrid');
    
    weightClassGrid.innerHTML = fightersData.weightClasses.map(weightClass => 
        createWeightClassCard(weightClass)
    ).join('');
    
    // Add click handlers to weight class cards
    weightClassGrid.querySelectorAll('.weight-class-card').forEach(card => {
        card.addEventListener('click', function() {
            const weightClassName = this.dataset.weightClass;
            showWeightClassPage(weightClassName);
        });
    });
}

// Fighter card creation
function createFighterCard(fighter, query = '') {
    function highlightText(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark style="background: #dc2626; color: white; padding: 2px 4px; border-radius: 3px;">$1</mark>');
    }
    
    return `
        <div class="fighter-card" data-fighter-id="${fighter.id}">
            <div class="fighter-image">
                <img src="${fighter.image}" alt="${fighter.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
            </div>
            <h3 class="fighter-name">${highlightText(fighter.name, query)}</h3>
            <p class="fighter-nickname">"${highlightText(fighter.nickname, query)}"</p>
            <p class="fighter-record">${fighter.record}</p>
            <p class="fighter-weight-class">${highlightText(fighter.weightClass, query)}</p>
        </div>
    `;
}

// Weight class card creation
function createWeightClassCard(weightClass) {
    return `
        <div class="weight-class-card" data-weight-class="${weightClass.name}">
            <h3 class="weight-class-name">${weightClass.name}</h3>
            <p class="weight-class-limit">${weightClass.limit}</p>
            <p class="fighter-count">${weightClass.fighters.length} fighters</p>
        </div>
    `;
}

// Search functionality
function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (query.length === 0) {
        loadHomepage();
        return;
    }
    
    showLoadingSpinner();
    searchResults = searchFighters(query);
    
    setTimeout(() => {
        displaySearchResults(searchResults, query);
        hideLoadingSpinner();
    }, 300);
}

function displaySearchResults(results, query = '') {
    const featuredContainer = document.getElementById('featuredFighters');
    const weightClassGrid = document.getElementById('weightClassGrid');
    
    if (results.length === 0) {
        featuredContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h3 style="color: #dc2626; font-size: 2rem; margin-bottom: 1rem;">No fighters found</h3>
                <p style="color: #999;">Try searching with different keywords</p>
                <p style="color: #666; font-size: 0.9rem; margin-top: 1rem;">Search for: "${query}"</p>
            </div>
        `;
        weightClassGrid.innerHTML = '';
        return;
    }
    
    featuredContainer.innerHTML = results.map(fighter => createFighterCard(fighter, query)).join('');
    weightClassGrid.innerHTML = '';
    
    // Add click handlers
    featuredContainer.querySelectorAll('.fighter-card').forEach(card => {
        card.addEventListener('click', function() {
            const fighterId = parseInt(this.dataset.fighterId);
            showFighterProfile(fighterId);
        });
    });
    
    // Update section title
    document.querySelector('.featured-fighters .section-title').textContent = `Search Results (${results.length}) for "${query}"`;
}

// Fighter profile page
function showFighterProfile(fighterId) {
    const fighter = getFighterById(fighterId);
    if (!fighter) return;
    
    currentFighter = fighter;
    showLoadingSpinner();
    
    setTimeout(() => {
        const profileContent = document.getElementById('fighterProfileContent');
        profileContent.innerHTML = createFighterProfileHTML(fighter);
        showPage('fighter-profile');
        hideLoadingSpinner();
    }, 300);
}

function createFighterProfileHTML(fighter) {
    return `
        <div class="fighter-profile">
            <div class="fighter-header">
                <div class="fighter-profile-image">
                    <img src="${fighter.image}" alt="${fighter.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 15px;">
                </div>
                <div class="fighter-info">
                    <h1>${fighter.name}</h1>
                    <p class="nickname">"${fighter.nickname}"</p>
                    <div class="fighter-stats">
                        <div class="stat-item">
                            <div class="stat-label">Record</div>
                            <div class="stat-value">${fighter.record}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Weight Class</div>
                            <div class="stat-value">${fighter.weightClass}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Height</div>
                            <div class="stat-value">${fighter.height}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Reach</div>
                            <div class="stat-value">${fighter.reach}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Weight</div>
                            <div class="stat-value">${fighter.weight}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Nationality</div>
                            <div class="stat-value">${fighter.nationality}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Fighting Style</div>
                            <div class="stat-value">${fighter.fightingStyle}</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="fighter-bio">
                <h2>Biography</h2>
                <p>${fighter.bio}</p>
            </div>
            
            <div class="recent-fights">
                <h2>Recent Fights</h2>
                <ul class="fight-list">
                    ${fighter.recentFights.map(fight => `
                        <li class="fight-item">
                            <div>
                                <strong>${fight.opponent}</strong>
                                <span class="fight-result ${fight.result.toLowerCase()}">${fight.result.toUpperCase()}</span>
                            </div>
                            <div>
                                <span>${fight.method}</span>
                                <span style="color: #999; margin-left: 1rem;">${fight.date}</span>
                            </div>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;
}

// Weight class page
function showWeightClassPage(weightClassName) {
    const fighters = getFightersByWeightClass(weightClassName);
    const weightClass = fightersData.weightClasses.find(wc => wc.name === weightClassName);
    
    if (!weightClass) return;
    
    showLoadingSpinner();
    
    setTimeout(() => {
        const weightClassContent = document.getElementById('weightClassContent');
        weightClassContent.innerHTML = createWeightClassPageHTML(weightClass);
        showPage('weight-class-page');
        hideLoadingSpinner();
        
        // Add click handlers to fighter cards
        weightClassContent.querySelectorAll('.fighter-card').forEach(card => {
            card.addEventListener('click', function() {
                const fighterId = parseInt(this.dataset.fighterId);
                showFighterProfile(fighterId);
            });
        });
    }, 300);
}

function createWeightClassPageHTML(weightClass) {
    return `
        <div class="weight-class-detail">
            <h1 class="section-title">${weightClass.name}</h1>
            <p class="weight-class-info">Weight Limit: ${weightClass.limit} | ${weightClass.fighters.length} Fighters</p>
            
            <div class="fighters-grid">
                ${weightClass.fighters.map(fighter => createFighterCard(fighter)).join('')}
            </div>
        </div>
    `;
}

// All fighters page
function showAllFighters() {
    showLoadingSpinner();
    
    setTimeout(() => {
        const allFighters = getAllFighters();
        const featuredContainer = document.getElementById('featuredFighters');
        const weightClassGrid = document.getElementById('weightClassGrid');
        
        featuredContainer.innerHTML = allFighters.map(fighter => createFighterCard(fighter)).join('');
        weightClassGrid.innerHTML = '';
        
        // Update section title
        document.querySelector('.featured-fighters .section-title').textContent = 'All Fighters';
        
        // Add click handlers
        featuredContainer.querySelectorAll('.fighter-card').forEach(card => {
            card.addEventListener('click', function() {
                const fighterId = parseInt(this.dataset.fighterId);
                showFighterProfile(fighterId);
            });
        });
        
        showPage('home');
        hideLoadingSpinner();
    }, 300);
}

// Weight classes overview
function showWeightClasses() {
    loadWeightClasses();
    
    // Scroll to weight classes section
    setTimeout(() => {
        document.getElementById('weight-classes').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Rankings page
function showRankings() {
    showLoadingSpinner();
    
    setTimeout(() => {
        const rankingsContent = document.getElementById('rankingsContent');
        rankingsContent.innerHTML = createRankingsHTML();
        showPage('rankings-page');
        hideLoadingSpinner();
        
        // Add click handlers to fighter names
        rankingsContent.querySelectorAll('.ranking-fighter').forEach(element => {
            element.addEventListener('click', function() {
                const fighterName = this.textContent.split('\n')[0].trim();
                const fighter = getAllFighters().find(f => f.name === fighterName);
                if (fighter) {
                    showFighterProfile(fighter.id);
                }
            });
        });
    }, 300);
}

function createRankingsHTML() {
    const rankingsHTML = fightersData.weightClasses.map(weightClass => {
        // Sort fighters by record (simplified ranking logic)
        const rankedFighters = [...weightClass.fighters].sort((a, b) => {
            const getWins = (record) => parseInt(record.split('-')[0]);
            const getLosses = (record) => parseInt(record.split('-')[1]);
            return getWins(b.record) - getWins(a.record) || getLosses(a.record) - getLosses(b.record);
        }).slice(0, 5); // Top 5 per weight class
        
        return `
            <div class="weight-class-rankings">
                <h3>${weightClass.name} Rankings</h3>
                ${rankedFighters.map((fighter, index) => `
                    <div class="ranking-item">
                        <div class="ranking-number">#${index + 1}</div>
                        <div class="ranking-fighter" style="cursor: pointer;">
                            <div>${fighter.name}</div>
                            <div class="ranking-record">${fighter.record}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }).join('');
    
    return `<div class="rankings-content">${rankingsHTML}</div>`;
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some animation effects
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.fighter-card, .weight-class-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize scroll animations when page loads
window.addEventListener('load', addScrollAnimations);

// Handle browser back/forward buttons
window.addEventListener('popstate', function(e) {
    if (e.state && e.state.page) {
        showPage(e.state.page);
    }
});

// Add page state to browser history
function updatePageState(pageId) {
    history.pushState({ page: pageId }, '', `#${pageId}`);
}

// Modify showPage to update browser history
const originalShowPage = showPage;
showPage = function(pageId) {
    originalShowPage(pageId);
    updatePageState(pageId);
};
