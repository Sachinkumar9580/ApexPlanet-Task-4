document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. TAB SWITCHING LOGIC
    // ==========================================================================
    const pillBtns = document.querySelectorAll('.pill-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    pillBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            pillBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
        });
    });


    // ==========================================================================
    // 2. PRODUCT LISTING, FILTER & SORT LOGIC
    // ==========================================================================
    const products = [
        { id: 1, name: "Wireless ANC Headphones", category: "electronics", price: 199, rating: 4.8 },
        { id: 2, name: "Mechanical Gaming Keyboard", category: "electronics", price: 89, rating: 4.5 },
        { id: 3, name: "Minimalist Leather Watch", category: "accessories", price: 120, rating: 4.6 },
        { id: 4, name: "Oversized Cotton Hoodie", category: "fashion", price: 55, rating: 4.3 },
        { id: 5, name: "Ergonomic Desk Mat", category: "accessories", price: 25, rating: 4.9 },
        { id: 6, name: "Smart Fitness Band", category: "electronics", price: 45, rating: 4.1 }
    ];

    const categoryFilter = document.getElementById('categoryFilter');
    const sortOption = document.getElementById('sortOption');
    const productGrid = document.getElementById('productGrid');

    function renderProducts(items) {
        productGrid.innerHTML = '';

        if (items.length === 0) {
            productGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">No products found in this category.</p>`;
            return;
        }

        items.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';

            card.innerHTML = `
                <div>
                    <span class="product-badge">${p.category}</span>
                    <h3 class="product-title">${p.name}</h3>
                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i> ${p.rating} / 5.0
                    </div>
                </div>
                <div class="product-bottom">
                    <span class="product-price">$${p.price}</span>
                    <button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.8rem;">
                        <i class="fa-solid fa-cart-plus"></i> Add
                    </button>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    function applyFilterAndSort() {
        let result = [...products];

        // 1. Filter
        const cat = categoryFilter.value;
        if (cat !== 'all') {
            result = result.filter(p => p.category === cat);
        }

        // 2. Sort
        const sort = sortOption.value;
        if (sort === 'lowToHigh') {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === 'highToLow') {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        renderProducts(result);
    }

    categoryFilter.addEventListener('change', applyFilterAndSort);
    sortOption.addEventListener('change', applyFilterAndSort);

    // Initial render
    renderProducts(products);


    // ==========================================================================
    // 3. PERSISTENT NOTES APP (localStorage Integration)
    // ==========================================================================
    const noteTitle = document.getElementById('noteTitle');
    const noteContent = document.getElementById('noteContent');
    const addNoteBtn = document.getElementById('addNoteBtn');
    const notesContainer = document.getElementById('notesContainer');

    // Retrieve saved notes from localStorage or initialize empty array
    let savedNotes = JSON.parse(localStorage.getItem('apex_notes')) || [];

    function renderNotes() {
        notesContainer.innerHTML = '';

        if (savedNotes.length === 0) {
            notesContainer.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">No saved notes yet. Create your first note above!</p>`;
            return;
        }

        savedNotes.forEach((note, index) => {
            const card = document.createElement('div');
            card.className = 'note-card';

            card.innerHTML = `
                <div>
                    <h4>${escapeHTML(note.title)}</h4>
                    <p>${escapeHTML(note.content)}</p>
                </div>
                <button class="delete-note-btn" data-index="${index}">
                    <i class="fa-solid fa-trash"></i> Delete
                </button>
            `;

            card.querySelector('.delete-note-btn').addEventListener('click', () => deleteNote(index));
            notesContainer.appendChild(card);
        });
    }

    addNoteBtn.addEventListener('click', () => {
        const title = noteTitle.value.trim();
        const content = noteContent.value.trim();

        if (!title || !content) {
            showToast('Please fill in both title and content!');
            return;
        }

        savedNotes.unshift({ title, content });
        saveAndRender();

        noteTitle.value = '';
        noteContent.value = '';
        showToast('Note saved to LocalStorage!');
    });

    function deleteNote(index) {
        savedNotes.splice(index, 1);
        saveAndRender();
        showToast('Note deleted!');
    }

    function saveAndRender() {
        localStorage.setItem('apex_notes', JSON.stringify(savedNotes));
        renderNotes();
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    function showToast(msg) {
        const toast = document.getElementById('toast');
        document.getElementById('toastMsg').textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // Initial load
    renderNotes();

});