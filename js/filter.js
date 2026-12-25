
document.addEventListener("DOMContentLoaded", function () {

    // کادر جست‌وجو
    const searchInput = document.querySelector("#search");

    // تمام کارت‌های محصولات
    const productCards = document.querySelectorAll(".product-card");

    // دکمه‌های دسته‌بندی
    const filterButtons = document.querySelectorAll(".filter-btn");

    // دسته‌بندی انتخاب‌شده
    let selectedCategory = "all";

    // تبدیل متن برای جست‌وجوی بهتر فارسی
    function normalizeText(text) {
        return text
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();
    }

    // ساخت پیام نتیجه جست‌وجو
    let message = document.createElement("p");

    message.id = "search-results-message";
    message.textContent = "";
    message.style.textAlign = "center";

    if (searchInput) {
        searchInput.parentElement.appendChild(message);
    }

    // تابع اصلی فیلتر و جست‌وجو
    function filterProducts() {

        const searchText = searchInput
            ? normalizeText(searchInput.value)
            : "";

        let visibleCount = 0;

        productCards.forEach(function (card) {

            const category = card.dataset.category || "all";

            const productName = normalizeText(
                (card.dataset.name || "") + " " + card.textContent
            );

            // بررسی دسته‌بندی
            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            // بررسی نام محصول
            const searchMatch =
                productName.includes(searchText);

            // نمایش محصول فقط در صورت برقرار بودن هر دو شرط
            if (categoryMatch && searchMatch) {

                card.style.display = "";
                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        // نمایش پیام در صورت پیدا نشدن محصول
        if (visibleCount === 0) {

            message.textContent = "محصولی با این مشخصات پیدا نشد.";

        } else {

            message.textContent = "";

        }
    }

    // کلیک روی دکمه‌های دسته‌بندی
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.category;

            // حذف حالت فعال از همه دکمه‌ها
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // فعال کردن دکمه انتخاب‌شده
            button.classList.add("active");

            filterProducts();

        });

    });

    // جست‌وجو هنگام تایپ کردن
    if (searchInput) {

        searchInput.addEventListener("input", function () {

            filterProducts();

        });

    }

    // نمایش اولیه همه محصولات
    filterProducts();

});
