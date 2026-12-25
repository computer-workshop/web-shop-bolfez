
document.addEventListener("DOMContentLoaded", function () {

    const store = window.ShahdastanStore;

    const cartItems = document.getElementById("cart-items");
    const emptyMessage = document.getElementById("cart-empty");

    const subtotalElement = document.getElementById("cart-subtotal");
    const shippingElement = document.getElementById("shipping-cost");
    const discountElement = document.getElementById("discount");
    const finalPriceElement = document.getElementById("final-price");


    // تبدیل قیمت به عدد فارسی
    function formatPrice(price) {
        return Number(price).toLocaleString("fa-IR") + " تومان";
    }


    // نمایش محصولات سبد خرید
    function showCart() {

        const cart = store.getCart();

        cartItems.innerHTML = "";

        // اگر سبد خالی باشد
        if (cart.length === 0) {

            emptyMessage.style.display = "block";

            subtotalElement.textContent = formatPrice(0);
            shippingElement.textContent = formatPrice(0);
            discountElement.textContent = formatPrice(0);
            finalPriceElement.textContent = formatPrice(0);

            return;
        }

        emptyMessage.style.display = "none";

        let subtotal = 0;
        let discount = 0;


        // پیمایش محصولات سبد خرید
        cart.forEach(function (product) {

            const price = Number(product.price);
            const originalPrice = Number(
                product.originalPrice ?? product.price
            );

            const quantity = Number(product.qty);

            // جمع قیمت اصلی
            subtotal += originalPrice * quantity;

            // محاسبه تخفیف
            discount += (originalPrice - price) * quantity;

            // قیمت نهایی محصول با تخفیف
            const productTotal = price * quantity;


            // ساخت کارت محصول
            const item = document.createElement("div");

            item.className = "cart-item";

            item.innerHTML = `
                <img
                    src="${product.image || product.img || ''}"
                    alt="${product.name}"
                    class="cart-product-image"
                >

                <div class="cart-product-info">
                    <h2>${product.name}</h2>
                    <p>قیمت واحد: ${formatPrice(price)}</p>
                </div>

                <div class="quantity-box">

                    <button
                        type="button"
                        data-action="minus"
                        data-id="${product.id}">
                        −
                    </button>

                    <span>${quantity}</span>

                    <button
                        type="button"
                        data-action="plus"
                        data-id="${product.id}">
                        +
                    </button>

                </div>

                <div class="item-total">
                    <strong>${formatPrice(productTotal)}</strong>
                </div>

                <button
                    type="button"
                    class="remove-btn"
                    data-action="remove"
                    data-id="${product.id}">
                    حذف
                </button>
            `;

            cartItems.appendChild(item);

        });


        // محاسبه فاکتور
        const shipping = 0;
        const finalPrice = subtotal - discount + shipping;

        subtotalElement.textContent = formatPrice(subtotal);
        discountElement.textContent = formatPrice(discount);
        shippingElement.textContent = formatPrice(shipping);
        finalPriceElement.textContent = formatPrice(finalPrice);

    }


    // مدیریت دکمه‌های افزایش، کاهش و حذف
    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const action = button.dataset.action;
        const id = button.dataset.id;

        let cart = store.getCart();

        const product = cart.find(function (item) {
            return String(item.id) === String(id);
        });

        if (!product) return;


        if (action === "plus") {

            product.qty++;

        }

        else if (action === "minus") {

            product.qty--;

            if (product.qty <= 0) {

                cart = cart.filter(function (item) {
                    return String(item.id) !== String(id);
                });

            }

        }

        else if (action === "remove") {

            cart = cart.filter(function (item) {
                return String(item.id) !== String(id);
            });

        }


        store.saveCart(cart);

        showCart();

    });


    // نمایش اولیه سبد خرید
    showCart();

});
