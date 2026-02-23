document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname === '/') {
        fetchProducts();
    } else if (window.location.pathname === '/edit') {
        loadEditData();
    }
});

// อ่านข้อมูลทั้งหมด (Read)
async function fetchProducts() {
    const response = await fetch('/api/products');
    const products = await response.json();
    const tbody = document.querySelector('#productTable tbody');
    tbody.innerHTML = '';

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${product.product_id}</td>
            <td>${product.product_name}</td>
            <td>${product.category}</td>
            <td>${product.brand}</td>
            <td>${product.price}</td>
            <td>${product.stock}</td>
            <td>
                <a href="/edit?id=${product.product_id}" class="btn btn-edit">แก้ไข</a>
                <button onclick="deleteProduct(${product.product_id})" class="btn btn-delete">ลบ</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ลบข้อมูล (Delete)
async function deleteProduct(id) {
    if(confirm('ต้องการลบสินค้านี้ใช่หรือไม่?')) {
        await fetch(`/api/products/${id}`, { method: 'DELETE' });
        fetchProducts();
    }
}

// เพิ่มข้อมูล (Create) - ใช้ในหน้า add.html
async function createProduct(event) {
    event.preventDefault();
    const formData = {
        product_name: document.getElementById('product_name').value,
        category: document.getElementById('category').value,
        brand: document.getElementById('brand').value,
        price: document.getElementById('price').value,
        stock: document.getElementById('stock').value,
        description: document.getElementById('description').value
    };

    await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    window.location.href = '/'; // บันทึกเสร็จให้กลับไปหน้าแรก
}

// โหลดข้อมูลเดิมมาใส่ฟอร์ม (สำหรับหน้า edit.html)
async function loadEditData() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    document.getElementById('product_id').value = id;

    const response = await fetch('/api/products');
    const products = await response.json();
    const product = products.find(p => p.product_id == id);

    if (product) {
        document.getElementById('product_name').value = product.product_name;
        document.getElementById('category').value = product.category;
        document.getElementById('brand').value = product.brand;
        document.getElementById('price').value = product.price;
        document.getElementById('stock').value = product.stock;
        document.getElementById('description').value = product.description;
    }
}

// แก้ไขข้อมูล (Update) - ใช้ในหน้า edit.html
async function updateProduct(event) {
    event.preventDefault();
    const id = document.getElementById('product_id').value;
    const formData = {
        product_name: document.getElementById('product_name').value,
        category: document.getElementById('category').value,
        brand: document.getElementById('brand').value,
        price: document.getElementById('price').value,
        stock: document.getElementById('stock').value,
        description: document.getElementById('description').value
    };

    await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    window.location.href = '/'; // อัปเดตเสร็จให้กลับไปหน้าแรก
}