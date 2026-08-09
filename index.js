let cartCount = 2;

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
}

function addToCart(btn) {
    cartCount++;
    document.getElementById('cartCount').textContent = cartCount;
    const name = btn.closest('.product-card').querySelector('.product-name').textContent;
    showToast('✓ ' + name + ' added to cart!');
}

function toggleWish(btn) {
    btn.textContent = btn.textContent === '🤍' ? '❤️' : '🤍';
    showToast(btn.textContent === '❤️' ? '♥ Added to wishlist!' : 'Removed from wishlist');
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function subscribe() {
    const input = document.querySelector('.newsletter-form input');
    if (input.value && input.value.includes('@')) {
        showToast('🎉 Subscribed successfully!');
        input.value = '';
    } else {
        showToast('Please enter a valid email.');
    }
}

// Hero slider dots
let currentDot = 0;
const dots = document.querySelectorAll('.hero-dots span');
setInterval(() => {
    dots[currentDot].classList.remove('active');
    currentDot = (currentDot + 1) % dots.length;
    dots[currentDot].classList.add('active');
}, 3000);