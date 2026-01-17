/* ============================================
   INDIAN HARVEST FESTIVALS - JAVASCRIPT
   Handles audio playback and interactions
   ============================================ */

/* ============================================
   TABLE OF CONTENTS
   --------------------------------------------
   1. Audio Configuration
   2. Audio Control Functions
   3. Festival Card Interactions (Home Page)
   4. Section Hover Sounds (Festival Pages)
   5. Navigation Toggle (Mobile)
   6. Page Load Animations
   7. Utility Functions
   ============================================ */

// Wait for the page to fully load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌾 Indian Harvest Festivals - Website Loaded!');
    
    // Initialize all features
    initAudio();
    initCardInteractions();
    initSectionSounds();
    initNavigation();
    initAnimations();
});

/* ============================================
   1. AUDIO CONFIGURATION
   ============================================ */

// Audio file paths for each festival
// Replace these paths with your actual audio files
const audioConfig = {
    sankranti: {
        file: 'sounds/sankranti.mp3',  // Flute or wind sounds for kite festival
        volume: 0.3
    },
    pongal: {
        file: 'sounds/pongal.mp3',     // Nadaswaram or traditional South Indian music
        volume: 0.3
    },
    lohri: {
        file: 'sounds/lohri.mp3',      // Dhol beats or bonfire crackling
        volume: 0.3
    },
    bihu: {
        file: 'sounds/bihu.mp3',       // Pepa (horn) or Bihu folk music
        volume: 0.3
    }
};

// Store audio objects
const audioPlayers = {};

/* ============================================
   2. AUDIO CONTROL FUNCTIONS
   ============================================ */

/**
 * Initialize audio players for all festivals
 */
function initAudio() {
    // Create audio elements for each festival
    for (const festival in audioConfig) {
        const audio = new Audio();
        audio.src = audioConfig[festival].file;
        audio.volume = audioConfig[festival].volume;
        audio.loop = true;  // Loop while hovering
        audio.preload = 'auto';
        
        // Store in our audio players object
        audioPlayers[festival] = audio;
        
        // Log for debugging
        console.log(`🎵 Audio loaded for ${festival}`);
    }
}

/**
 * Play audio for a specific festival
 * @param {string} festivalName - Name of the festival
 */
function playAudio(festivalName) {
    const audio = audioPlayers[festivalName];
    
    if (audio) {
        // Reset to beginning
        audio.currentTime = 0;
        
        // Try to play (may be blocked by browser autoplay policy)
        audio.play().catch(function(error) {
            // Silently handle autoplay restrictions
            console.log('Audio play was prevented. User interaction may be required.');
        });
    }
}

/**
 * Stop audio for a specific festival
 * @param {string} festivalName - Name of the festival
 */
function stopAudio(festivalName) {
    const audio = audioPlayers[festivalName];
    
    if (audio) {
        audio.pause();
        audio.currentTime = 0;  // Reset to beginning
    }
}

/**
 * Stop all playing audio
 */
function stopAllAudio() {
    for (const festival in audioPlayers) {
        stopAudio(festival);
    }
}

/* ============================================
   3. FESTIVAL CARD INTERACTIONS (HOME PAGE)
   ============================================ */

/**
 * Initialize hover interactions for festival cards
 */
function initCardInteractions() {
    // Get all festival cards
    const festivalCards = document.querySelectorAll('.festival-card');
    
    festivalCards.forEach(function(card) {
        // Get festival name from data attribute
        const festivalName = card.dataset.festival;
        
        if (festivalName) {
            // Mouse enters card - play sound
            card.addEventListener('mouseenter', function() {
                playAudio(festivalName);
                console.log(`🎵 Playing ${festivalName} sound`);
            });
            
            // Mouse leaves card - stop sound
            card.addEventListener('mouseleave', function() {
                stopAudio(festivalName);
            });
            
            // Touch support for mobile
            card.addEventListener('touchstart', function() {
                stopAllAudio();  // Stop any other playing audio
                playAudio(festivalName);
            });
        }
    });
    
    console.log('✅ Card interactions initialized');
}

/* ============================================
   4. SECTION HOVER SOUNDS (FESTIVAL PAGES)
   ============================================ */

/**
 * Initialize hover sounds for section headings on festival pages
 */
function initSectionSounds() {
    // Get all sound trigger elements
    const soundTriggers = document.querySelectorAll('.sound-trigger');
    
    soundTriggers.forEach(function(trigger) {
        // Get festival name from data attribute
        const festivalName = trigger.dataset.festival;
        
        if (festivalName) {
            // Mouse enters trigger - play sound
            trigger.addEventListener('mouseenter', function() {
                playAudio(festivalName);
            });
            
            // Mouse leaves trigger - stop sound
            trigger.addEventListener('mouseleave', function() {
                stopAudio(festivalName);
            });
        }
    });
    
    // Also add hover sound to hero sections
    const heroSections = document.querySelectorAll('.hero-section');
    
    heroSections.forEach(function(hero) {
        const festivalName = hero.dataset.festival;
        
        if (festivalName) {
            hero.addEventListener('mouseenter', function() {
                playAudio(festivalName);
            });
            
            hero.addEventListener('mouseleave', function() {
                stopAudio(festivalName);
            });
        }
    });
    
    console.log('✅ Section sounds initialized');
}

/* ============================================
   5. NAVIGATION TOGGLE (MOBILE)
   ============================================ */

/**
 * Initialize mobile navigation toggle
 */
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            // Toggle active class on nav links
            navLinks.classList.toggle('active');
            
            // Animate hamburger icon
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    console.log('✅ Navigation initialized');
}

/* ============================================
   6. PAGE LOAD ANIMATIONS
   ============================================ */

/**
 * Initialize page load animations
 */
function initAnimations() {
    // Animate festival cards on home page
    const cards = document.querySelectorAll('.festival-card');
    
    cards.forEach(function(card, index) {
        // Set initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        // Animate with delay based on index
        setTimeout(function() {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
    
    // Animate content sections on festival pages
    const sections = document.querySelectorAll('.section');
    
    // Use Intersection Observer for scroll animations
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);  // Stop observing once animated
                }
            });
        }, {
            threshold: 0.1,  // Trigger when 10% visible
            rootMargin: '0px 0px -50px 0px'
        });
        
        sections.forEach(function(section) {
            section.style.opacity = '0';
            observer.observe(section);
        });
    }
    
    console.log('✅ Animations initialized');
}

/* ============================================
   7. UTILITY FUNCTIONS
   ============================================ */

/**
 * Smooth scroll to element
 * @param {string} elementId - ID of element to scroll to
 */
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} - True if in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Debounce function for performance
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Log that everything is ready
console.log('🎉 All scripts loaded successfully!');
console.log('📢 Tip: Hover over festival cards to hear traditional sounds.');
console.log('📂 Make sure to add your audio files to the "sounds" folder.');

