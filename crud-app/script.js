// Initialize items array from localStorage or empty array
let items = JSON.parse(localStorage.getItem('items')) || [];

// Function to save items to localStorage
function saveItems() {
    localStorage.setItem('items', JSON.stringify(items));
}

// Function to render items
function renderItems() {
    const itemsList = document.getElementById('itemsList');
    itemsList.innerHTML = '';

    items.forEach((item, index) => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        
        itemCard.innerHTML = `
            <div class="item-info">
                <div class="item-title">${item.name}</div>
                <div class="item-description">${item.description}</div>
            </div>
            <div class="action-buttons">
                <button onclick="editItem(${index})" class="edit-btn">Edit</button>
                <button onclick="deleteItem(${index})" class="delete-btn">Delete</button>
            </div>
        `;
        
        itemsList.appendChild(itemCard);
    });
}

// Function to handle form submission
function handleSubmit() {
    const itemInput = document.getElementById('itemInput');
    const descriptionInput = document.getElementById('descriptionInput');
    const editIndex = document.getElementById('editIndex');

    if (!itemInput.value.trim() || !descriptionInput.value.trim()) {
        alert('Please fill in all fields');
        return;
    }

    const newItem = {
        name: itemInput.value.trim(),
        description: descriptionInput.value.trim()
    };

    if (editIndex.value === "-1") {
        // Create new item
        items.push(newItem);
    } else {
        // Update existing item
        items[parseInt(editIndex.value)] = newItem;
        document.getElementById('submitBtn').textContent = 'Add Item';
    }

    // Reset form
    itemInput.value = '';
    descriptionInput.value = '';
    editIndex.value = '-1';

    // Save and render
    saveItems();
    renderItems();
}

// Function to edit item
function editItem(index) {
    const item = items[index];
    document.getElementById('itemInput').value = item.name;
    document.getElementById('descriptionInput').value = item.description;
    document.getElementById('editIndex').value = index;
    document.getElementById('submitBtn').textContent = 'Update Item';
}

// Function to delete item
function deleteItem(index) {
    if (confirm('Are you sure you want to delete this item?')) {
        items.splice(index, 1);
        saveItems();
        renderItems();
    }
}

// Initial render
renderItems();