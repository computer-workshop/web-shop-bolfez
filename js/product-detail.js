document.addEventListener("DOMContentLoaded", function () {

    const store = window.ShahdastanStore;

    const button = document.querySelector(".add-cart");
    const quantitySelect = document.querySelector("#quantity");

    if (!button || !quantitySelect || !store) {
        console.log("اطلاعات لازم برای افزودن محصول پیدا نشد.");
        return;
    }

    button.addEventListener("click", function () {

        // دریافت تعداد انتخاب‌شده
        const quantity = Number(quantitySelect.value);

        // دریافت اطلاعات محصول از دکمه
        const product = {
            id: button.dataset.id,
            name: button.dataset.name,
            price: Number(button.dataset.price),

            // اگر محصول تخفیف نداشته باشد، قیمت اصلی برابر قیمت فعلی است
            originalPrice: Number(
                button.dataset.originalPrice || button.dataset.price
            ),

            image: document.querySelector(".product-image img")
                .getAttribute("src")
        };

        // بررسی اطلاعات محصول
        if (
            !product.id ||
            !product.name ||
            !Number.isFinite(product.price) ||
            !Number.isFinite(product.originalPrice) ||
            product.price <= 0 ||
            product.originalPrice < product.price ||
            !Number.isInteger(quantity) ||
            quantity < 1
        ) {
            alert("اطلاعات محصول یا تعداد انتخاب‌شده معتبر نیست.");
            return;
        }

        // دریافت سبد خرید فعلی
        const cart = store.getCart();

        // بررسی اینکه محصول قبلاً در سبد وجود دارد یا نه
        const existingProduct = cart.find(function (item) {
            return String(item.id) === String(product.id);
        });

        if (existingProduct) {

            // اگر محصول وجود داشت، تعدادش افزایش پیدا می‌کند
            existingProduct.qty =
                Number(existingProduct.qty || 1) + quantity;

        } else {

            // اگر محصول وجود نداشت، به سبد اضافه می‌شود
            cart.push({
                ...product,
                qty: quantity
            });

        }

        // ذخیره سبد خرید
        store.saveCart(cart);

        // به‌روزرسانی عدد کنار سبد خرید
        store.updateCartCount();

        alert(quantity + " عدد " + product.name + " به سبد خرید اضافه شد.");

    });

});