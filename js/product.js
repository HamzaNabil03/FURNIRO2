// ===== PRODUCT DETAIL PAGE =====

async function loadProduct() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        showError('Product not found.');
        return;
    }

    try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const product = await response.json();
        renderProduct(product);
        loadRelated(product.category, product.id);
    } catch (err) {
        showError('Failed to load product details.');
    }
}

function renderProduct(product) {
    document.getElementById('productContainer').innerHTML = `
        <div class="row g-5 align-items-start">
            <div class="col-md-5 text-center">
                <div class="border rounded p-4 bg-white">
                    <img src="${product.image}" alt="${product.title}" class="img-fluid" style="max-height:380px; object-fit:contain;">
                </div>
            </div>
            <div class="col-md-7">
                <span class="badge mb-2" style="background:#B88E2F; font-size:12px;">${product.category}</span>
                <h2 class="fw-bold mb-3" style="color:#3A3A3A;">${product.title}</h2>
                <div class="d-flex align-items-center gap-3 mb-3">
                    <span class="fs-3 fw-bold" style="color:#B88E2F;">$${product.price}</span>
                    <span class="text-muted">⭐ ${product.rating?.rate} (${product.rating?.count} reviews)</span>
                </div>
                <p class="text-muted mb-4" style="line-height:1.8;">${product.description}</p>
                <div class="d-flex gap-3">
                    <button class="btn btn-lg px-4 fw-bold text-white" style="background:#B88E2F;"
                        onclick="Cart.addItem('${product.image}', '${product.title.replace(/'/g, "\\'")}', '${product.price}')">
                        Add to Cart
                    </button>
                    <a href="Shop.html" class="btn btn-outline-secondary btn-lg px-4">← Back to Shop</a>
                </div>
            </div>
        </div>
    `;
    document.title = `${product.title} — Furniro`;
}

async function loadRelated(category, currentId) {
    try {
        const response = await fetch(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`);
        const products = await response.json();
        const related = products.filter(p => p.id !== parseInt(currentId)).slice(0, 4);

        if (related.length === 0) return;

        let html = '';
        related.forEach(el => {
            html += `
            <div class="col-6 col-md-3">
                <a href="ProductDetail.html?id=${el.id}" class="text-decoration-none text-dark">
                    <div class="card h-100 border-0 shadow-sm">
                        <img src="${el.image}" class="card-img-top p-3" style="height:150px; object-fit:contain;" alt="${el.title}">
                        <div class="card-body">
                            <p class="card-title fw-semibold" style="font-size:13px; line-height:1.3;">${el.title}</p>
                            <p class="text-warning fw-bold">$${el.price}</p>
                        </div>
                    </div>
                </a>
            </div>`;
        });

        document.getElementById('relatedSection').innerHTML = `
            <h4 class="fw-bold mb-4" style="color:#3A3A3A;">Related Products</h4>
            <div class="row g-3">${html}</div>
        `;
    } catch (err) {}
}

function showError(msg) {
    document.getElementById('productContainer').innerHTML = `<p class="text-center text-danger py-5">${msg}</p>`;
}

loadProduct();
