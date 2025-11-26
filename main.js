// VoiceGuard - Main JavaScript File
// Handles all interactive functionality and animations

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initTypedText();
    initScrollReveal();
    initAuthenticityCounter();
    initVoiceProfiles();
    initAnalyticsChart();
    initSmoothScrolling();
    initNavigation();
    
    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'demo':
            initDemoPage();
            break;
        case 'pricing':
            initPricingPage();
            break;
        case 'about':
            initAboutPage();
            break;
        default:
            initHomePage();
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('demo')) return 'demo';
    if (path.includes('pricing')) return 'pricing';
    if (path.includes('about')) return 'about';
    return 'home';
}

// Typed text animation for hero section
function initTypedText() {
    const typedElement = document.getElementById('typed-text');
    if (!typedElement) return;
    
    const typed = new Typed('#typed-text', {
        strings: [
            'Protect Your Brand Voice',
            'Ensure Content Consistency',
            'Automate Brand Compliance',
            'Scale Content Quality'
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        showCursor: false
    });
}

// Scroll reveal animations
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Authenticity score counter animation
function initAuthenticityCounter() {
    const counter = document.getElementById('score-counter');
    if (!counter) return;
    
    let currentScore = 0;
    const targetScore = 92;
    const duration = 2000;
    const increment = targetScore / (duration / 16);
    
    const animateCounter = () => {
        if (currentScore < targetScore) {
            currentScore += increment;
            counter.textContent = Math.floor(currentScore);
            requestAnimationFrame(animateCounter);
        } else {
            counter.textContent = targetScore;
        }
    };
    
    // Start animation when hero section is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateCounter, 500);
                heroObserver.unobserve(entry.target);
            }
        });
    });
    
    const heroSection = document.querySelector('.gradient-mesh');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
}

// Voice profile switching
function initVoiceProfiles() {
    const profiles = document.querySelectorAll('.voice-profile');
    
    profiles.forEach(profile => {
        profile.addEventListener('click', function() {
            // Remove active class from all profiles
            profiles.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked profile
            this.classList.add('active');
            
            // Animate profile selection
            anime({
                targets: this,
                scale: [0.98, 1],
                duration: 200,
                easing: 'easeOutQuad'
            });
            
            // Update authenticity score based on profile
            updateAuthenticityScore(this);
        });
    });
}

function updateAuthenticityScore(activeProfile) {
    const scoreCounter = document.getElementById('score-counter');
    const profileName = activeProfile.querySelector('h3').textContent;
    
    const scores = {
        'LinkedIn Voice': 94,
        'TikTok Voice': 87,
        'Email Voice': 96
    };
    
    const targetScore = scores[profileName] || 92;
    const currentScore = parseInt(scoreCounter.textContent);
    
    anime({
        targets: { score: currentScore },
        score: targetScore,
        duration: 1000,
        easing: 'easeOutQuad',
        update: function(anim) {
            scoreCounter.textContent = Math.floor(anim.animatables[0].target.score);
        }
    });
}

// Analytics chart initialization
function initAnalyticsChart() {
    const chartElement = document.getElementById('analytics-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        title: {
            text: 'Content Authenticity Trends',
            textStyle: {
                color: '#1a2332',
                fontSize: 18,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderColor: '#3b82f6',
            textStyle: {
                color: '#1a2332'
            }
        },
        legend: {
            data: ['Authenticity Score', 'Content Volume', 'Engagement'],
            bottom: 0,
            textStyle: {
                color: '#6b7280'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
            axisLine: {
                lineStyle: {
                    color: '#e5e7eb'
                }
            },
            axisLabel: {
                color: '#6b7280'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#e5e7eb'
                }
            },
            axisLabel: {
                color: '#6b7280'
            },
            splitLine: {
                lineStyle: {
                    color: '#f3f4f6'
                }
            }
        },
        series: [
            {
                name: 'Authenticity Score',
                type: 'line',
                smooth: true,
                data: [85, 87, 89, 92, 94, 96, 98],
                lineStyle: {
                    color: '#10b981',
                    width: 3
                },
                itemStyle: {
                    color: '#10b981'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(16, 185, 129, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(16, 185, 129, 0.05)'
                        }]
                    }
                }
            },
            {
                name: 'Content Volume',
                type: 'line',
                smooth: true,
                data: [45, 52, 61, 78, 85, 92, 108],
                lineStyle: {
                    color: '#3b82f6',
                    width: 3
                },
                itemStyle: {
                    color: '#3b82f6'
                }
            },
            {
                name: 'Engagement',
                type: 'line',
                smooth: true,
                data: [72, 75, 78, 82, 87, 91, 95],
                lineStyle: {
                    color: '#f59e0b',
                    width: 3
                },
                itemStyle: {
                    color: '#f59e0b'
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        chart.resize();
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = getCurrentPage();
    
    // Set active nav item based on current page
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if ((currentPage === 'home' && href === '#home') ||
            (currentPage !== 'home' && href.includes(currentPage))) {
            link.classList.add('active');
        }
    });
    
    // Update active nav item on scroll for home page
    if (currentPage === 'home') {
        const sections = document.querySelectorAll('section[id]');
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-80px 0px -50% 0px'
        };
        
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const targetId = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${targetId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);
        
        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }
}

// Home page specific functionality
function initHomePage() {
    // Add any home page specific functionality here
    console.log('Home page initialized');
}

// Demo page functionality
function initDemoPage() {
    initVoiceTraining();
    initContentAnalysis();
    initCorrectionSystem();
}

function initVoiceTraining() {
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const trainingProgress = document.getElementById('training-progress');
    
    if (!uploadZone) return;
    
    // Drag and drop functionality
    uploadZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('border-electric', 'bg-electric/5');
    });
    
    uploadZone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.classList.remove('border-electric', 'bg-electric/5');
    });
    
    uploadZone.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('border-electric', 'bg-electric/5');
        
        const files = e.dataTransfer.files;
        handleFileUpload(files);
    });
    
    uploadZone.addEventListener('click', function() {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function() {
        handleFileUpload(this.files);
    });
}

function handleFileUpload(files) {
    const trainingProgress = document.getElementById('training-progress');
    const progressBar = document.getElementById('progress-bar');
    const statusText = document.getElementById('status-text');
    
    // Simulate training process
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = `${progress}%`;
        statusText.textContent = `Training AI model... ${Math.floor(progress)}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            statusText.textContent = 'Training complete! Your brand voice profile is ready.';
            
            // Show training results
            setTimeout(() => {
                showTrainingResults();
            }, 1000);
        }
    }, 200);
}

function showTrainingResults() {
    const resultsDiv = document.getElementById('training-results');
    if (resultsDiv) {
        resultsDiv.classList.remove('hidden');
        anime({
            targets: resultsDiv,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 600,
            easing: 'easeOutQuad'
        });
    }
}

function initContentAnalysis() {
    const contentInput = document.getElementById('content-input');
    const authenticityDisplay = document.getElementById('authenticity-display');
    
    if (!contentInput) return;
    
    let analysisTimeout;
    
    contentInput.addEventListener('input', function() {
        clearTimeout(analysisTimeout);
        
        analysisTimeout = setTimeout(() => {
            analyzeContent(this.value);
        }, 500);
    });
}

function analyzeContent(text) {
    if (text.length < 50) return;
    
    const authenticityScore = calculateAuthenticityScore(text);
    updateAuthenticityDisplay(authenticityScore);
    highlightIssues(text);
}

function calculateAuthenticityScore(text) {
    // Mock authenticity calculation
    const factors = {
        length: Math.min(text.length / 500, 1) * 20,
        vocabulary: Math.random() * 30,
        tone: Math.random() * 25,
        structure: Math.random() * 25
    };
    
    return Math.floor(factors.length + factors.vocabulary + factors.tone + factors.structure);
}

function updateAuthenticityDisplay(score) {
    const scoreElement = document.getElementById('current-score');
    const progressRing = document.getElementById('progress-ring');
    
    if (scoreElement) {
        anime({
            targets: { score: parseInt(scoreElement.textContent) || 0 },
            score: score,
            duration: 1000,
            easing: 'easeOutQuad',
            update: function(anim) {
                scoreElement.textContent = Math.floor(anim.animatables[0].target.score);
            }
        });
    }
    
    if (progressRing) {
        const circumference = 2 * Math.PI * 45; // radius = 45
        const offset = circumference - (score / 100) * circumference;
        progressRing.style.strokeDashoffset = offset;
    }
}

function highlightIssues(text) {
    const highlightsDiv = document.getElementById('content-highlights');
    if (!highlightsDiv) return;
    
    // Mock issue highlighting
    const issues = [
        { start: 10, end: 25, type: 'tone', suggestion: 'Consider a more professional tone' },
        { start: 50, end: 65, type: 'word-choice', suggestion: 'Replace with brand-approved terminology' },
        { start: 80, end: 95, type: 'structure', suggestion: 'Improve sentence structure for clarity' }
    ];
    
    let highlightedText = text;
    issues.forEach((issue, index) => {
        const before = highlightedText.substring(0, issue.start);
        const issueText = highlightedText.substring(issue.start, issue.end);
        const after = highlightedText.substring(issue.end);
        
        highlightedText = before + `<span class="highlight-${issue.type}" data-suggestion="${issue.suggestion}">${issueText}</span>` + after;
    });
    
    highlightsDiv.innerHTML = highlightedText;
}

function initCorrectionSystem() {
    const suggestionsList = document.getElementById('suggestions-list');
    const applyAllBtn = document.getElementById('apply-all-btn');
    
    if (!suggestionsList) return;
    
    // Mock suggestions
    const suggestions = [
        { id: 1, type: 'tone', original: 'awesome stuff', suggested: 'excellent solutions', accepted: false },
        { id: 2, type: 'word-choice', original: 'guys', suggested: 'team members', accepted: false },
        { id: 3, type: 'structure', original: 'we do this and that', suggested: 'we provide comprehensive solutions', accepted: false }
    ];
    
    renderSuggestions(suggestions);
}

function renderSuggestions(suggestions) {
    const suggestionsList = document.getElementById('suggestions-list');
    if (!suggestionsList) return;
    
    suggestionsList.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-gray-700">${suggestion.type.toUpperCase()}</span>
                <button onclick="toggleSuggestion(${suggestion.id})" class="text-electric hover:text-blue-600">
                    ${suggestion.accepted ? '✓' : '○'}
                </button>
            </div>
            <div class="text-sm">
                <span class="text-gray-500 line-through">${suggestion.original}</span>
                <span class="text-emerald mx-2">→</span>
                <span class="text-navy font-medium">${suggestion.suggested}</span>
            </div>
        </div>
    `).join('');
}

function toggleSuggestion(id) {
    // Toggle suggestion acceptance
    console.log('Toggle suggestion:', id);
}

// Pricing page functionality
function initPricingPage() {
    initPricingCalculator();
    initFeatureComparison();
}

function initPricingCalculator() {
    const wordCountSlider = document.getElementById('word-count-slider');
    const userCountSlider = document.getElementById('user-count-slider');
    
    if (!wordCountSlider) return;
    
    wordCountSlider.addEventListener('input', updatePricing);
    userCountSlider.addEventListener('input', updatePricing);
}

function updatePricing() {
    const wordCount = document.getElementById('word-count-slider').value;
    const userCount = document.getElementById('user-count-slider').value;
    
    // Mock pricing calculation
    const basePrice = 99;
    const wordMultiplier = Math.ceil(wordCount / 10000);
    const userMultiplier = userCount;
    
    const totalPrice = basePrice * wordMultiplier * userMultiplier;
    
    document.getElementById('calculated-price').textContent = `$${totalPrice}/month`;
}

function initFeatureComparison() {
    const comparisonToggle = document.getElementById('comparison-toggle');
    if (!comparisonToggle) return;
    
    comparisonToggle.addEventListener('change', function() {
        const detailedRows = document.querySelectorAll('.detailed-feature');
        detailedRows.forEach(row => {
            row.style.display = this.checked ? 'table-row' : 'none';
        });
    });
}

// About page functionality
function initAboutPage() {
    initTeamCards();
    initContactForm();
}

function initTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                rotateY: 5,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                rotateY: 0,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Mock form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.classList.add('bg-emerald');
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('bg-emerald');
                this.reset();
            }, 2000);
        }, 1500);
    });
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('Page loaded in', performance.now(), 'ms');
});