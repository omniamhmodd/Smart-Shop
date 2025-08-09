document.addEventListener('DOMContentLoaded', function() {
    const elements = {
        title: document.getElementById('product-title'),
        currentPrice: document.getElementById('current-price'),
        oldPrice: document.getElementById('old-price'),
        mainImage: document.getElementById('main-image'),
        addToCartBtn: document.querySelector('.add-to-cart'),
        countDisplay: document.getElementById('count')
    };

    const productData = JSON.parse(localStorage.getItem('currentProduct')) || {
        id: 1,
        title: 'منتج افتراضي',
        currentPrice: '0',
        oldPrice: '0',
        mainImage: 'images/default-product.jpg'
    };

    if (elements.title) elements.title.textContent = productData.title;
    if (elements.currentPrice) elements.currentPrice.textContent = productData.currentPrice + ' ج.م';
    if (elements.oldPrice) elements.oldPrice.textContent = productData.oldPrice + ' ج.م';
    if (elements.mainImage) elements.mainImage.src = productData.mainImage;

    let count = 1;
    document.getElementById('increase')?.addEventListener('click', () => {
        count++;
        elements.countDisplay.textContent = count;
    });
    document.getElementById('decrease')?.addEventListener('click', () => {
        if (count > 1) {
            count--;
            elements.countDisplay.textContent = count;
        }
    });

    if (elements.addToCartBtn) {
        elements.addToCartBtn.addEventListener('click', () => {
            const product = {
                id: productData.id,
                name: productData.title,
                price: parseInt(productData.currentPrice) || 0,
                image: productData.mainImage,
                quantity: count,
                selectedColor: localStorage.getItem('selectedColor') || '',
                selectedSize: localStorage.getItem('selectedSize') || ''
            };
            
            if (typeof addToCart === 'function') {
                addToCart(product);
            } else {
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.push(product);
                localStorage.setItem('cart', JSON.stringify(cart));
                window.location.href = 'cart.html';
            }
        });
    }
});