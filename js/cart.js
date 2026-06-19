// ===== FURNIRO CART MANAGER =====
// ملف مشترك بين كل الصفحات لإدارة الكارت

const Cart = {
    // جيب المنتجات من localStorage
    getItems() {
        return JSON.parse(localStorage.getItem('furniro_cart')) || [];
    },

    // احفظ المنتجات
    saveItems(items) {
        localStorage.setItem('furniro_cart', JSON.stringify(items));
        this.updateCounter();
        this.renderCart();
    },

    // أضف منتج
    addItem(img, title, price) {
        const items = this.getItems();
        const existing = items.find(i => i.title === title);
        if (existing) {
            existing.qty = (existing.qty || 1) + 1;
        } else {
            items.push({ img, title, price: parseFloat(price), qty: 1 });
        }
        this.saveItems(items);

        // فلاش تأكيد
        const toast = document.getElementById('cartToast');
        if (toast) {
            const bsToast = new bootstrap.Toast(toast, { delay: 2000 });
            bsToast.show();
        }
    },

    // احذف منتج
    removeItem(title) {
        let items = this.getItems();
        items = items.filter(i => i.title !== title);
        this.saveItems(items);
    },

    // حدّث عداد الكارت في الناف بار
    updateCounter() {
        const items = this.getItems();
        const total = items.reduce((sum, i) => sum + (i.qty || 1), 0);
        const badge = document.getElementById('cartBadge');
        if (badge) {
            badge.textContent = total;
            badge.style.display = total > 0 ? 'inline-flex' : 'none';
        }
    },

    // ارسم محتوى الكارت في الـ offcanvas
    renderCart() {
        const container = document.querySelector('.offcanvas-body55');
        if (!container) return;

        const items = this.getItems();
        if (items.length === 0) {
            container.innerHTML = `<p class="text-center text-muted mt-4">Your cart is empty</p>`;
            this.updateTotal(0);
            return;
        }

        let html = '';
        items.forEach(item => {
            html += `
            <div class="row mb-3 align-items-center border-bottom pb-2">
                <div class="col-3">
                    <img src="${item.img}" width="60" style="object-fit:contain; height:60px;" class="rounded">
                </div>
                <div class="col-6">
                    <p class="mb-0 fw-semibold" style="font-size:13px; line-height:1.3">${item.title}</p>
                    <small class="text-muted">Qty: ${item.qty || 1}</small><br>
                    <small style="color:#B88E2F; font-weight:600;">$${(item.price * (item.qty || 1)).toFixed(2)}</small>
                </div>
                <div class="col-3 text-end">
                    <button class="btn btn-sm btn-outline-danger py-0 px-1" onclick="Cart.removeItem('${item.title.replace(/'/g, "\\'")}')">
                        &times;
                    </button>
                </div>
            </div>`;
        });

        container.innerHTML = html;
        const total = items.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
        this.updateTotal(total);
    },

    updateTotal(total) {
        const totalEl = document.getElementById('cartTotal');
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    },

    // شغّل الكارت لما تحمّل الصفحة
    init() {
        this.updateCounter();
        this.renderCart();
    }
};

document.addEventListener('DOMContentLoaded', () => Cart.init());
