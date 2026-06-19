// ===== SHOP PAGE =====

let globalData = [];
const ITEMS_PER_PAGE = 10;
let currentPage = 1;

async function loadProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        globalData = await response.json();
        applyFilters();
        setupListeners();
    } catch (err) {
        document.getElementById('req').innerHTML = '<p class="text-center text-danger">Failed to load products.</p>';
    }
}

function setupListeners() {
    const showInput = document.getElementById('show');
    const categorySelect = document.getElementById('category');

    showInput.addEventListener('input', () => applyFilters());
    categorySelect.addEventListener('change', () => {
        currentPage = 1;
        applyFilters();
    });
}

function applyFilters() {
    const showInput = document.getElementById('show');
    const categorySelect = document.getElementById('category');

    let filtered = [...globalData];

    // فلترة بالكاتيجوري
    const selectedCategory = categorySelect.value;
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // عدد العناصر المعروضة
    const maxItems = parseInt(showInput.value) || ITEMS_PER_PAGE;

    displayProducts(filtered, maxItems);
    updateResultCount(filtered.length, Math.min(maxItems, filtered.length));
}

function displayProducts(data, maxCount) {
    const req = document.getElementById('req');
    req.innerHTML = '';

    const items = data.slice(0, maxCount);

    if (items.length === 0) {
        req.innerHTML = '<p class="text-center text-muted w-100 py-5">No products found in this category.</p>';
        return;
    }

    items.forEach(el => {
        const box = document.createElement('div');
        box.className = 'box col-12 col-sm-6 col-md-4 col-lg-3 px-0 position-relative';
        box.innerHTML = `
            <div class="front px-0">
                <div class="card text-start w-100">
                    <img class="img-fluid product-img" src="${el.image}" alt="${el.title}">
                    <div class="card-body">
                        <h5 class="card-title">${el.title}</h5>
                        <span class="my-4 text-muted">${el.category}</span>
                        <p class="fw-bold mt-2">$${el.price}</p>
                    </div>
                </div>
            </div>
            <div class="back d-flex flex-column justify-content-center align-items-center gap-2 position-absolute">
                <button class="btn btn-light fw-semibold"
                    onclick="Cart.addItem('${el.image}', '${el.title.replace(/'/g, "\\'")}', '${el.price}')">
                    Add to Cart
                </button>
                <a href="ProductDetail.html?id=${el.id}" class="btn btn-outline-light btn-sm">View Details</a>
            </div>
        `;
        req.appendChild(box);
    });
}

function updateResultCount(total, showing) {
    const countEl = document.getElementById('resultCount');
    if (countEl) countEl.textContent = `Showing 1–${showing} of ${total} results`;
}

loadProducts();
