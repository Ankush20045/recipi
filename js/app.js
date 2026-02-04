document.addEventListener('DOMContentLoaded', () => {
    const recipeGrid = document.getElementById('recipeGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryButtons = document.querySelectorAll('.filter-btn');
    const detailsOverlay = document.getElementById('detailsOverlay');
    const closeDetails = document.getElementById('closeDetails');
    const detailsContent = document.getElementById('detailsContent');

    let currentCategory = 'All';
    let searchQuery = '';

    // Initial render
    renderRecipes();

    // Search event
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderRecipes();
    });

    // Category filter event
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderRecipes();
        });
    });

    // Close modal event
    closeDetails.addEventListener('click', () => {
        detailsOverlay.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scroll
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === detailsOverlay) {
            detailsOverlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    function renderRecipes() {
        const filteredRecipes = recipes.filter(recipe => {
            const matchesCategory = currentCategory === 'All' || recipe.category === currentCategory;
            const matchesSearch = recipe.name.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        recipeGrid.innerHTML = '';

        if (filteredRecipes.length === 0) {
            recipeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; font-size: 1.2rem; color: #666;">No recipes found. Try a different search!</p>';
            return;
        }

        filteredRecipes.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.innerHTML = `
                <div class="card-img-container">
                    <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='https://placehold.co/600x400?text=${recipe.name}'">
                    <span class="category-tag tag-${recipe.category.toLowerCase().replace(' ', '-')}">${recipe.category}</span>
                </div>
                <div class="card-content">
                    <h3>${recipe.name}</h3>
                    <div class="time-info">
                        <span>⏱️ ${recipe.time}</span>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => showDetails(recipe));
            recipeGrid.appendChild(card);
        });
    }

    function showDetails(recipe) {
        detailsContent.innerHTML = `
            <div class="details-header">
                <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='https://placehold.co/900x400?text=${recipe.name}'">
            </div>
            <div class="details-body">
                <h2>${recipe.name}</h2>
                <div class="meta-info">
                    <span>Category: ${recipe.category}</span>
                    <span>Time: ${recipe.time}</span>
                </div>
                
                <h3 class="section-title">Ingredients</h3>
                <ul class="ingredients-list">
                    ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>

                <h3 class="section-title">Instructions</h3>
                <ol class="instructions-list">
                    ${recipe.instructions.map(inst => `<li>${inst}</li>`).join('')}
                </ol>
            </div>
        `;
        detailsOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent scroll
    }
});
