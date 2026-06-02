/* =========================================
   NAVBAR SCROLL EFFECT (ADD HERE)
   ========================================= */
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

/* =========================================
   1. NAVIGATION & SMOOTH SCROLL
   ========================================= */
document.querySelectorAll('.nav-links a, .cat-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offset = 80; 
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});



/* =========================================
   REVEAL ON SCROLL (Repeated Animation)
   ========================================= */
const revealOptions = { 
    threshold: 0.3, // Triggers when 30% of the section is visible
    rootMargin: "0px" 
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        const banner = entry.target.querySelector('#animated-banner');
if (banner) {
    banner.classList.add('show');
}
        const shower = document.getElementById('shower-layer');

        if (entry.isIntersecting) {
            // Add class to trigger CSS transitions
            banner.classList.add('show');
            // Generate sparks when appearing
            createSparks(shower);
        } else {
            // REMOVE class when scrolling away so it repeats
            banner.classList.remove('show');
            if(shower) shower.innerHTML = ''; // Clear sparks
        }
    });
}, revealOptions);

// Observe the offers section specifically
const offersSection = document.querySelector('#offers');
if (offersSection) {
    revealObserver.observe(offersSection);
}

/* =========================================
   DYNAMIC SPARK GENERATOR
   ========================================= */
function createSparks(container) {
    if (!container) return;
    container.innerHTML = ''; // Reset
    const colors = ['#ff4757', '#ff9f43', '#2ed573', '#1e90ff', '#ffffff'];
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Randomize positions and colors
        const x = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 2 + Math.random() * 3;
        const size = Math.random() * 4 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];

        star.style.left = `${x}%`;
        star.style.backgroundColor = color;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;
        star.style.animationDuration = `${duration}s`;
        star.style.boxShadow = `0 0 10px ${color}`;

        container.appendChild(star);
    }
}

document.querySelectorAll('.food-card, .review-card, .reveal-box').forEach(el => {
    revealObserver.observe(el);
});

/* =========================================
   3. WORD ANIMATION (OFFERS SECTION)
   ========================================= */
const offerTextContainer = document.getElementById('offer-text-container');
if (offerTextContainer) {
    const offerSentence = "Unbeatable Weekday and Weekend Special Offers Just For You";
    const colors = ['#ff4757', '#2ed573', '#1e90ff', '#ffa502', '#eccc68', '#ff6b81'];
    
    offerTextContainer.innerHTML = offerSentence.split(" ").map((word, i) => {
        const color = colors[i % colors.length];
        return `<span class="offer-word" style="animation-delay:${i * 0.1}s; color:${color}">${word}</span>`;
    }).join(" ");
}

/* =========================================
   4. SHOPPING CART SYSTEM (UPDATED)
   ========================================= */
let cart = [];

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.classList.toggle('active');
    }
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI(); // This is the crucial call that updates the number
    
    // 1. Pop effect on the orange circular icon
    const icon = document.querySelector('.cart-icon');
    const countSpan = document.getElementById('cart-count'); // Target the number specifically
    
    if (icon) {
        icon.style.transform = 'scale(1.2)';
        setTimeout(() => icon.style.transform = 'scale(1)', 200);
    }
    
    // Extra "Pop" for the number itself
    if (countSpan) {
        countSpan.style.transform = 'scale(1.4)';
        countSpan.style.transition = '0.2s';
        setTimeout(() => countSpan.style.transform = 'scale(1)', 200);
    }

    // 2. Visual feedback on the "Add to Cart" button itself
    if (event && event.target) {
        const btn = event.target;
        const originalText = btn.innerText;
        btn.innerText = "Added!";
        setTimeout(() => { btn.innerText = originalText; }, 1000);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const countSpan = document.getElementById('cart-count'); // This finds your "0"
    const totalSpan = document.getElementById('total-price');
    
    // UPDATES THE NUMBER HERE
    if (countSpan) {
        countSpan.innerText = cart.length; 
    }
    
    if (container) {
        container.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div>
                    <p style="margin:0; font-weight:600;">${item.name}</p>
                    <small>₹${item.price}</small>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">&times;</button>
            `;
            container.appendChild(itemEl);
        });

        if (totalSpan) {
            totalSpan.innerText = `₹${total}`;
        }

        // ENABLE / DISABLE ORDER BUTTON
const orderBtn = document.getElementById("order-btn");
if (orderBtn) {
    orderBtn.disabled = cart.length === 0;
}
    }
}

/* =========================================
   4.1 PLACE ORDER FUNCTION (NEW)
   ========================================= */
function placeOrder() {
    if (cart.length === 0) return;

    // Clear cart
    cart = [];
    updateCartUI();

    // Show popup
    const popup = document.getElementById("order-popup");
    if (popup) {
        popup.classList.add("active");
    }

    // Auto close after 3 seconds
    setTimeout(() => {
        if (popup) popup.classList.remove("active");
    }, 3000);
}

// Button click animation
const btn = document.getElementById("order-btn");
if (btn) {
    btn.innerText = "Order now...";
    btn.style.transform = "scale(0.95)";
}

/* =========================================
   5. CONTACT FORM & SUCCESS POPUP
   ========================================= */
const updatedForm = document.getElementById('dining-form');

if (updatedForm) {
    updatedForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.submit-btn');
        btn.innerText = "SENDING...";
        btn.disabled = true;

        setTimeout(() => {
            showSuccessWithShower(); 
            btn.innerText = "SUBMIT NOW";
            btn.disabled = false;
            updatedForm.reset();
        }, 1500);
    });
}

function showSuccessWithShower() {
    const popup = document.getElementById('success-popup');
    const showerContainer = document.getElementById('popup-shower-container');
    
    if(popup) popup.classList.add('active');
    
    if(showerContainer) {
        showerContainer.innerHTML = '';
        const colors = ['#ff4757', '#2ed573', '#1e90ff', '#ffa502'];
        for (let i = 0; i < 40; i++) {
            const streak = document.createElement('div');
            streak.className = 'streak';
            streak.style.left = Math.random() * 100 + '%';
            streak.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            streak.style.animationDelay = Math.random() * 1 + 's';
            streak.style.animationDuration = (Math.random() * 1 + 1) + 's';
            showerContainer.appendChild(streak);
        }
    }
}

function closePopup() {
    const popup = document.getElementById('success-popup');
    if(popup) popup.classList.remove('active');
}

/* =========================================
   6. VIDEO LOGIC (Autoplay Fix)
   ========================================= */
const videoOverlay = document.getElementById('video-overlay');
const promoVideo = document.getElementById('promo-video');

function openVideo() {
    if (!videoOverlay || !promoVideo) return;
    videoOverlay.style.display = 'flex';
    promoVideo.currentTime = 0;
    promoVideo.play().catch(() => {
        promoVideo.muted = true;
        promoVideo.play();
    });
}

// THIS IS THE UPDATED REPLACED CODE
function closeVideo() {
    const overlay = document.getElementById('video-overlay');
    const video = document.getElementById('promo-video');
    if(overlay) overlay.style.display = 'none';
    if(video) {
        video.pause();
        video.currentTime = 0; // Resets the video so it starts fresh next time
    }
}

/* =========================================
   7. GLOBAL EVENT LISTENERS & OBSERVERS
   ========================================= */
window.addEventListener('click', (e) => {
    const videoOverlay = document.getElementById('video-overlay');
    const successPopup = document.getElementById('success-popup');
    const cartModal = document.getElementById('cart-modal');
   const cartIcon = document.querySelector('.cart-icon');

    // 1. Close Video if clicking background
    if (e.target === videoOverlay) closeVideo();
    
    // 2. Close Success Popup if clicking background
    if (e.target === successPopup) closePopup();
    
    // 3. FIX: Close Cart only if clicking OUTSIDE of it
    // We check if the click is NOT the modal, NOT the icon, and NOT inside the modal
    if (cartModal && cartModal.classList.contains('active')) {
        if (!cartModal.contains(e.target) && !cartIcon.contains(e.target)) {
            toggleCart();
        }
    }
});

/* =========================================
   8. UPDATED MENU FILTER LOGIC
   ========================================= */
function filterMenu(categoryId) {
    // 1. Hide all categories and remove active class from buttons
    const categories = document.querySelectorAll('.menu-category-content');
    const buttons = document.querySelectorAll('.tab-btn');
    
    categories.forEach(cat => cat.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));

    // 2. Show the selected category
    const selectedCategory = document.getElementById(categoryId);
    if (selectedCategory) {
        selectedCategory.classList.add('active');

        // 3. FIX: Force the food cards inside this category to be visible
        const cards = selectedCategory.querySelectorAll('.food-card');
        cards.forEach((card, index) => {
            // We use a tiny timeout to create a staggered entrance effect
            setTimeout(() => {
                card.classList.add('reveal');
                card.style.opacity = "1";
                card.style.transform = "translateY(0) scale(1)";
            }, index * 100); 
        });
    }

    // 4. Set the clicked button to active
    const clickedBtn = document.querySelector(`button[onclick="filterMenu('${categoryId}')"]`);
    if (clickedBtn) clickedBtn.classList.add('active');
}

//menu bg
document.querySelectorAll('.food-video').forEach(video => {
    video.addEventListener('click', function() {
        const lightbox = document.getElementById('video-lightbox');
        const lightboxVid = document.getElementById('lightbox-video');
        const bgVid = lightbox.querySelector('.lightbox-bg-video'); // Select bokeh bg
        const source = this.querySelector('source').src;

        lightboxVid.src = source;
        lightbox.style.display = 'flex';
        
        // Play both the food video and the background
        lightboxVid.play();
        if(bgVid) bgVid.play(); 
    });
});

function closeLightbox() {
    const lightbox = document.getElementById('video-lightbox');
    const lightboxVid = document.getElementById('lightbox-video');
    const bgVid = lightbox.querySelector('.lightbox-bg-video');

    lightbox.style.display = 'none';
    lightboxVid.pause();
    if(bgVid) bgVid.pause(); // Pause bg to save resources
    lightboxVid.src = ""; 
}
