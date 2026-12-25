
document.addEventListener("DOMContentLoaded", function () {

    const store = window.ShahdastanStore;

    const ordersList = document.getElementById("orders-list");
    const emptyMessage = document.getElementById("orders-empty");
    const ordersTable = ordersList.closest("table");

    // تبدیل اعداد به فرمت فارسی
    function formatPrice(price) {
        return Number(price).toLocaleString("fa-IR") + " تومان";
    }

    // نمایش سفارش‌ها
    function showOrders() {

        // خواندن سفارش‌های ذخیره‌شده
        const orders = store.getOrders();

        // پاک کردن ردیف‌های قبلی
        ordersList.innerHTML = "";

        // اگر سفارشی ثبت نشده باشد
        if (orders.length === 0) {

            emptyMessage.style.display = "block";
            ordersTable.style.display = "none";

            return;
        }

        emptyMessage.style.display = "none";
        ordersTable.style.display = "table";

        // جدیدترین سفارش در ابتدای جدول
        orders.reverse().forEach(function (order) {

            const row = document.createElement("tr");

            // تبدیل محصولات سفارش به متن
            const products = order.items.map(function (item) {
                return `${item.name} (${item.qty} عدد)`;
            }).join("، ");

            row.innerHTML = `
                <td>${order.id}</td>
                <td>${order.date}</td>
                <td>${products}</td>
                <td>${formatPrice(order.total)}</td>
            `;

            ordersList.appendChild(row);

        });

    }

    // اجرای نمایش سفارش‌ها
    showOrders();

});
