// ===== DISCOVER PAGE FUNCTIONALITY =====

// Mobile Menu Toggle (reuse from main script)
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu li a').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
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

// Newsletter Form Handling
const discoverNewsletterForm = document.getElementById('discoverNewsletterForm');
if (discoverNewsletterForm) {
    discoverNewsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = discoverNewsletterForm.querySelector('input[type="email"]').value;
        const button = discoverNewsletterForm.querySelector('button');
        const originalText = button.textContent;
        
        // Show success message
        button.textContent = '✓ Subscribed!';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            discoverNewsletterForm.reset();
        }, 3000);
    });
}

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Subscribe Form in Footer
const subscribeForm = document.querySelector('.subscribe-form');
if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = subscribeForm.querySelector('input[type="email"]').value;
        alert('Thank you for subscribing! We will send updates to: ' + email);
        subscribeForm.reset();
    });
}

// Animate Trending Cards on Scroll
const animateTrendingCards = () => {
    const trendingCards = document.querySelectorAll('.trending-card');
    
    trendingCards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;
        const cardBottom = card.getBoundingClientRect().bottom;
        
        if (cardTop < window.innerHeight - 50 && cardBottom > 0) {
            if (!card.classList.contains('animated')) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                    card.classList.add('animated');
                }, index * 100);
            }
        }
    });
};

// Initialize trending cards animation
document.querySelectorAll('.trending-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Animate Category Tiles on Scroll
const animateCategoryTiles = () => {
    const categoryTiles = document.querySelectorAll('.category-tile');
    
    categoryTiles.forEach((tile, index) => {
        const tileTop = tile.getBoundingClientRect().top;
        const tileBottom = tile.getBoundingClientRect().bottom;
        
        if (tileTop < window.innerHeight - 50 && tileBottom > 0) {
            if (!tile.classList.contains('animated')) {
                setTimeout(() => {
                    tile.style.opacity = '1';
                    tile.style.transform = 'scale(1)';
                    tile.classList.add('animated');
                }, index * 80);
            }
        }
    });
};

// Initialize category tiles animation
document.querySelectorAll('.category-tile').forEach(tile => {
    tile.style.opacity = '0';
    tile.style.transform = 'scale(0.9)';
    tile.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Animate Collection Cards on Scroll
const animateCollectionCards = () => {
    const collectionCards = document.querySelectorAll('.collection-card');
    
    collectionCards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;
        const cardBottom = card.getBoundingClientRect().bottom;
        
        if (cardTop < window.innerHeight - 50 && cardBottom > 0) {
            if (!card.classList.contains('animated')) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                    card.classList.add('animated');
                }, index * 150);
            }
        }
    });
};

// Initialize collection cards animation
document.querySelectorAll('.collection-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Animate Tags on Scroll
const animateTags = () => {
    const tags = document.querySelectorAll('.tag-pill');
    const tagsSection = document.querySelector('.discover-tags');
    
    if (tagsSection) {
        const sectionTop = tagsSection.getBoundingClientRect().top;
        const sectionBottom = tagsSection.getBoundingClientRect().bottom;
        
        if (sectionTop < window.innerHeight - 100 && sectionBottom > 0) {
            tags.forEach((tag, index) => {
                if (!tag.classList.contains('animated')) {
                    setTimeout(() => {
                        tag.style.opacity = '1';
                        tag.style.transform = 'scale(1)';
                        tag.classList.add('animated');
                    }, index * 50);
                }
            });
        }
    }
};

// Initialize tags animation
document.querySelectorAll('.tag-pill').forEach(tag => {
    tag.style.opacity = '0';
    tag.style.transform = 'scale(0.8)';
    tag.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
});

// Animate Social Feed Items on Scroll
const animateSocialFeed = () => {
    const socialItems = document.querySelectorAll('.social-item');
    
    socialItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        const itemBottom = item.getBoundingClientRect().bottom;
        
        if (itemTop < window.innerHeight - 50 && itemBottom > 0) {
            if (!item.classList.contains('animated')) {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                    item.classList.add('animated');
                }, index * 80);
            }
        }
    });
};

// Initialize social items animation
document.querySelectorAll('.social-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.9)';
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
});

// Discover Hero Parallax Effect
const discoverHero = document.querySelector('.discover-hero');
let ticking = false;

if (discoverHero) {
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const heroHeight = discoverHero.offsetHeight;
                
                if (scrolled <= heroHeight) {
                    const parallaxValue = scrolled * 0.5;
                    discoverHero.style.backgroundPositionY = parallaxValue + 'px';
                }
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
}

// Add all discover animations to scroll listener
window.addEventListener('scroll', () => {
    animateTrendingCards();
    animateCategoryTiles();
    animateCollectionCards();
    animateTags();
    animateSocialFeed();
});

// Trigger animations on load
window.addEventListener('load', () => {
    animateTrendingCards();
    animateCategoryTiles();
    animateCollectionCards();
    animateTags();
    animateSocialFeed();
});

// Add click animation to trending cards
document.querySelectorAll('.trending-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Add hover sound effect simulation (visual feedback)
document.querySelectorAll('.category-tile, .collection-card').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

// Tag filter functionality (simulated)
document.querySelectorAll('.tag-pill').forEach(tag => {
    tag.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all tags
        document.querySelectorAll('.tag-pill').forEach(t => {
            t.style.background = '';
            t.style.color = '';
        });
        
        // Add active state to clicked tag
        this.style.background = 'var(--accent-color)';
        this.style.color = 'white';
        
        // Show loading effect
        const container = document.querySelector('.discover-trending .container');
        if (container) {
            container.style.opacity = '0.5';
            setTimeout(() => {
                container.style.opacity = '1';
            }, 500);
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
        }
        
        lastScroll = currentScroll;
    });
}

// Add loading animation on page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add entrance animation to hero content
const heroContent = document.querySelector('.discover-hero-content');
if (heroContent) {
    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 300);
}

console.log('Discover Page Loaded Successfully!');
