// DOM Elements
const itemForm = document.getElementById('itemForm');
const itemsList = document.getElementById('itemsList');
const loading = document.getElementById('loading');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

let currentItemId = null;

// Event Listeners
document.addEventListener('DOMContentLoaded', loadItems);
itemForm.addEventListener('submit', handleFormSubmit);
cancelBtn.addEventListener('click', resetForm);
document.getElementById('confirmDelete').addEventListener('click', confirmDelete);

// Load all items
async function loadItems() {
    try {
        const response = await fetch('/api/items');
        const items = await response.json();
        
        if (items.length === 0) {
            itemsList.innerHTML = '<div class="col-12 text-center text-muted">No items found. Add some items to get started!</div>';
            return;
        }
        
        itemsList.innerHTML = items.map(item => `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 item-card">
                    <div class="card-body">
                        <h5 class="card-title">${escapeHtml(item.name)}</h5>
                        <p class="card-text">${escapeHtml(item.description || 'No description')}</p>
                        <div class="text-muted small mb-3">
                            Created: ${new Date(item.created_at).toLocaleString()}
                        </div>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-warning edit-btn" data-id="${item.id}">
                                <i class="bi bi-pencil"></i> Edit
                            </button>
                            <button class="btn btn-sm btn-danger delete-btn" data-id="${item.id}" data-bs-toggle="modal" data-bs-target="#confirmModal">
                                <i class="bi bi-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to edit and delete buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => editItem(btn.dataset.id));
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentItemId = btn.dataset.id;
            });
        });
        
    } catch (error) {
        console.error('Error loading items:', error);
        showAlert('Error loading items', 'danger');
    } finally {
        loading.style.display = 'none';
    }
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const description = document.getElementById('description').value.trim();
    
    if (!name) {
        showAlert('Please enter a name', 'warning');
        return;
    }
    
    try {
        if (currentItemId) {
            // Update existing item
            await fetch(`/api/items/${currentItemId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, description })
            });
            showAlert('Item updated successfully', 'success');
        } else {
            // Add new item
            await fetch('/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, description })
            });
            showAlert('Item added successfully', 'success');
        }
        
        resetForm();
        loadItems();
    } catch (error) {
        console.error('Error saving item:', error);
        showAlert('Error saving item', 'danger');
    }
}

// Edit item
async function editItem(id) {
    try {
        const response = await fetch(`/api/items/${id}`);
        const item = await response.json();
        
        document.getElementById('itemId').value = item.id;
        document.getElementById('name').value = item.name;
        document.getElementById('description').value = item.description || '';
        
        formTitle.textContent = 'Edit Item';
        submitBtn.textContent = 'Update Item';
        cancelBtn.style.display = 'inline-block';
        currentItemId = id;
        
        // Scroll to form
        document.getElementById('itemForm').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error loading item:', error);
        showAlert('Error loading item', 'danger');
    }
}

// Confirm and delete item
async function confirmDelete() {
    if (!currentItemId) return;
    
    try {
        await fetch(`/api/items/${currentItemId}`, {
            method: 'DELETE'
        });
        
        confirmModal.hide();
        showAlert('Item deleted successfully', 'success');
        loadItems();
    } catch (error) {
        console.error('Error deleting item:', error);
        showAlert('Error deleting item', 'danger');
    } finally {
        currentItemId = null;
    }
}

// Reset form
function resetForm() {
    itemForm.reset();
    document.getElementById('itemId').value = '';
    formTitle.textContent = 'Add New Item';
    submitBtn.textContent = 'Add Item';
    cancelBtn.style.display = 'none';
    currentItemId = null;
}

// Show alert message
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 end-0 m-3`;
    alertDiv.role = 'alert';
    alertDiv.style.zIndex = '1100';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Remove alert after 3 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Helper function to escape HTML
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
