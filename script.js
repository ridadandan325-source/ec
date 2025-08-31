// Global Variables
let cart = [];
let products = [];
let currentLanguage = 'ar'; // Default language
let currentTheme = 'light'; // Default theme

// Product Data - سيارات حقيقية
const carProducts = [
    {
        id: 1,
        name: {
            ar: "مرسيدس S-Class 2024",
            en: "Mercedes S-Class 2024"
        },
        price: 1200000, // 1.2 مليون دينار أردني
        description: {
            ar: "سيارة فاخرة من فئة S-Class مع أحدث التقنيات والراحة القصوى",
            en: "Luxury S-Class sedan with latest technology and ultimate comfort"
        },
        image: "https://images.unsplash.com/photo-1618843479618-39b0c8b0b8b0?w=500&h=300&fit=crop",
        category: {
            ar: "فاخرة",
            en: "Luxury"
        },
        year: 2024,
        engine: {
            ar: "3.0L V6",
            en: "3.0L V6"
        },
        transmission: {
            ar: "أوتوماتيك",
            en: "Automatic"
        },
        fuel: {
            ar: "بنزين",
            en: "Gasoline"
        }
    },
    {
        id: 2,
        name: {
            ar: "BMW X7 2024",
            en: "BMW X7 2024"
        },
        price: 1020000, // 1.02 مليون دينار أردني
        description: {
            ar: "SUV فاخر مع مساحة داخلية واسعة وتصميم أنيق",
            en: "Luxury SUV with spacious interior and elegant design"
        },
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&h=300&fit=crop",
        category: {
            ar: "SUV",
            en: "SUV"
        },
        year: 2024,
        engine: {
            ar: "4.4L V8",
            en: "4.4L V8"
        },
        transmission: {
            ar: "أوتوماتيك",
            en: "Automatic"
        },
        fuel: {
            ar: "بنزين",
            en: "Gasoline"
        }
    },
    {
        id: 3,
        name: {
            ar: "أودي A8 2024",
            en: "Audi A8 2024"
        },
        price: 960000, // 960 ألف دينار أردني
        description: {
            ar: "سيارة سيدان فاخرة مع تقنيات متقدمة وراحة استثنائية",
            en: "Luxury sedan with advanced technology and exceptional comfort"
        },
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&h=300&fit=crop",
        category: {
            ar: "فاخرة",
            en: "Luxury"
        },
        year: 2024,
        engine: {
            ar: "3.0L V6",
            en: "3.0L V6"
        },
        transmission: {
            ar: "أوتوماتيك",
            en: "Automatic"
        },
        fuel: {
            ar: "هجين",
            en: "Hybrid"
        }
    },
    {
        id: 4,
        name: {
            ar: "تسلا Model S 2024",
            en: "Tesla Model S 2024"
        },
        price: 635000, // 635 ألف دينار أردني
        description: {
            ar: "سيارة كهربائية فاخرة مع أداء استثنائي وتقنيات المستقبل",
            en: "Electric luxury car with exceptional performance and future technology"
        },
        image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=500&h=300&fit=crop",
        category: {
            ar: "كهربائية",
            en: "Electric"
        },
        year: 2024,
        engine: {
            ar: "كهربائي",
            en: "Electric"
        },
        transmission: {
            ar: "أوتوماتيك",
            en: "Automatic"
        },
        fuel: {
            ar: "كهرباء",
            en: "Electricity"
        }
    },
    {
        id: 5,
        name: {
            ar: "بورش كايين 2024",
            en: "Porsche Cayenne 2024"
        },
        price: 820000, // 820 ألف دينار أردني
        description: {
            ar: "SUV رياضي مع أداء استثنائي وتصميم بورش المميز",
            en: "Sports SUV with exceptional performance and distinctive Porsche design"
        },
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=300&fit=crop",
        category: {
            ar: "SUV",
            en: "SUV"
        },
        year: 2024,
        engine: {
            ar: "3.0L V6",
            en: "3.0L V6"
        },
        transmission: {
            ar: "أوتوماتيك",
            en: "Automatic"
        },
        fuel: {
            ar: "بنزين",
            en: "Gasoline"
        }
    },
    {
        id: 6,
        name: {
            ar: "رنج روفر 2024",
            en: "Range Rover 2024"
        },
        price: 920000, // 920 ألف دينار أردني
        description: {
            ar: "SUV فاخر مع قدرات خارجية استثنائية وراحة داخلية فائقة",
            en: "Luxury SUV with exceptional off-road capabilities and superb interior comfort"
        },
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&h=300&fit=crop",
        category: {
            ar: "SUV",
            en: "SUV"
        },
        year: 2024,
        engine: {
            ar: "3.0L I6",
            en: "3.0L I6"
        },
        transmission: {
            ar: "أوتوماتيك",
            en: "Automatic"
        },
        fuel: {
            ar: "ديزل",
            en: "Diesel"
        }
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadProducts();
    setupAnimations();
});

// Initialize the application
function initializeApp() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('carCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Load language and theme preferences
    const savedLanguage = localStorage.getItem('language') || 'ar';
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    setLanguage(savedLanguage);
    setTheme(savedTheme);
    
    // Set current year
    const currentYear = new Date().getFullYear();
    updateFooterYear(currentYear);
}

// Setup event listeners
function setupEventListeners() {
    // Cart toggle
    const cartIcon = document.querySelector('.nav-cart');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    // Close cart when clicking outside
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Language toggle
    const langToggle = document.getElementById('langToggle');
    langToggle.addEventListener('click', toggleLanguage);
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', toggleTheme);
    
    // Smooth scrolling for navigation links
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
    
    // CTA button scroll to products
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        document.querySelector('#products').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', handleContactSubmit);
}

// Load and display products
function loadProducts() {
    products = carProducts;
    renderProducts();
}

// Render products in the grid
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-overlay">
                <div class="product-details">
                    <span class="product-category">${product.category}</span>
                    <span class="product-year">${product.year}</span>
                </div>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-specs">
                <span><i class="fas fa-cog"></i> ${product.engine}</span>
                <span><i class="fas fa-exchange-alt"></i> ${product.transmission}</span>
                <span><i class="fas fa-gas-pump"></i> ${product.fuel}</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${formatPrice(product.price)} ريال</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> أضف إلى السلة
            </button>
        </div>
    `;
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
    
    return card;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('carCart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showNotification('تم إضافة السيارة إلى السلة بنجاح!', 'success');
    
    // Animate cart icon
    animateCartIcon();
}

// Update cart count display
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Animate count change
    cartCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)} × ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button onclick="removeFromCart(${item.id})" class="remove-btn">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    cartTotal.textContent = formatPrice(total);
}

// Update product quantity in cart
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('carCart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
    }
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('carCart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    
    showNotification('تم إزالة السيارة من السلة', 'info');
}

// Format price with commas
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animate cart icon
function animateCartIcon() {
    const cartIcon = document.querySelector('.nav-cart');
    cartIcon.style.transform = 'scale(1.2) rotate(10deg)';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
}

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;
    
    if (!name || !email || !message) {
        showNotification('يرجى ملء جميع الحقول', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('جاري إرسال الرسالة...', 'info');
    
    setTimeout(() => {
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
        e.target.reset();
    }, 2000);
}

// Setup animations and effects
function setupAnimations() {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const car3d = document.querySelector('.car-3d');
        
        if (hero && car3d) {
            const rate = scrolled * -0.5;
            car3d.style.transform = `translateY(${rate}px) rotateY(${scrolled * 0.1}deg)`;
        }
    });
    
    // Intersection Observer for fade-in animations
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
    
    // Observe elements for animation
    document.querySelectorAll('.product-card, .feature, .info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Header scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const header = document.querySelector('.header');
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// Add floating particles effect
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        
        hero.appendChild(particle);
    }
}

// Initialize floating particles
setTimeout(createFloatingParticles, 1000);

// Add CSS for floating particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .product-specs {
        display: flex;
        gap: 1rem;
        margin-bottom: 1rem;
        flex-wrap: wrap;
    }
    
    .product-specs span {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9rem;
        color: #7f8c8d;
        background: #f8f9fa;
        padding: 0.3rem 0.8rem;
        border-radius: 15px;
    }
    
    .product-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, rgba(0,0,0,0.7), transparent);
        opacity: 0;
        transition: opacity 0.3s ease;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        padding: 1rem;
    }
    
    .product-card:hover .product-overlay {
        opacity: 1;
    }
    
    .product-details {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .product-category,
    .product-year {
        background: rgba(231, 76, 60, 0.9);
        color: white;
        padding: 0.3rem 0.8rem;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    .empty-cart {
        text-align: center;
        color: #7f8c8d;
        font-style: italic;
        padding: 2rem;
    }
    
    .cart-item-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .cart-item-actions button {
        width: 30px;
        height: 30px;
        border: none;
        background: #e9ecef;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .cart-item-actions button:hover:not(:disabled) {
        background: #e74c3c;
        color: white;
    }
    
    .cart-item-actions button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .remove-btn {
        background: #e74c3c !important;
        color: white !important;
    }
    
    .remove-btn:hover {
        background: #c0392b !important;
    }
    
    .notification {
        font-family: 'Cairo', sans-serif;
        font-weight: 600;
    }
`;

document.head.appendChild(style);

// Performance optimization: Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading
setTimeout(setupLazyLoading, 1000);

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const cartModal = document.getElementById('cartModal');
        if (cartModal.classList.contains('active')) {
            cartModal.classList.remove('active');
        }
    }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - could be used for next product
            console.log('Swiped left');
        } else {
            // Swipe right - could be used for previous product
            console.log('Swiped right');
        }
    }
}

// Add loading animation for better UX
function showLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-car fa-spin"></i>
            <p>جاري التحميل...</p>
        </div>
    `;
    
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
    `;
    
    document.body.appendChild(loading);
    
    setTimeout(() => {
        document.body.removeChild(loading);
    }, 2000);
}

// Show loading on page load
window.addEventListener('load', () => {
    setTimeout(showLoading, 500);
});

// Language and Theme Functions
function toggleLanguage() {
    const newLang = currentLanguage === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update all elements with data attributes
    document.querySelectorAll('[data-ar], [data-en]').forEach(element => {
        if (element.hasAttribute(`data-${lang}`)) {
            element.textContent = element.getAttribute(`data-${lang}`);
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-ar-placeholder], [data-en-placeholder]').forEach(element => {
        if (element.hasAttribute(`data-${lang}-placeholder`)) {
            element.placeholder = element.getAttribute(`data-${lang}-placeholder`);
        }
    });
    
    // Update language toggle button
    const langToggle = document.getElementById('langToggle');
    const langSpan = langToggle.querySelector('span');
    langSpan.textContent = lang === 'ar' ? 'EN' : 'AR';
    
    // Update page direction
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // Re-render products and cart
    renderProducts();
    if (document.getElementById('cartModal').classList.contains('active')) {
        renderCart();
    }
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    
    // Update body data attribute
    document.body.setAttribute('data-theme', theme);
    
    // Update theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
        themeIcon.style.color = '#f1c40f';
    } else {
        themeIcon.className = 'fas fa-moon';
        themeIcon.style.color = '#e74c3c';
    }
}

function updateFooterYear(year) {
    const footerText = document.querySelector('.footer-bottom p');
    if (currentLanguage === 'ar') {
        footerText.innerHTML = `&copy; ${year} سيارات فاخرة. جميع الحقوق محفوظة | تم التطوير بواسطة رضا دندن`;
    } else {
        footerText.innerHTML = `&copy; ${year} Luxury Cars. All rights reserved | Developed by Rida Dandan`;
    }
}

// Update createProductCard function to handle multilingual content
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name[currentLanguage]}" loading="lazy">
            <div class="product-overlay">
                <div class="product-details">
                    <span class="product-category">${product.category[currentLanguage]}</span>
                    <span class="product-year">${product.year}</span>
                </div>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name[currentLanguage]}</h3>
            <div class="product-specs">
                <span><i class="fas fa-cog"></i> ${product.engine[currentLanguage]}</span>
                <span><i class="fas fa-exchange-alt"></i> ${product.transmission[currentLanguage]}</span>
                <span><i class="fas fa-gas-pump"></i> ${product.fuel[currentLanguage]}</span>
            </div>
            <p class="product-description">${product.description[currentLanguage]}</p>
            <div class="product-price">${formatPrice(product.price)} <span data-ar="دينار" data-en="JOD">دينار</span></div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> <span data-ar="أضف إلى السلة" data-en="Add to Cart">أضف إلى السلة</span>
            </button>
        </div>
    `;
    
    // Update button text based on current language
    const addToCartBtn = card.querySelector('.add-to-cart span');
    addToCartBtn.textContent = addToCartBtn.getAttribute(`data-${currentLanguage}`);
    
    // Update price currency
    const priceCurrency = card.querySelector('.product-price span');
    priceCurrency.textContent = priceCurrency.getAttribute(`data-${currentLanguage}`);
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
    
    return card;
}
