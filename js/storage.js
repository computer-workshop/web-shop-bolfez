
const CART_KEY = "cart";
const ORDERS_KEY = "orders";

// خواندن اطلاعات از localStorage
function readData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

// خواندن سبد خرید
function getCart() {
    return readData(CART_KEY);
}

// ذخیره سبد خرید
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

// خواندن سفارش‌ها
function getOrders() {
    return readData(ORDERS_KEY);
}

// ذخیره سفارش‌ها
function saveOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// به‌روزرسانی عدد کنار سبد خرید
function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce((sum, item) => {
        return sum + item.qty;
    }, 0);

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = count;
    });
}

// افزودن محصول به سبد
function addToCart(product, quantity = 1) {

    const cart = getCart();

    quantity = Math.max(1, Number(quantity) || 1);

    const existingProduct = cart.find(item => {
        return String(item.id) === String(product.id);
    });

    if (existingProduct) {

        existingProduct.qty += quantity;

    } else {

        cart.push({
            ...product,
            qty: quantity
        });

    }

    saveCart(cart);
}

// در دسترس قرار دادن توابع برای فایل‌های دیگر
window.ShahdastanStore = {
    getCart,
    saveCart,
    getOrders,
    saveOrders,
    updateCartCount,
    addToCart
};

// به‌روزرسانی شمارنده هنگام باز شدن صفحه
updateCartCount();
