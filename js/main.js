document.addEventListener('DOMContentLoaded', () => {
    // These come from global scripts loaded before this one
    const { initStorage, getAllPosts, searchPosts, filterPostsByCategory } = BlogStorage;
    const { renderHeader, renderFooter, formatDate } = BlogUI;

    initStorage();
    renderHeader('home');
    renderFooter();

    // ===== Floating Particles =====
    const createParticles = () => {
        const container = document.getElementById('particlesContainer');
        if (!container) return;

        const colors = [
            '#6366f1', '#ec4899', '#06b6d4',
            '#8b5cf6', '#f472b6', '#34d399', '#fb923c'
        ];
        const count = 30;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size     = Math.random() * 9 + 3;           // 3–12 px
            const color    = colors[Math.floor(Math.random() * colors.length)];
            const left     = Math.random() * 100;             // % across screen
            const delay    = Math.random() * 18;              // stagger start
            const duration = Math.random() * 12 + 12;        // 12–24 s rise

            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                left: ${left}%;
                bottom: -20px;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                filter: blur(${size > 8 ? 2 : 0}px);
                box-shadow: 0 0 ${size * 1.5}px ${color}66;
            `;
            container.appendChild(particle);
        }
    };

    createParticles();

    const blogGrid = document.getElementById('blogGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryChips = document.querySelectorAll('.filter-chip');
    const noResults = document.getElementById('noResults');

    let currentPosts = getAllPosts();
    let selectedCategory = 'All';

    // Render blogs functionality
    const renderBlogs = (posts) => {
        blogGrid.innerHTML = '';
        
        if (posts.length === 0) {
            blogGrid.style.display = 'none';
            noResults.style.display = 'block';
            return;
        }

        blogGrid.style.display = 'grid';
        noResults.style.display = 'none';

        posts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'blog-card';
            card.innerHTML = `
                <div class="card-content">
                    <span class="card-category">${post.category}</span>
                    <h3 class="card-title">${post.title}</h3>
                    <p class="card-excerpt">${post.content}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
                        <span style="font-size: 0.85rem; color: var(--text-muted);">${formatDate(post.date)}</span>
                        <a href="blog-detail.html?id=${post.id}" class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">Read More</a>
                    </div>
                </div>
            `;
            blogGrid.appendChild(card);
        });
    };

    // Initial render
    renderBlogs(currentPosts);

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const results = searchPosts(query);
        const filteredResults = selectedCategory === 'All' 
            ? results 
            : results.filter(p => p.category === selectedCategory);
        renderBlogs(filteredResults);
    });

    // Category filter functionality
    categoryChips.forEach(chip => {
        chip.addEventListener('click', () => {
            categoryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            selectedCategory = chip.dataset.category;
            const categoryResults = filterPostsByCategory(selectedCategory);
            const searchQuery = searchInput.value;
            const finalResults = searchQuery
                ? categoryResults.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.content.toLowerCase().includes(searchQuery.toLowerCase()))
                : categoryResults;
                
            renderBlogs(finalResults);
        });
    });

    // Check for category in URL
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    if (catParam) {
        const targetChip = Array.from(categoryChips).find(c => c.dataset.category === catParam);
        if (targetChip) targetChip.click();
    }
});
