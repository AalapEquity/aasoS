// Comprehensive Menu Data with Categorization
const menuData = {
    'main': {
        label_en: 'Main Course',
        label_ar: 'الأطباق الرئيسية',
        icon: '🍗',
        items: [
            {
                id: 'mandi_chicken',
                name_en: 'Chicken Mandi with Mandi Rice',
                name_ar: 'مندي الدجاج مع أرز المندي',
                description_en: 'Traditional Yemenite style grilled chicken served with aromatic mandi rice',
                description_ar: 'دجاج مشوي بالطريقة اليمنية التقليدية مع أرز المندي العطري',
                price: 95,
                image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'madhbi_chicken',
                name_en: 'Chicken Madhbi',
                name_ar: 'دجاج مدهن',
                description_en: 'Succulent grilled chicken with special spice blend and herbs',
                description_ar: 'دجاج مشوي لذيذ مع مزيج بهارات خاص وأعشاب طازة',
                price: 85,
                image: 'https://images.unsplash.com/photo-1598257129814-4f00fa5a9e4f?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'grilled_chicken',
                name_en: 'Grilled Chicken Supreme',
                name_ar: 'دجاج مشوي فاخر',
                description_en: 'Premium quality chicken grilled to perfection with aromatic spices',
                description_ar: 'دجاج ممتاز مشوي بعناية فائقة مع بهارات عطرية',
                price: 75,
                image: 'https://images.unsplash.com/photo-1532636876-e2a03e0ee4ce?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'bukhari_rice',
                name_en: 'Chicken with Bukhari Rice',
                name_ar: 'دجاج مع أرز البخاري',
                description_en: 'Tender chicken served with traditional Bukhari rice blend',
                description_ar: 'دجاج طري مع أرز البخاري التقليدي',
                price: 88,
                image: 'https://images.unsplash.com/photo-1615521471454-8feb1cbfd72d?w=400&h=300&fit=crop&crop=center'
            }
        ]
    },
    'sides': {
        label_en: 'Sides & Appetizers',
        label_ar: 'المقبلات والأطباق الجانبية',
        icon: '🥘',
        items: [
            {
                id: 'garlic_sauce',
                name_en: 'Premium Garlic Sauce',
                name_ar: 'صلصة الثوم الفاخرة',
                description_en: 'Rich and creamy garlic sauce made with fresh garlic and premium ingredients',
                description_ar: 'صلصة ثوم غنية وكريمية من ثوم طازة ومكونات أساسية',
                price: 15,
                image: 'https://images.unsplash.com/photo-1588137378633-dea1463bc9cd?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'veg_stew',
                name_en: 'Mixed Vegetable Stew',
                name_ar: 'يخنة الخضار المشكلة',
                description_en: 'Fresh seasonal vegetables in a rich, aromatic tomato-based sauce',
                description_ar: 'خضروات موسمية طازة في صلصة طماطم غنية وعطرية',
                price: 35,
                image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'molokhia',
                name_en: 'Molokhia (Egyptian Greens)',
                name_ar: 'الملوخية',
                description_en: 'Traditional Egyptian dish with tender greens and savory broth',
                description_ar: 'الطبق المصري التقليدي مع الخضروات الطرية والمرق المالح',
                price: 40,
                image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b3?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'spaghetti_side',
                name_en: 'Italian Spaghetti',
                name_ar: 'الإسباغيتي الإيطالية',
                description_en: 'Al dente spaghetti with aromatic herbs and light sauce',
                description_ar: 'إسباغيتي بنوعية عالية مع أعشاب عطرية وصلصة خفيفة',
                price: 32,
                image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop&crop=center'
            }
        ]
    },
    'salads': {
        label_en: 'Salads',
        label_ar: 'السلطات',
        icon: '🥗',
        items: [
            {
                id: 'mixed_salad',
                name_en: 'Mixed Chopped Salad',
                name_ar: 'سلطة مختلطة مفرومة',
                description_en: 'Fresh mixed vegetables, finely chopped with light vinaigrette dressing',
                description_ar: 'خضروات طازة مختلطة مفرومة بدقة مع صلصة الخل الخفيفة',
                price: 28,
                image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop&crop=center'
            },
            {
                id: 'spicy_salsa',
                name_en: 'Hot Spicy Salsa',
                name_ar: 'صلصة الفلفل الحارة',
                description_en: 'Fiery blend of fresh tomatoes, peppers, and cilantro with lime juice',
                description_ar: 'مزيج حار من الطماطم الطازة والفلفل والكزبرة مع عصير الليمون',
                price: 20,
                image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop&crop=center'
            }
        ]
    },
    'kids': {
        label_en: 'Kids Menu',
        label_ar: 'قائمة الأطفال',
        icon: '👶',
        items: [
            {
                id: 'kids_spaghetti',
                name_en: 'Kids Spaghetti Bowl',
                name_ar: 'وعاء الإسباغيتي للأطفال',
                description_en: 'Mild spaghetti specially prepared for kids with light sauce',
                description_ar: 'إسباغيتي لطيفة معدة خصيصاً للأطفال مع صلصة خفيفة',
                price: 25,
                image: 'https://images.unsplash.com/photo-1612874742237-415b86d81a85?w=400&h=300&fit=crop&crop=center'
            }
        ]
    }
};

// Firebase real-time menu sync
let firebaseMenuData = {};

function setupFirebaseMenuSync() {
    if (typeof database !== 'undefined') {
        database.ref('products').on('value', snapshot => {
            const products = snapshot.val() || {};
            firebaseMenuData = convertProductsToMenuFormat(products);
            
            // Update menu if it's already loaded
            if (currentCategory) {
                renderMenuItems(currentCategory);
            }
        });
        
        database.ref('categories').on('value', snapshot => {
            const categories = snapshot.val() || {};
            renderCategoryBar();
        });
    }
}

function convertProductsToMenuFormat(products) {
    const formatted = {};
    
    Object.values(products).forEach(product => {
        const categoryId = product.categoryId;
        
        if (!formatted[categoryId]) {
            formatted[categoryId] = {
                items: []
            };
        }
        
        formatted[categoryId].items.push({
            id: product.id,
            name_en: product.name,
            name_ar: product.name,
            description_en: product.description,
            description_ar: product.description,
            price: product.price,
            discountPrice: product.discountPrice,
            isSpecial: product.isSpecial,
            image: product.image
        });
    });
    
    return formatted;
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentLang = 'en';
let currentCategory = 'main';

const translations = {
    en: {
        home: 'Home',
        menu: 'Menu',
        about: 'About',
        cart: 'Cart',
        all: 'All',
        appetizers: 'Appetizers',
        main: 'Main Course',
        desserts: 'Desserts',
        drinks: 'Drinks',
        welcome: 'Welcome to FURUKH SAHA',
        subtitle: 'Experience the finest Saudi Arabian cuisine delivered to your doorstep',
        explore: 'Explore Menu',
        exclusiveMenu: 'Our Exclusive Menu',
        chickenMandi: 'Chicken Mandi',
        chickenMandiDesc: 'Traditional Yemeni-style slow-cooked chicken with rice',
        sawaa: 'Sawa\'a',
        sawaaDesc: 'Authentic Saudi meat stew with spices',
        kabsa: 'Kabsa',
        kabsaDesc: 'National dish of Saudi Arabia with spiced rice and meat',
        grilledChicken: 'Grilled Chicken',
        grilledChickenDesc: 'Perfectly grilled chicken with herbs and spices',
        hummus: 'Hummus',
        hummusDesc: 'Creamy chickpea dip with olive oil and spices',
        baklava: 'Baklava',
        baklavaDesc: 'Layered pastry with nuts and honey syrup',
        mintTea: 'Mint Tea',
        mintTeaDesc: 'Traditional Saudi mint tea',
        addToCart: 'Add to Cart',
        aboutTitle: 'About FURUKH SAHA',
        aboutText: 'Indulge in the epitome of luxury dining with FURUKH SAHA, where traditional Saudi Arabian flavors meet modern elegance. Our expert chefs craft each dish with the finest ingredients, delivering an unforgettable culinary journey to your doorstep.',
        yourCart: 'Your Cart',
        total: 'Total',
        proceed: 'Proceed to Checkout',
        completeOrder: 'Complete Your Order',
        fullName: 'Full Name',
        phone: 'Phone Number',
        address: 'Delivery Address',
        sendOrder: 'Send Order via WhatsApp',
        copyright: '&copy; 2024 FURUKH SAHA. All rights reserved.'
    },
    ar: {
        home: 'الرئيسية',
        menu: 'القائمة',
        about: 'حولنا',
        cart: 'السلة',
        all: 'الكل',
        appetizers: 'المقبلات',
        main: 'الطبق الرئيسي',
        desserts: 'الحلويات',
        drinks: 'المشروبات',
        welcome: 'مرحباً بكم في فروخ ساها',
        subtitle: 'استمتع بأفضل المأكولات السعودية التي يتم توصيلها إلى باب منزلك',
        explore: 'استكشف القائمة',
        exclusiveMenu: 'قائمتنا الحصرية',
        chickenMandi: 'مندي الدجاج',
        chickenMandiDesc: 'دجاج مطبوخ ببطء على الطريقة اليمنية مع الأرز',
        sawaa: 'صواء',
        sawaaDesc: 'يخنة لحم سعودية أصيلة مع التوابل',
        kabsa: 'كبسة',
        kabsaDesc: 'طبق وطني سعودي مع الأرز المتبل واللحم',
        grilledChicken: 'دجاج مشوي',
        grilledChickenDesc: 'دجاج مشوي مثالي مع الأعشاب والتوابل',
        hummus: 'حمص',
        hummusDesc: 'حمص كريمي مع زيت الزيتون والتوابل',
        baklava: 'بقلاوة',
        baklavaDesc: 'معجنات طبقات مع المكسرات وشراب العسل',
        mintTea: 'شاي النعناع',
        mintTeaDesc: 'شاي النعناع السعودي التقليدي',
        addToCart: 'أضف إلى السلة',
        aboutTitle: 'حول فروخ ساها',
        aboutText: 'استمتع بذروة الطعام الفاخر مع فروخ ساها، حيث تلتقي النكهات السعودية التقليدية بالأناقة الحديثة. يصنع طهاتنا الخبراء كل طبق بأجود المكونات، مقدمين رحلة culinaria لا تُنسى إلى باب منزلك.',
        yourCart: 'سلتك',
        total: 'المجموع',
        proceed: 'المتابعة للدفع',
        completeOrder: 'أكمل طلبك',
        fullName: 'الاسم الكامل',
        phone: 'رقم الهاتف',
        address: 'عنوان التوصيل',
        sendOrder: 'إرسال الطلب عبر واتساب',
        copyright: '&copy; 2024 فروخ ساها. جميع الحقوق محفوظة.'
    }
};

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price: parseFloat(price), quantity: 1 });
    }
    updateCartCount();
    showNotification(`${name} added to cart!`);
}

function removeFromCart(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    updateCartCount();
    updateCartModal();
}

function updateCartModal() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <h4>${item.name}</h4>
            <div class="quantity">
                <button class="quantity-btn" onclick="removeFromCart(${index})">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="addToCart('${item.name}', ${item.price})">+</button>
            </div>
            <span>SAR ${itemTotal.toFixed(2)}</span>
        `;
        cartItems.appendChild(itemDiv);
    });
    
    cartTotal.textContent = total.toFixed(2);
}

function filterMenu(category) {
    currentCategory = category;
    
    // Show loading animation
    const loadingOverlay = document.getElementById('loading-overlay');
    loadingOverlay.style.display = 'flex';
    
    // Simulate loading
    setTimeout(() => {
        renderMenuItems(category);
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === category) {
                btn.classList.add('active');
            }
        });
        loadingOverlay.style.display = 'none';
    }, 500);
}

function renderMenuItems(category) {
    const menuGrid = document.getElementById('menu-grid');
    const categoryData = menuData[category];
    
    menuGrid.innerHTML = '';
    
    if (!categoryData || !categoryData.items) {
        menuGrid.innerHTML = '<p>No items in this category</p>';
        return;
    }
    
    categoryData.items.forEach((item, index) => {
        const itemName = currentLang === 'ar' ? item.name_ar : item.name_en;
        const itemDesc = currentLang === 'ar' ? item.description_ar : item.description_en;
        
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="card-image">
                <img src="${item.image}" alt="${itemName}" />
            </div>
            <div class="card-content">
                <h3>${itemName}</h3>
                <p class="card-description">${itemDesc}</p>
                <div class="card-footer">
                    <span class="price">SAR ${item.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCartFromMenu('${item.id}', '${itemName}', ${item.price})">
                        ${currentLang === 'ar' ? 'أضف' : 'Add'}
                    </button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function renderCategoryBar() {
    const categoryBar = document.getElementById('category-bar');
    categoryBar.innerHTML = '';
    
    Object.keys(menuData).forEach((key, index) => {
        const category = menuData[key];
        const label = currentLang === 'ar' ? category.label_ar : category.label_en;
        const icon = category.icon;
        
        const btn = document.createElement('button');
        btn.className = `category-btn ${index === 0 ? 'active' : ''}`;
        btn.dataset.category = key;
        btn.innerHTML = `${icon} ${label}`;
        
        categoryBar.appendChild(btn);
    });
}

function addToCartFromMenu(itemId, itemName, itemPrice) {
    addToCart(itemName, itemPrice);
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    const t = translations[currentLang];
    document.querySelector('.logo h1').textContent = currentLang === 'ar' ? 'فروخ ساها' : 'FURUKH SAHA';
    document.querySelector('.tagline').textContent = currentLang === 'ar' ? 'تجربة طعام فاخرة' : 'Luxury Dining Experience';
    document.querySelector('a[href="#hero"]').textContent = t.home;
    document.querySelector('a[href="#menu"]').textContent = t.menu;
    document.querySelector('a[href="#about"]').textContent = t.about;
    document.querySelector('.cart-btn').innerHTML = `${t.cart} (<span id="cart-count">${cart.reduce((sum, item) => sum + item.quantity, 0)}</span>)`;
    document.querySelector('.lang-btn').textContent = currentLang === 'en' ? 'EN | AR' : 'EN | AR';
    document.querySelector('.hero-content h2').textContent = t.welcome;
    document.querySelector('.hero-content p').textContent = t.subtitle;
    document.querySelector('.cta-btn').textContent = t.explore;
    document.querySelector('.menu h2').textContent = t.exclusiveMenu;
    
    // Re-render category bar and menu with new language
    renderCategoryBar();
    renderMenuItems(currentCategory);
    
    document.querySelector('.about h2').textContent = t.aboutTitle;
    document.querySelector('.about p').textContent = t.aboutText;
    document.querySelector('.modal-content h2').textContent = t.yourCart;
    document.querySelector('.cart-total strong').innerHTML = `${t.total}: SAR <span id="cart-total">${document.getElementById('cart-total').textContent}</span>`;
    document.getElementById('checkout-btn').textContent = t.proceed;
    document.querySelector('#order-modal .modal-content h2').textContent = t.completeOrder;
    document.getElementById('customer-name').placeholder = t.fullName;
    document.getElementById('customer-phone').placeholder = t.phone;
    document.getElementById('customer-address').placeholder = t.address;
    document.querySelector('#order-form .cta-btn').textContent = t.sendOrder;
    document.querySelector('footer p').innerHTML = t.copyright;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
    
    // Set up Firebase real-time menu sync
    setupFirebaseMenuSync();
    
    // Initialize menu rendering
    renderCategoryBar();
    renderMenuItems('main');
    updateCartCount();
    
    // Category filtering
    document.getElementById('category-bar').addEventListener('click', (e) => {
        if (e.target.classList.contains('category-btn')) {
            filterMenu(e.target.dataset.category);
        }
    });
    
    // Cart modal
    const cartModal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const cartClose = cartModal.querySelector('.close');
    
    cartBtn.addEventListener('click', () => {
        updateCartModal();
        cartModal.style.display = 'block';
    });
    
    cartClose.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    // Order modal
    const orderModal = document.getElementById('order-modal');
    const checkoutBtn = document.getElementById('checkout-btn');
    const orderClose = orderModal.querySelector('.close');
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        cartModal.style.display = 'none';
        orderModal.style.display = 'block';
    });
    
    orderClose.addEventListener('click', () => {
        orderModal.style.display = 'none';
    });
    
    // Order form submission
    document.getElementById('order-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('customer-phone').value;
        const address = document.getElementById('customer-address').value;
        
        // Show loading
        const loadingOverlay = document.getElementById('loading-overlay');
        loadingOverlay.style.display = 'flex';
        
        let message = `Order from FURUKH SAHA\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n\nOrder:\n`;
        
        cart.forEach(item => {
            message += `- ${item.name} x${item.quantity} = SAR ${(item.price * item.quantity).toFixed(2)}\n`;
        });
        
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        message += `\nTotal: SAR ${total.toFixed(2)}`;
        
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const whatsappUrl = `https://wa.me/966596716622?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        // Hide loading
        loadingOverlay.style.display = 'none';
        
        // Clear cart after order
        cart = [];
        updateCartCount();
        orderModal.style.display = 'none';
        alert('Order sent! Thank you for choosing FURUKH SAHA.');
    });
    
    // Language toggle
    document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (e.target === orderModal) {
            orderModal.style.display = 'none';
        }
    });
});