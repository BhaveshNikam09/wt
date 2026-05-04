const API_URL = 'http://localhost:8082/api/orders';

document.addEventListener('DOMContentLoaded', () => {
    fetchOrders();

    document.getElementById('orderForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveOrder();
    });
});

async function fetchOrders() {
    try {
        const response = await fetch(API_URL);
        const orders = await response.json();
        renderOrders(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
    }
}

function renderOrders(orders) {
    const tbody = document.getElementById('ordersBody');
    tbody.innerHTML = '';

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">No orders found. Create one above!</td></tr>';
        return;
    }

    orders.forEach(order => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>#${order.id}</td>
            <td>${escapeHTML(order.customerName)}</td>
            <td>${escapeHTML(order.itemDescription)}</td>
            <td>₹${order.totalAmount.toFixed(2)}</td>
            <td><span class="status-badge status-${order.status}">${order.status}</span></td>
            <td>
                <button class="action-btn edit-btn" onclick='editOrder(${JSON.stringify(order).replace(/'/g, "&#39;")})'>Edit</button>
                <button class="action-btn delete-btn" onclick="deleteOrder(${order.id})">Delete</button>
            </td>
        `;
        
        tbody.appendChild(tr);
    });
}

async function saveOrder() {
    const id = document.getElementById('orderId').value;
    const orderData = {
        customerName: document.getElementById('customerName').value,
        itemDescription: document.getElementById('itemDescription').value,
        totalAmount: parseFloat(document.getElementById('totalAmount').value),
        status: document.getElementById('status').value
    };

    try {
        let response;
        if (id) {
            // Update
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
        } else {
            // Create
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
        }

        if (response.ok) {
            resetForm();
            fetchOrders();
        } else {
            console.error('Failed to save order');
            alert('Failed to save order. Please try again.');
        }
    } catch (error) {
        console.error('Error saving order:', error);
    }
}

function editOrder(order) {
    document.getElementById('orderId').value = order.id;
    document.getElementById('customerName').value = order.customerName;
    document.getElementById('itemDescription').value = order.itemDescription;
    document.getElementById('totalAmount').value = order.totalAmount;
    document.getElementById('status').value = order.status;
    
    document.getElementById('submitBtn').textContent = 'Update Order';
    document.getElementById('cancelBtn').style.display = 'block';
    
    // Scroll to top gently
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteOrder(id) {
    if (!confirm('Are you sure you want to delete this order?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            fetchOrders();
        } else {
            console.error('Failed to delete order');
            alert('Failed to delete order.');
        }
    } catch (error) {
        console.error('Error deleting order:', error);
    }
}

function resetForm() {
    document.getElementById('orderForm').reset();
    document.getElementById('orderId').value = '';
    document.getElementById('submitBtn').textContent = 'Create Order';
    document.getElementById('cancelBtn').style.display = 'none';
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
