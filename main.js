// Mobile menu toggle and responsive functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    mobileMenuToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('no-scroll');
                }
            });
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth > 768) {
            const dropdowns = document.querySelectorAll('.dropdown');
            dropdowns.forEach(dropdown => {
                if (!dropdown.contains(e.target)) {
                    const menu = dropdown.querySelector('.dropdown-menu');
                    if (menu) {
                        menu.style.opacity = '0';
                        menu.style.visibility = 'hidden';
                        menu.style.transform = 'translateY(10px)';
                    }
                }
            });
        }
    });
    
    // Window resize handler
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Reset mobile menu if window is resized to desktop size
            if (mobileMenuToggle && navMenu) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        }
    });
});



// Animated counters for about section
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = Math.ceil(target / 100);
            if (count < target) {
                counter.innerText = count + increment;
                setTimeout(updateCount, 18);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// Only animate when in view
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top < window.innerHeight &&
        rect.bottom > 0
    );
}

window.addEventListener('scroll', function onScroll() {
    const aboutCounters = document.querySelector('.about-counters');
    if (aboutCounters && isInViewport(aboutCounters)) {
        animateCounters();
        window.removeEventListener('scroll', onScroll);
    }
});

// Read More toggle
const readMoreBtn = document.getElementById('readMoreBtn');
const readMoreText = document.getElementById('readMoreText');
if (readMoreBtn && readMoreText) {
    readMoreBtn.addEventListener('click', function() {
        readMoreText.classList.toggle('active');
        if (readMoreText.classList.contains('active')) {
            readMoreBtn.textContent = 'Read Less';
        } else {
            readMoreBtn.textContent = 'Read More';
        }
    });
}


document.addEventListener('DOMContentLoaded', function() {
    // Video Slider Functionality
    const videoSlider = {
        slides: document.querySelectorAll('.video-testimonial'),
        prevBtn: document.querySelector('.video-testimonial-slider .prev-arrow'),
        nextBtn: document.querySelector('.video-testimonial-slider .next-arrow'),
        currentIndex: 0,
        autoSlideInterval: null,
        autoSlideDelay: 6000, // 6 seconds
        
        init: function() {
            this.showSlide(this.currentIndex);
            this.setupEventListeners();
            this.startAutoSlide();
            
            // Initialize all videos
            this.slides.forEach((slide, index) => {
                const video = slide.querySelector('video');
                const playPauseBtn = slide.querySelector('.play-pause-btn');
                
                // Ensure all videos are paused initially except the first one
                if (index !== this.currentIndex) {
                    video.pause();
                } else {
                    // For the first video, set up the initial state
                    playPauseBtn.style.display = 'flex';
                    playPauseBtn.querySelector('i').classList.add('fa-play');
                }
                
                // Set up video event listeners
                video.addEventListener('play', () => {
                    playPauseBtn.querySelector('i').classList.replace('fa-play', 'fa-pause');
                    playPauseBtn.style.opacity = '0';
                });
                
                video.addEventListener('pause', () => {
                    playPauseBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
                    playPauseBtn.style.opacity = '1';
                });
                
                // Set up hover behavior for desktop
                const videoWrapper = slide.querySelector('.video-wrapper');
                
                videoWrapper.addEventListener('mouseenter', () => {
                    if (!video.paused) {
                        playPauseBtn.style.opacity = '1';
                    }
                });
                
                videoWrapper.addEventListener('mouseleave', () => {
                    if (!video.paused) {
                        playPauseBtn.style.opacity = '0';
                    }
                });
                
                // Set up tap behavior for mobile
                videoWrapper.addEventListener('click', () => {
                    if (!video.paused) {
                        playPauseBtn.style.opacity = playPauseBtn.style.opacity === '1' ? '0' : '1';
                    }
                });
                
                // Play/pause button click
                playPauseBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (video.paused) {
                        video.play();
                    } else {
                        video.pause();
                    }
                });
            });
        },
        
        showSlide: function(index) {
            // Pause current video before switching
            const currentVideo = this.slides[this.currentIndex].querySelector('video');
            currentVideo.pause();
            currentVideo.currentTime = 0;
            
            // Reset play/pause button of current slide
            const currentPlayBtn = this.slides[this.currentIndex].querySelector('.play-pause-btn');
            currentPlayBtn.style.opacity = '1';
            currentPlayBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
            
            // Hide all slides
            this.slides.forEach(slide => {
                slide.classList.remove('active');
                slide.style.display = 'none';
            });
            
            // Show new slide
            this.currentIndex = (index + this.slides.length) % this.slides.length;
            const activeSlide = this.slides[this.currentIndex];
            activeSlide.classList.add('active');
            activeSlide.style.display = 'block';
            
            // Reset auto-slide timer
            this.resetAutoSlide();
        },
        
        nextSlide: function() {
            this.showSlide(this.currentIndex + 1);
        },
        
        prevSlide: function() {
            this.showSlide(this.currentIndex - 1);
        },
        
        setupEventListeners: function() {
            this.prevBtn.addEventListener('click', () => {
                this.prevSlide();
            });
            
            this.nextBtn.addEventListener('click', () => {
                this.nextSlide();
            });
            
            // Pause auto-slide when hovering over slider
            const sliderContainer = document.querySelector('.video-slider-container');
            sliderContainer.addEventListener('mouseenter', () => {
                this.pauseAutoSlide();
            });
            
            sliderContainer.addEventListener('mouseleave', () => {
                this.startAutoSlide();
            });
        },
        
        startAutoSlide: function() {
            this.pauseAutoSlide(); // Clear any existing interval
            this.autoSlideInterval = setInterval(() => {
                this.nextSlide();
            }, this.autoSlideDelay);
        },
        
        pauseAutoSlide: function() {
            if (this.autoSlideInterval) {
                clearInterval(this.autoSlideInterval);
                this.autoSlideInterval = null;
            }
        },
        
        resetAutoSlide: function() {
            this.pauseAutoSlide();
            this.startAutoSlide();
        }
    };
    
    // Text Slider Functionality
    const textSlider = {
        slides: document.querySelectorAll('.text-testimonial'),
        dotsContainer: document.querySelector('.slider-dots'),
        currentIndex: 0,
        autoSlideInterval: null,
        autoSlideDelay: 8000, // 8 seconds
        
        init: function() {
            this.showSlide(this.currentIndex);
            this.createDots();
            this.setupEventListeners();
            this.startAutoSlide();
        },
        
        showSlide: function(index) {
            // Hide all slides
            this.slides.forEach(slide => {
                slide.classList.remove('active');
                slide.style.display = 'none';
            });
            
            // Show new slide
            this.currentIndex = (index + this.slides.length) % this.slides.length;
            const activeSlide = this.slides[this.currentIndex];
            activeSlide.classList.add('active');
            activeSlide.style.display = 'block';
            
            // Update dots
            this.updateDots();
            
            // Reset auto-slide timer
            this.resetAutoSlide();
        },
        
        nextSlide: function() {
            this.showSlide(this.currentIndex + 1);
        },
        
        prevSlide: function() {
            this.showSlide(this.currentIndex - 1);
        },
        
        createDots: function() {
            // Clear existing dots
            this.dotsContainer.innerHTML = '';
            
            // Create new dots
            this.slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === this.currentIndex) {
                    dot.classList.add('active');
                }
                dot.addEventListener('click', () => {
                    this.showSlide(index);
                });
                this.dotsContainer.appendChild(dot);
            });
        },
        
        updateDots: function() {
            const dots = this.dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === this.currentIndex);
            });
        },
        
        setupEventListeners: function() {
            // Pause auto-slide when hovering over slider
            const sliderContainer = document.querySelector('.text-slider-container');
            sliderContainer.addEventListener('mouseenter', () => {
                this.pauseAutoSlide();
            });
            
            sliderContainer.addEventListener('mouseleave', () => {
                this.startAutoSlide();
            });
        },
        
        startAutoSlide: function() {
            this.pauseAutoSlide(); // Clear any existing interval
            this.autoSlideInterval = setInterval(() => {
                this.nextSlide();
            }, this.autoSlideDelay);
        },
        
        pauseAutoSlide: function() {
            if (this.autoSlideInterval) {
                clearInterval(this.autoSlideInterval);
                this.autoSlideInterval = null;
            }
        },
        
        resetAutoSlide: function() {
            this.pauseAutoSlide();
            this.startAutoSlide();
        }
    };
    
    // Initialize both sliders
    videoSlider.init();
    textSlider.init();
    
    // Add smooth transitions when slides change
    const style = document.createElement('style');
    style.textContent = `
        .video-testimonial {
            transition: opacity 0.6s ease, transform 0.6s ease;
            opacity: 0;
            transform: scale(0.95);
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
        }
        
        .video-testimonial.active {
            opacity: 1;
            transform: scale(1);
            position: relative;
        }
        
        .text-testimonial {
            transition: opacity 0.6s ease;
            opacity: 0;
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
        }
        
        .text-testimonial.active {
            opacity: 1;
            position: relative;
        }
        
        .video-wrapper.reel-video .play-pause-btn {
            transition: opacity 0.3s ease, transform 0.3s ease;
            display: flex;
            opacity: 1;
        }
        
        /* Ensure proper stacking context */
        .video-slider-container, .text-slider-container {
            position: relative;
            min-height: 300px; /* Prevent layout shift during transitions */
        }
    `;
    document.head.appendChild(style);
    
    // Handle mobile touch events for better UX
    let touchStartX = 0;
    let touchEndX = 0;
    
    function handleTouchStart(e) {
        touchStartX = e.changedTouches[0].screenX;
    }
    
    function handleTouchEnd(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }
    
    function handleSwipe() {
        const difference = touchStartX - touchEndX;
        if (Math.abs(difference) > 50) { // Only consider significant swipes
            if (difference > 50) {
                // Swipe left - next slide
                videoSlider.nextSlide();
                textSlider.nextSlide();
            } else if (difference < -50) {
                // Swipe right - prev slide
                videoSlider.prevSlide();
                textSlider.prevSlide();
            }
        }
    }
    
    // Add touch event listeners to both sliders
    document.querySelector('.video-slider-container').addEventListener('touchstart', handleTouchStart, { passive: true });
    document.querySelector('.video-slider-container').addEventListener('touchend', handleTouchEnd, { passive: true });
    document.querySelector('.text-slider-container').addEventListener('touchstart', handleTouchStart, { passive: true });
    document.querySelector('.text-slider-container').addEventListener('touchend', handleTouchEnd, { passive: true });
});


// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// Footer functionality
document.addEventListener('DOMContentLoaded', function() {
    // Update copyright year
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Back to top button
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
        
        backToTopButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            // Simple validation
            if (emailInput.value && emailInput.value.includes('@')) {
                // Here you would typically send the data to your server
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Form validation and enhancement
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add floating label functionality
            if (input.type !== 'submit' && input.type !== 'button') {
                input.addEventListener('focus', function() {
                    this.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', function() {
                    if (!this.value) {
                        this.parentElement.classList.remove('focused');
                    }
                });
                
                // Check if input has value on load
                if (input.value) {
                    input.parentElement.classList.add('focused');
                }
            }
        });
        
        // Form submission handling
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                // Show error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'form-error';
                errorMessage.textContent = 'Please fill in all required fields.';
                form.appendChild(errorMessage);
                
                setTimeout(() => {
                    errorMessage.remove();
                }, 3000);
            }
        });
    });
});

// Performance optimization: Debounce scroll events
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

document.addEventListener("DOMContentLoaded", function () {
    const addressElement = document.querySelector('.footer-contact .contact-item span');
    if (addressElement && addressElement.textContent.includes("Dubai")) {
        addressElement.textContent = addressElement.textContent.replace("Dubai", "Abu Dhabi");
    }
});
// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Add any scroll-based functionality here
    const header = document.querySelector('.site-header');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);



