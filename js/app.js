document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let cart = [];
    const WHATSAPP_NUMBER = "+201119894122";
    
    // --- DOM Elements ---
    const productsGrid = document.getElementById('productsGrid');
    const categoriesFilter = document.getElementById('categoriesFilter');
    const catBtns = document.querySelectorAll('.cat-btn');
    
    const cartOverlay = document.getElementById('cartOverlay');
    const cartSidebar = document.getElementById('cartSidebar');
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartBadge = document.getElementById('cartBadge');
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    const customerNameInput = document.getElementById('customerName');
    const customerAddressInput = document.getElementById('customerAddress');

    // --- Format Currency ---
    const formatPrice = (price) => {
        return price.toLocaleString('ar-EG') + ' ج.م';
    };

    // --- Render Products ---
    const renderProducts = (category = 'all') => {
        productsGrid.innerHTML = '';
        
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(p => p.category === category);
            
        filteredProducts.forEach(product => {
            let catName = 'مستلزمات';
            if(product.category === 'seeds') catName = 'بذور';
            else if(product.category === 'tools') catName = 'أدوات';
            else if(product.category === 'irrigation') catName = 'ري';
            else if(product.category === 'fertilizers') catName = 'أسمدة';

            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <span class="category-tag">${catName}</span>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-price-row">
                        <span class="price">${formatPrice(product.price)}</span>
                        <button class="add-to-cart-btn" data-id="${product.id}" title="أضف للسلة">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });

        // Add event listeners to new buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // To support clicking on icon instead of button
                const btnEl = e.target.closest('.add-to-cart-btn');
                const id = parseInt(btnEl.dataset.id);
                addToCart(id);
                
                // Show floating animation
                openCart();
            });
        });
    };

    // --- Filtering Logic ---
    categoriesFilter.addEventListener('click', (e) => {
        if(e.target.classList.contains('cat-btn')) {
            catBtns.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            renderProducts(e.target.dataset.filter);
        }
    });

    // --- Cart Actions ---
    const openCart = () => {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('open');
    };

    const closeCart = () => {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('open');
    };

    openCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    const updateCartDOM = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">السلة فارغة حالياً</div>';
        } else {
            cart.forEach(item => {
                total += item.price * item.qty;
                count += item.qty;
                
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-price">${formatPrice(item.price)}</div>
                        <div class="cart-item-actions">
                            <div class="qty-controls">
                                <button class="qty-btn minus" data-id="${item.id}">-</button>
                                <span>${item.qty}</span>
                                <button class="qty-btn plus" data-id="${item.id}">+</button>
                            </div>
                            <button class="remove-item" data-id="${item.id}">حذف</button>
                        </div>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        cartTotalPrice.textContent = formatPrice(total);
        cartBadge.textContent = count;
        
        // Attach events to cart items
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => changeQty(parseInt(e.target.dataset.id), 1));
        });
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => changeQty(parseInt(e.target.dataset.id), -1));
        });
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(parseInt(e.target.dataset.id)));
        });
    };

    const addToCart = (id) => {
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        updateCartDOM();
    };

    const changeQty = (id, amount) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.qty += amount;
            if (item.qty <= 0) {
                removeFromCart(id);
            } else {
                updateCartDOM();
            }
        }
    };

    const removeFromCart = (id) => {
        cart = cart.filter(item => item.id !== id);
        updateCartDOM();
    };

    // --- WhatsApp Checkout ---
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('عذراً، السلة فارغة. يرجى إضافة منتجات أولاً.');
            return;
        }

        const name = customerNameInput.value.trim();
        const address = customerAddressInput.value.trim();

        if (!name || !address) {
            alert('يرجى إدخال الاسم والعنوان لإتمام الطلب.');
            return;
        }

        let orderMessage = `*طلب جديد من متجر GreenHub* 🌱\n\n`;
        orderMessage += `*الاسم:* ${name}\n`;
        orderMessage += `*العنوان:* ${address}\n\n`;
        
        orderMessage += `*المنتجات:*\n`;
        let total = 0;
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            orderMessage += `${index + 1}. ${item.name} (الكمية: ${item.qty}) - ${itemTotal} ج.م\n`;
        });
        
        orderMessage += `\n*الإجمالي المطلوب:* ${total} ج.م\n`;
        orderMessage += `\nشكراً لك!`;

        const encodedMessage = encodeURIComponent(orderMessage);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        
        // Reset after checkout
        cart = [];
        updateCartDOM();
        closeCart();
        customerNameInput.value = '';
        customerAddressInput.value = '';
    });

    // --- Initial Render ---
    renderProducts();
});
