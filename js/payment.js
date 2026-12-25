
document.addEventListener("DOMContentLoaded", function () {

    const store = window.ShahdastanStore;

    const paymentForm = document.getElementById("payment-form");

    paymentForm.addEventListener("submit", function (event) {

        // جلوگیری از ارسال معمولی فرم
        event.preventDefault();

        // خواندن سبد خرید
        const cart = store.getCart();

        // جلوگیری از ثبت سفارش با سبد خالی
        if (cart.length === 0) {
            alert("سبد خرید شما خالی است!");
            window.location.href = "./cart.html";
            return;
        }

        // محاسبه مبلغ نهایی سفارش
        const total = cart.reduce(function (sum, product) {
            return sum + Number(product.price) * Number(product.qty);
        }, 0);

        // ساخت اطلاعات سفارش
        const order = {

            id: Date.now(),

            date: new Date().toLocaleDateString("fa-IR"),

            items: cart.map(function (product) {
                return {
                    name: product.name,
                    qty: product.qty
                };
            }),

            total: total,

            customer: {
                name: document.getElementById("fullname").value,
                phone: document.getElementById("phone").value,
                province: document.getElementById("province").value,
                address: document.getElementById("address").value,
                postalCode: document.getElementById("postal-code").value,
                delivery: document.querySelector(
                    'input[name="delivery"]:checked'
                ).value
            }

        };

        // خواندن سفارش‌های قبلی
        const orders = store.getOrders();

        // اضافه کردن سفارش جدید
        orders.push(order);

        // ذخیره سفارش‌ها
        store.saveOrders(orders);

        // خالی کردن سبد خرید
        store.saveCart([]);

        // انتقال به صفحه تأیید سفارش
        window.location.href = "./success.html";

    });

});
