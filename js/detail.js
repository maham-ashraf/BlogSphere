document.addEventListener('DOMContentLoaded', () => {
    const { getPostById, initStorage } = BlogStorage;
    const { renderHeader, renderFooter, formatDate } = BlogUI;

    initStorage();
    renderHeader('detail');
    renderFooter();

    const blogDetail = document.getElementById('blogDetail');

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
        blogDetail.innerHTML = `<div style="text-align: center; padding: 4rem;"><h3>Post Not Found</h3><a href="index.html" class="btn btn-primary" style="margin-top: 1rem;">Back to Home</a></div>`;
        return;
    }

    const post = getPostById(id);

    if (post) {
        blogDetail.innerHTML = `
            <article>
                <header class="detail-header">
                    <span class="detail-category">${post.category}</span>
                    <h1 class="detail-title">${post.title}</h1>
                    <div class="detail-meta">
                        <span><i class="far fa-calendar-alt"></i> ${formatDate(post.date)}</span>
                        <span><i class="far fa-user"></i> By ${post.author || 'Admin'}</span>
                    </div>
                </header>

                <div class="detail-content">
                    <p>${post.content}</p>
                    <p>${post.content}</p>
                    <p>${post.content}</p>
                </div>

                <div style="margin-top: 4rem; border-top: 1px solid var(--border); padding-top: 2rem;">
                    <a href="index.html" class="btn btn-outline"><i class="fas fa-arrow-left"></i> Back to Home</a>
                </div>
            </article>
        `;
    } else {
        blogDetail.innerHTML = `<div style="text-align: center; padding: 4rem;"><h3>Post Not Found</h3><p>The post you are looking for might have been deleted.</p><a href="index.html" class="btn btn-primary" style="margin-top: 2rem;">Back to Home</a></div>`;
    }
});
