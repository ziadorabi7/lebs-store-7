/* ============================
   بيانات المنتجات (مصدر موحد)
   ============================ */

const products = [
    {
        name: "Oversized Black T-Shirt",
        price: 300,
        image: "https://scontent.fcai20-6.fna.fbcdn.net/v/t39.30808-6/735859241_122180293562936348_3429489547667034039_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x1024&ctp=s1536x1024&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_ohc=_NwsG-QYnHUQ7kNvwHkHSCF&_nc_oc=AdpJKBENnJ-pgSaXUOhBfCxkucTcayYJ2__tWXFX9etgzvtifOh2BBrDZsyN90Ci4Ag&_nc_zt=23&_nc_ht=scontent.fcai20-6.fna&_nc_gid=A3Aim_lWDo8732N1dCi8pA&_nc_ss=7b2a8&oh=00_AQDkde35K74pXws8zTU1RXdgTGePDqMckY4g-AP8Mq9cJw&oe=6A4E8670"
    },
    {
        name: "Oversized white T-shirt with a graphic on the back.",
        price: 350,
        image: "https://scontent.fcai20-6.fna.fbcdn.net/v/t39.30808-6/735028155_122180115422936348_8070274253192153342_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x1024&ctp=s1536x1024&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_ohc=XNo5gmBvCLcQ7kNvwG0lHK-&_nc_oc=Adpz1-t4R71QGXXSByyU6IT5MpRzb9H0iVx7n6Isid3P2kIY1bXcLkqorr0eeu2kfgU&_nc_zt=23&_nc_ht=scontent.fcai20-6.fna&_nc_gid=pUbrnfkn_a0HQcnkAfxMaA&_nc_ss=7b2a8&oh=00_AQDPAxgafAFN5z78Fi5w-Jhg9THn3j9g5LJQeyCRBTSMZg&oe=6A4E89C6"
    },
    {
        name: "Jeans",
        price: 400,
        image: "https://scontent.fcai20-3.fna.fbcdn.net/v/t39.30808-6/737297571_122180812898936348_6513635431542596580_n.jpg?stp=dst-jpg_tt6&cstp=mx1024x1536&ctp=s1024x1536&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=vw96qBTVQzEQ7kNvwFPsU0t&_nc_oc=Adpf19qcLNdYmULk2p1i2rAP8dg4FC5wQP7OarXxBzg3cUj6K47X1787z0Y70wRSPkM&_nc_zt=23&_nc_ht=scontent.fcai20-3.fna&_nc_gid=FeA7-zGpDiJj0wKEthzuUg&_nc_ss=7b2a8&oh=00_AQC2FgbAwggCICwlvoqb6crwXzxPfnPhGeo9cnnh1idRUA&oe=6A4EDC38"
    },
    {
        name: "Nike Shox TL",
        price: 600,
        image: "https://scontent.fcai20-6.fna.fbcdn.net/v/t39.30808-6/740563043_122180840702936348_7325076755608390120_n.jpg?stp=dst-jpg_tt6&cstp=mx1122x1402&ctp=s1122x1402&_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=QuEgVSwDTe0Q7kNvwGBfi4I&_nc_oc=AdoBf4bYTMWvH5ADHoY97s9LkCTx-LL9Zxh0TT-SzBQj6GVh2xu1zU0Ro3hi5SCr7Fw&_nc_zt=23&_nc_ht=scontent.fcai20-6.fna&_nc_gid=xeY4s53tHh80errIz3GbWg&_nc_ss=7b2a8&oh=00_AQCnmcCi4VXjI9M7ZUjLgElV-kU7C4-w18KaMP14buajtg&oe=6A4EFA0B"
    }
];


/* ============================
   السلة (Cart)
   ============================ */

let cart = JSON.parse(sessionStorage.getItem('cart_items')) || [];

updateCartCount();

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ name: name, price: price, qty: 1 });
    }

    sessionStorage.setItem('cart_items', JSON.stringify(cart));
    updateCartCount();

    alert(`Added "${name}" to your bag!`);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (!cartCountElement) return;
    const totalQty = cart.reduce((total, item) => total + item.qty, 0);
    cartCountElement.textContent = totalQty;
}


/* ============================
   المفضلة (Favorites)
   ============================ */

let favorites = JSON.parse(localStorage.getItem('favorite_items')) || [];

updateFavCount();

function toggleFavorite(name, btnElement) {
    const index = favorites.indexOf(name);

    if (index === -1) {
        favorites.push(name);
        btnElement.textContent = '❤️';
        btnElement.classList.add('active-fav');
    } else {
        favorites.splice(index, 1);
        btnElement.textContent = '🤍';
        btnElement.classList.remove('active-fav');
    }

    localStorage.setItem('favorite_items', JSON.stringify(favorites));
    updateFavCount();

    renderFavoritesPage();
}

function updateFavCount() {
    const favCountElement = document.getElementById('fav-count');
    if (!favCountElement) return;
    favCountElement.textContent = favorites.length;
}

function initFavoriteIcons() {
    document.querySelectorAll('.fav-btn').forEach(btn => {
        const productName = btn.dataset.product;
        if (favorites.includes(productName)) {
            btn.textContent = '❤️';
            btn.classList.add('active-fav');
        }
    });
}

initFavoriteIcons();


/* ============================
   عرض صفحة المفضلة (favorites.html)
   ============================ */

function renderFavoritesPage() {
    const grid = document.getElementById('favorites-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (favorites.length === 0) {
        grid.innerHTML = '<p class="empty-favorites">You haven\'t added any favorites yet.</p>';
        return;
    }

    favorites.forEach(favName => {
        const product = products.find(p => p.name === favName);
        if (!product) return;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="img-container">
                <button class="fav-btn active-fav" data-product="${product.name}" onclick="toggleFavorite('${product.name}', this)">❤️</button>
                <img src="${product.image}" alt="${product.name}">
                <button class="quick-add-btn" onclick="addToCart('${product.name}', ${product.price})">Add to Bag +</button>
            </div>
            <div class="product-info">
                <div>
                    <h3 class="product-name">${product.name}</h3>
                </div>
                <span class="product-price">EGP ${product.price}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

renderFavoritesPage();


/* ============================
   تسجيل الدخول (Login)
   ============================ */

function openLoginModal() {
    document.getElementById('login-modal').style.display = 'flex';
}

function closeLoginModal() {
    document.getElementById('login-modal').style.display = 'none';
}

function submitLogin() {
    const name = document.getElementById('login-name').value.trim();
    const email = document.getElementById('login-email').value.trim();

    if (name === '' || email === '') {
        alert('من فضلك اكتب الاسم والإيميل');
        return;
    }

    localStorage.setItem('user_name', name);
    localStorage.setItem('user_email', email);

    updateLoginButton();
    closeLoginModal();
}

function updateLoginButton() {
    const loginBtn = document.getElementById('login-btn-text');
    if (!loginBtn) return;
    const savedName = localStorage.getItem('user_name');

    if (savedName) {
        loginBtn.textContent = savedName;
    } else {
        loginBtn.textContent = 'Login';
    }
}

updateLoginButton();


/* ============================
   لايك الريفيوز (Reviews Like)
   ============================ */

// كل ريفيو له رقم أساسي مختلف (data-base) مكتوب في الـ HTML
// الضغط بيزود واحد فوق الرقم الأساسي بس، مش بيبدأ من صفر
function likeReview(btnElement) {
    const countElement = btnElement.nextElementSibling;
    const baseCount = parseInt(countElement.dataset.base, 10);
    const alreadyLiked = btnElement.classList.contains('liked');

    if (alreadyLiked) {
        btnElement.classList.remove('liked');
        countElement.textContent = baseCount;
    } else {
        btnElement.classList.add('liked');
        countElement.textContent = baseCount + 1;
    }
}