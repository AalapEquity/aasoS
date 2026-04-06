// Admin Panel JavaScript
let currentUser = null;
let currentEditingCategory = null;
let currentEditingProduct = null;

// Show/Hide Loading
function showLoading() {
    document.getElementById('loading-overlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading-overlay').style.display = 'none';
}

// Screen Management
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenName + '-screen').classList.add('active');
    
    if (screenName === 'admin') {
        loadCategories();
        loadProducts();
        loadOrders();
        populateCategorySelects();
    }
}

function showModal(modalName) {
    document.getElementById(modalName).classList.add('active');
}

function hideModal(modalName) {
    document.getElementById(modalName).classList.remove('active');
    // Clear form errors
    const errorElement = document.getElementById(modalName.replace('-modal', '') + '-error');
    if (errorElement) errorElement.textContent = '';
}

// Auth Functions
function initializeAuth() {
    firebase.auth().onAuthStateChanged(user => {
        if (user && user.email === 'admin@furukhsaha.com') {
            currentUser = user;
            showScreen('admin');
            document.getElementById('logout-btn').style.display = 'block';
            loadAdminData();
        } else {
            showScreen('login');
            document.getElementById('logout-btn').style.display = 'none';
        }
    });
}

// Login
document.getElementById('login-btn').addEventListener('click', async () => {
    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;
    
    if (!email || !password) {
        document.getElementById('login-error').textContent = 'Please fill in all fields';
        return;
    }
    
    showLoading();
    
    try {
        await firebase.auth().signInWithEmailAndPassword(email, password);
    } catch (error) {
        document.getElementById('login-error').textContent = error.message;
    }
    
    hideLoading();
});

// Logout
document.getElementById('logout-btn').addEventListener('click', async () => {
    showLoading();
    try {
        await firebase.auth().signOut();
        showScreen('login');
    } catch (error) {
        console.error('Logout error:', error);
    }
    hideLoading();
});

// Category Management
async function uploadImage(file) {
    const timestamp = Date.now();
    const filename = `${timestamp}_${file.name}`;
    const ref = storage.ref(`images/${filename}`);
    
    await ref.put(file);
    const url = await ref.getDownloadURL();
    return url;
}

document.getElementById('add-category-btn').addEventListener('click', () => {
    document.getElementById('category-form').reset();
    document.getElementById('category-image-preview').innerHTML = '';
    showModal('category-modal');
});

document.getElementById('category-image').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            document.getElementById('category-image-preview').innerHTML = 
                `<img src="${event.target.result}" alt="Category Image">`;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('category-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('category-name').value;
    const description = document.getElementById('category-description').value;
    const emoji = document.getElementById('category-emoji').value;
    const imageFile = document.getElementById('category-image').files[0];
    
    if (!imageFile) {
        document.getElementById('category-error').textContent = 'Please select an image';
        return;
    }
    
    showLoading();
    
    try {
        const imageUrl = await uploadImage(imageFile);
        
        const categoryId = database.ref('categories').push().key;
        
        await database.ref('categories/' + categoryId).set({
            id: categoryId,
            name: name,
            description: description,
            emoji: emoji,
            image: imageUrl,
            createdAt: new Date().toISOString()
        });
        
        hideLoading();
        hideModal('category-modal');
        loadCategories();
        alert('Category created successfully!');
    } catch (error) {
        document.getElementById('category-error').textContent = error.message;
        hideLoading();
    }
});

async function loadCategories() {
    try {
        const snapshot = await database.ref('categories').once('value');
        const categories = snapshot.val() || {};
        
        const categoriesList = document.getElementById('categories-list');
        categoriesList.innerHTML = '';
        
        Object.values(categories).forEach(category => {
            const categoryCard = document.createElement('div');
            categoryCard.className = 'category-card';
            categoryCard.innerHTML = `
                <img src="${category.image}" alt="${category.name}" class="category-card-image">
                <h3>${category.emoji} ${category.name}</h3>
                <p>${category.description}</p>
                <div class="card-actions">
                    <button class="btn-edit" onclick="editCategory('${category.id}')">Edit</button>
                    <button class="btn-delete" onclick="deleteCategory('${category.id}')">Delete</button>
                </div>
            `;
            categoriesList.appendChild(categoryCard);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

function editCategory(categoryId) {
    database.ref('categories/' + categoryId).once('value', snapshot => {
        const category = snapshot.val();
        
        document.getElementById('edit-category-id').value = categoryId;
        document.getElementById('edit-category-name').value = category.name;
        document.getElementById('edit-category-description').value = category.description;
        document.getElementById('edit-category-emoji').value = category.emoji;
        document.getElementById('edit-category-image-preview').innerHTML = 
            `<img src="${category.image}" alt="${category.name}">`;
        
        currentEditingCategory = category;
        showModal('edit-category-modal');
    });
}

document.getElementById('edit-category-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const categoryId = document.getElementById('edit-category-id').value;
    const name = document.getElementById('edit-category-name').value;
    const description = document.getElementById('edit-category-description').value;
    const emoji = document.getElementById('edit-category-emoji').value;
    const imageFile = document.getElementById('edit-category-image').files[0];
    
    showLoading();
    
    try {
        let imageUrl = currentEditingCategory.image;
        
        if (imageFile) {
            imageUrl = await uploadImage(imageFile);
        }
        
        await database.ref('categories/' + categoryId).update({
            name: name,
            description: description,
            emoji: emoji,
            image: imageUrl
        });
        
        hideLoading();
        hideModal('edit-category-modal');
        loadCategories();
        alert('Category updated successfully!');
    } catch (error) {
        alert('Error updating category: ' + error.message);
        hideLoading();
    }
});

document.getElementById('delete-category-btn').addEventListener('click', async () => {
    if (confirm('Are you sure you want to delete this category?')) {
        const categoryId = document.getElementById('edit-category-id').value;
        showLoading();
        
        try {
            await database.ref('categories/' + categoryId).remove();
            hideLoading();
            hideModal('edit-category-modal');
            loadCategories();
            alert('Category deleted successfully!');
        } catch (error) {
            alert('Error deleting category: ' + error.message);
            hideLoading();
        }
    }
});

// Product Management
document.getElementById('add-product-btn').addEventListener('click', () => {
    document.getElementById('product-form').reset();
    document.getElementById('product-image-preview').innerHTML = '';
    document.getElementById('product-discount-price').style.display = 'none';
    showModal('product-modal');
});

document.getElementById('product-special').addEventListener('change', (e) => {
    document.getElementById('product-discount-price').style.display = 
        e.target.checked ? 'block' : 'none';
});

document.getElementById('edit-product-special').addEventListener('change', (e) => {
    document.getElementById('edit-product-discount-price').style.display = 
        e.target.checked ? 'block' : 'none';
});

document.getElementById('product-image').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            document.getElementById('product-image-preview').innerHTML = 
                `<img src="${event.target.result}" alt="Product Image">`;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('edit-product-image').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            document.getElementById('edit-product-image-preview').innerHTML = 
                `<img src="${event.target.result}" alt="Product Image">`;
        };
        reader.readAsDataURL(file);
    }
});

async function populateCategorySelects() {
    try {
        const snapshot = await database.ref('categories').once('value');
        const categories = snapshot.val() || {};
        
        const selects = ['product-category', 'edit-product-category'];
        
        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            const currentValue = select.value;
            select.innerHTML = '<option value="">Select Category</option>';
            
            Object.values(categories).forEach(category => {
                const option = document.createElement('option');
                option.value = category.id;
                option.textContent = category.name;
                select.appendChild(option);
            });
            
            select.value = currentValue;
        });
    } catch (error) {
        console.error('Error loading categories for select:', error);
    }
}

document.getElementById('product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const categoryId = document.getElementById('product-category').value;
    const name = document.getElementById('product-name').value;
    const description = document.getElementById('product-description').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const isSpecial = document.getElementById('product-special').checked;
    const discountPrice = isSpecial ? parseFloat(document.getElementById('product-discount-price').value) : null;
    const imageFile = document.getElementById('product-image').files[0];
    
    if (!categoryId) {
        document.getElementById('product-error').textContent = 'Please select a category';
        return;
    }
    
    if (!imageFile) {
        document.getElementById('product-error').textContent = 'Please select an image';
        return;
    }
    
    showLoading();
    
    try {
        const imageUrl = await uploadImage(imageFile);
        
        const productId = database.ref('products').push().key;
        
        await database.ref('products/' + productId).set({
            id: productId,
            categoryId: categoryId,
            name: name,
            description: description,
            price: price,
            isSpecial: isSpecial,
            discountPrice: discountPrice,
            image: imageUrl,
            createdAt: new Date().toISOString()
        });
        
        hideLoading();
        hideModal('product-modal');
        loadProducts();
        alert('Product created successfully!');
    } catch (error) {
        document.getElementById('product-error').textContent = error.message;
        hideLoading();
    }
});

async function loadProducts() {
    try {
        const snapshot = await database.ref('products').once('value');
        const products = snapshot.val() || {};
        
        const productsList = document.getElementById('products-list');
        productsList.innerHTML = '';
        
        Object.values(products).forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            let priceHTML = `<div class="product-price">SAR ${product.price}</div>`;
            if (product.isSpecial && product.discountPrice) {
                priceHTML = `
                    <div class="special-badge">SPECIAL OFFER</div>
                    <div class="product-discount-price">SAR ${product.price}</div>
                    <div class="product-price">SAR ${product.discountPrice}</div>
                `;
            }
            
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-card-image">
                <h3>${product.name}</h3>
                <p>${product.description.substring(0, 80)}...</p>
                ${priceHTML}
                <div class="card-actions">
                    <button class="btn-edit" onclick="editProduct('${product.id}')">Edit</button>
                    <button class="btn-delete" onclick="deleteProduct('${product.id}')">Delete</button>
                </div>
            `;
            productsList.appendChild(productCard);
        });
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function editProduct(productId) {
    database.ref('products/' + productId).once('value', snapshot => {
        const product = snapshot.val();
        
        document.getElementById('edit-product-id').value = productId;
        document.getElementById('edit-product-category').value = product.categoryId;
        document.getElementById('edit-product-name').value = product.name;
        document.getElementById('edit-product-description').value = product.description;
        document.getElementById('edit-product-price').value = product.price;
        document.getElementById('edit-product-special').checked = product.isSpecial || false;
        document.getElementById('edit-product-discount-price').value = product.discountPrice || '';
        document.getElementById('edit-product-discount-price').style.display = 
            product.isSpecial ? 'block' : 'none';
        document.getElementById('edit-product-image-preview').innerHTML = 
            `<img src="${product.image}" alt="${product.name}">`;
        
        currentEditingProduct = product;
        showModal('edit-product-modal');
    });
}

document.getElementById('edit-product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const productId = document.getElementById('edit-product-id').value;
    const categoryId = document.getElementById('edit-product-category').value;
    const name = document.getElementById('edit-product-name').value;
    const description = document.getElementById('edit-product-description').value;
    const price = parseFloat(document.getElementById('edit-product-price').value);
    const isSpecial = document.getElementById('edit-product-special').checked;
    const discountPrice = isSpecial ? parseFloat(document.getElementById('edit-product-discount-price').value) : null;
    const imageFile = document.getElementById('edit-product-image').files[0];
    
    showLoading();
    
    try {
        let imageUrl = currentEditingProduct.image;
        
        if (imageFile) {
            imageUrl = await uploadImage(imageFile);
        }
        
        await database.ref('products/' + productId).update({
            categoryId: categoryId,
            name: name,
            description: description,
            price: price,
            isSpecial: isSpecial,
            discountPrice: discountPrice,
            image: imageUrl
        });
        
        hideLoading();
        hideModal('edit-product-modal');
        loadProducts();
        alert('Product updated successfully!');
    } catch (error) {
        alert('Error updating product: ' + error.message);
        hideLoading();
    }
});

document.getElementById('delete-product-btn').addEventListener('click', async () => {
    if (confirm('Are you sure you want to delete this product?')) {
        const productId = document.getElementById('edit-product-id').value;
        showLoading();
        
        try {
            await database.ref('products/' + productId).remove();
            hideLoading();
            hideModal('edit-product-modal');
            loadProducts();
            alert('Product deleted successfully!');
        } catch (error) {
            alert('Error deleting product: ' + error.message);
            hideLoading();
        }
    }
});

// Orders Management
async function loadOrders() {
    try {
        const snapshot = await database.ref('orders').once('value');
        const orders = snapshot.val() || {};
        
        const ordersList = document.getElementById('orders-list');
        ordersList.innerHTML = '';
        
        Object.values(orders).reverse().forEach(order => {
            const orderDate = new Date(order.createdAt).toLocaleDateString();
            const orderTime = new Date(order.createdAt).toLocaleTimeString();
            
            let itemsHTML = '';
            order.items.forEach(item => {
                itemsHTML += `
                    <div class="order-item-line">
                        <span>${item.name} x${item.quantity}</span>
                        <span>SAR ${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `;
            });
            
            const orderCard = document.createElement('div');
            orderCard.className = 'order-item';
            orderCard.innerHTML = `
                <div class="order-header">
                    <div class="order-id">Order #${order.id.substring(0, 8)}</div>
                    <span class="order-status ${order.status || 'pending'}">${order.status || 'Pending'}</span>
                </div>
                <div class="order-details">
                    <p><strong>Customer:</strong> ${order.customerName}</p>
                    <p><strong>Phone:</strong> ${order.customerPhone}</p>
                    <p><strong>Address:</strong> ${order.customerAddress}</p>
                    <p><strong>Date:</strong> ${orderDate} ${orderTime}</p>
                </div>
                <div class="order-items">
                    ${itemsHTML}
                    <div class="order-item-line" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--accent-gold);">
                        <strong>Total</strong>
                        <strong>SAR ${order.total.toFixed(2)}</strong>
                    </div>
                </div>
            `;
            ordersList.appendChild(orderCard);
        });
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

// Tab Navigation
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabName + '-tab').classList.add('active');
        
        if (tabName === 'orders') {
            loadOrders();
        }
    });
});

// Modal Close Events
document.querySelectorAll('.close-modal').forEach(closeBtn => {
    closeBtn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        const modalId = modal.id;
        hideModal(modalId);
    });
});

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Register PWA service worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registered for admin panel'))
            .catch(err => console.log('Service Worker registration failed:', err));
    }
    
    initializeAuth();
});

// Load admin data
function loadAdminData() {
    loadCategories();
    loadProducts();
    populateCategorySelects();
    loadOrders();
}