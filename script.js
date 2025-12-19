// Desktop Menu button toggle
const menuBtn = document.getElementById('menuBtn');
const menuOverlay = document.getElementById('menuOverlay');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        menuOverlay.classList.toggle('active');
        menuBtn.classList.toggle('active');
    });
}

// Mobile Menu button toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        menuOverlay.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
}

// Mobile Search button toggle
const mobileSearchBtn = document.getElementById('mobileSearchBtn');
const mobileSearchDropdown = document.getElementById('mobileSearchDropdown');

if (mobileSearchBtn && mobileSearchDropdown) {
    mobileSearchBtn.addEventListener('click', () => {
        mobileSearchDropdown.classList.toggle('active');
    });
    
    // Close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileSearchBtn.contains(e.target) && !mobileSearchDropdown.contains(e.target)) {
            mobileSearchDropdown.classList.remove('active');
        }
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        if (menuBtn) menuBtn.classList.remove('active');
        if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
    });
});

// Smooth scrolling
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

// Anime slider - sliding transition
let currentAnime = 0;
const animeSlides = document.querySelectorAll('.anime-slide');
const indicators = document.querySelectorAll('.indicator');

// Set initial state
animeSlides[0].classList.add('active');

function showAnime(index) {
    // Remove prev class from all
    animeSlides.forEach(slide => slide.classList.remove('prev'));
    
    // Add prev class to current slide
    animeSlides[currentAnime].classList.add('prev');
    animeSlides[currentAnime].classList.remove('active');
    
    // Activate new slide
    animeSlides[index].classList.remove('prev');
    animeSlides[index].classList.add('active');
    
    // Update indicators
    indicators.forEach(ind => ind.classList.remove('active'));
    indicators[index].classList.add('active');
    
    currentAnime = index;
}

function nextAnime() {
    const nextIndex = (currentAnime + 1) % animeSlides.length;
    showAnime(nextIndex);
}

// Indicator controls
indicators.forEach(indicator => {
    indicator.addEventListener('click', () => {
        const newIndex = parseInt(indicator.getAttribute('data-index'));
        showAnime(newIndex);
    });
});

// Auto slide every 15 seconds
setInterval(nextAnime, 15000);

// Mobile Villain Slider - Crunchyroll Style
let currentVillain = 0;
const villainCards = document.querySelectorAll('.villain-card');
const villainIndicators = document.querySelectorAll('.villain-indicator');

if (villainCards.length > 0) {
    // Set initial state
    villainCards[0].classList.add('active');

    function showVillain(index) {
        // Remove prev class from all
        villainCards.forEach(card => card.classList.remove('prev'));
        
        // Add prev class to current card
        villainCards[currentVillain].classList.add('prev');
        villainCards[currentVillain].classList.remove('active');
        
        // Activate new card
        villainCards[index].classList.remove('prev');
        villainCards[index].classList.add('active');
        
        // Update indicators
        villainIndicators.forEach(ind => ind.classList.remove('active'));
        villainIndicators[index].classList.add('active');
        
        currentVillain = index;
    }

    function nextVillain() {
        const nextIndex = (currentVillain + 1) % villainCards.length;
        showVillain(nextIndex);
    }

    // Indicator controls
    villainIndicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            const newIndex = parseInt(indicator.getAttribute('data-index'));
            showVillain(newIndex);
        });
    });

    // Auto slide every 8 seconds
    setInterval(nextVillain, 8000);

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    const villainSlider = document.getElementById('villainSlider');

    if (villainSlider) {
        villainSlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        villainSlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next
                    nextVillain();
                } else {
                    // Swipe right - previous
                    const prevIndex = (currentVillain - 1 + villainCards.length) % villainCards.length;
                    showVillain(prevIndex);
                }
            }
        }
    }
}



// Scroll to top button
const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth scroll for sidebar navigation - INTERSECTION OBSERVER VERSION
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const sections = document.querySelectorAll('section[id]');
    
    console.log('Nav items:', navItems.length);
    console.log('Sections:', sections.length);
    
    // Click handler for navigation
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Intersection Observer for scroll spy
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    let currentActive = null;
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                console.log('Section visible:', sectionId);
                
                // Remove active from all
                navItems.forEach(item => item.classList.remove('active'));
                
                // Add active to matching nav item
                navItems.forEach(item => {
                    if (item.getAttribute('href') === '#' + sectionId) {
                        item.classList.add('active');
                        currentActive = sectionId;
                    }
                });
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
});


// Media Tabs and Video Modal Functionality - FIXED
window.addEventListener('load', function() {
    setTimeout(function() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const videoCards = document.querySelectorAll('.video-card');
        
        console.log('Tab buttons found:', tabBtns.length);
        console.log('Video cards found:', videoCards.length);
        
        if (tabBtns.length === 0 || videoCards.length === 0) {
            console.error('Tabs or video cards not found!');
            return;
        }
        
        tabBtns.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const category = this.getAttribute('data-tab');
                console.log('Tab clicked:', category);
                
                // Remove active class from all tabs
                tabBtns.forEach(function(tab) {
                    tab.classList.remove('active');
                });
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Filter videos
                videoCards.forEach(function(card) {
                    if (category === 'all') {
                        card.style.display = 'block';
                    } else {
                        const cardCategory = card.getAttribute('data-category');
                        if (cardCategory === category) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
        
        // Video Modal Functionality
        const videoModal = document.getElementById('videoModal');
        const videoPlayer = document.getElementById('videoPlayer');
        const closeVideoBtn = document.getElementById('closeVideoModal');
        
        // Add click event to all video cards
        videoCards.forEach(function(card) {
            card.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const iframe = this.querySelector('iframe');
                if (iframe) {
                    const videoSrc = iframe.src;
                    if (videoPlayer && videoModal) {
                        videoPlayer.src = videoSrc + '?autoplay=1';
                        videoModal.style.display = 'flex';
                    }
                }
            });
        });
        
        // Close modal
        if (closeVideoBtn) {
            closeVideoBtn.addEventListener('click', function() {
                videoModal.style.display = 'none';
                videoPlayer.src = '';
            });
        }
        
        // Close on background click
        if (videoModal) {
            videoModal.addEventListener('click', function(e) {
                if (e.target === videoModal) {
                    videoModal.style.display = 'none';
                    videoPlayer.src = '';
                }
            });
        }
        
        // Close on ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && videoModal && videoModal.style.display === 'flex') {
                videoModal.style.display = 'none';
                videoPlayer.src = '';
            }
        });
        
        console.log('Media tabs and video modal initialized successfully!');
    }, 500);
});

// Simple Character Popup - WORKING VERSION
window.addEventListener('load', function() {
    console.log('Popup script loading...');
    
    const popup = document.getElementById('simplePopup');
    const closeBtn = document.querySelector('.popup-close');
    const characterCards = document.querySelectorAll('.character-card');
    
    console.log('Found popup:', popup);
    console.log('Found cards:', characterCards.length);
    
    if (!popup) {
        console.error('Popup element not found!');
        return;
    }
    
    // Add click event to all character cards
    characterCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        
        card.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Card clicked:', index);
            
            const name = this.getAttribute('data-name') || 'Unknown Character';
            const role = this.getAttribute('data-role') || 'Character';
            const info = this.getAttribute('data-info') || 'No information available.';
            
            console.log('Showing popup for:', name);
            
            document.getElementById('popupName').textContent = name;
            document.getElementById('popupRole').textContent = role;
            document.getElementById('popupInfo').textContent = info;
            
            popup.style.display = 'flex';
            popup.classList.add('show');
        });
    });
    
    // Close popup when clicking X
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            console.log('Closing popup');
            popup.style.display = 'none';
            popup.classList.remove('show');
        });
    }
    
    // Close popup when clicking outside
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            console.log('Closing popup (outside click)');
            popup.style.display = 'none';
            popup.classList.remove('show');
        }
    });
    
    console.log('Popup system ready!');
});


// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-button');
    const movieCards = document.querySelectorAll('.movie-card');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        movieCards.forEach(card => {
            const title = card.querySelector('.movie-title').textContent.toLowerCase();
            const year = card.querySelector('.year-badge')?.textContent.toLowerCase() || '';
            const season = card.querySelector('.season-badge')?.textContent.toLowerCase() || '';
            
            // Check if search term matches title, year, or season
            if (title.includes(searchTerm) || year.includes(searchTerm) || season.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // If search is empty, show all cards
        if (searchTerm === '') {
            movieCards.forEach(card => {
                card.style.display = 'block';
            });
        }
    }
    
    // Search on button click
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    // Search on Enter key
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Real-time search as user types
        searchInput.addEventListener('input', performSearch);
    }
});
