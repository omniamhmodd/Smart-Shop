let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

function displayCart() {
    const cartTableBody = document.getElementById('cart-items');
    if (!cartTableBody) return;

    cartTableBody.innerHTML = cartItems.length === 0 ? `
        <tr>
            <td colspan="5" style="text-align:center; padding:20px;">السلة فارغة</td>
        </tr>
        `: cartItems.map((item, index) => `
        <tr>
            <td>
                <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${item.image}" width="50">
                    <div>
                        <div>${item.name}</div>
                        <small style="color:#666">${item.selectedColor ? 'اللون: '+item.selectedColor : ''}</small>
                        <small style="color:#666">${item.selectedSize ? 'المقاس: '+item.selectedSize : ''}</small>
                    </div>
                </div>
            </td>
            <td>${item.price} ج.م</td>
            <td>
                <button onclick="updateQuantity(${index}, -1)" style = "border:none; font-weight:500; padding:4px 10px; border-radius:50%; margin:5px;">-</button>
                ${item.quantity}
                <button onclick="updateQuantity(${index}, 1)"  style = "border:none; font-weight:500; padding:4px 10px; border-radius:50%; margin:5px; ">+</button>
            </td>
            <td>${item.price * item.quantity} ج.م</td>
            <td><button onclick="removeItem(${index})" style="background:none; color:#7FD3DF; font-weight:900; border:none; cursor:pointer;">✕</button></td>
        </tr>
    `).join('');

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 50;
    document.getElementById('subtotal').textContent = subtotal + ' ج.م';
    document.getElementById('shipping').textContent = shipping === 0 ? 'مجاني' : shipping + ' ج.م';
    document.getElementById('total').textContent = (subtotal + shipping) + ' ج.م';
}

function updateQuantity(index, change) {
    cartItems[index].quantity += change;
    if (cartItems[index].quantity < 1) cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cartItems));
    displayCart();
}

function removeItem(index) {
    cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cartItems));
    displayCart();
}

function addToCart(product) {
    const existingItem = cartItems.find(item => 
        item.id === product.id && 
        item.selectedColor === product.selectedColor && 
        item.selectedSize === product.selectedSize
    );
    
    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cartItems.push(product);
    }
    
    localStorage.setItem('cart', JSON.stringify(cartItems));
    window.location.href = 'cart.html';
}

if (document.getElementById('cart-items')) {
    displayCart();
}

function clearCart() {
    if (confirm('هل أنت متأكد من رغبتك في مسح سلة التسوق بالكامل؟')) {
        cartItems = [];
        localStorage.setItem('cart', JSON.stringify(cartItems));
        displayCart();
        
        document.getElementById('subtotal').textContent = '0 ج.م';
        document.getElementById('shipping').textContent = '0 ج.م';
        document.getElementById('total').textContent = '0 ج.م';
    }
document.querySelector('.cart-table').classList.add('empty');
setTimeout(() => {
    document.querySelector('.cart-table').classList.remove('empty');
}, 500);
}

document.querySelector('.clear-cart')?.addEventListener('click', clearCart);