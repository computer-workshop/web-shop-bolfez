
document.querySelectorAll(".product-card").forEach(card => {

    const button = card.querySelector(".add-to-cart");

    if (!button) return;

    button.addEventListener("click", function () {

        const product = {
            id: card.dataset.id,
            name: card.dataset.name,

            // قیمت نهایی محصول
            price: Number(card.dataset.price),

            // قیمت اصلی؛ اگر تخفیف نداشته باشد برابر قیمت فعلی است
            originalPrice: Number(
                card.dataset.originalPrice || card.dataset.price
            ),

            image: card.querySelector("img").getAttribute("src")
        };

        if (!product.id || !product.name ||
            !Number.isFinite(product.price) || product.price <= 0 ||
            !Number.isFinite(product.originalPrice) ||
            product.originalPrice < product.price) {

            alert("اطلاعات این محصول کامل نیست.");
            return;
        }

        window.ShahdastanStore.addToCart(product);

        alert("محصول به سبد خرید اضافه شد.");
    });

});


// جست‌وجوی محصولات
const searchInput = document.querySelector("#search");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = this.value.trim().toLowerCase();

        const cards = document.querySelectorAll(".product-card");

        let found = 0;

        cards.forEach(card => {

            const name = card.dataset.name.toLowerCase();

            if (name.includes(searchText)) {
                card.style.display = "";
                found++;
            } else {
                card.style.display = "none";
            }

        });

        let message = document.querySelector("#search-results-message");

        if (!message) {
            message = document.createElement("p");
            message.id = "search-results-message";
            searchInput.closest(".product-toolbar").appendChild(message);
        }

        message.textContent = found === 0
            ? "محصولی یافت نشد."
            : "";

    });

}
