document.addEventListener('DOMContentLoaded', () => {
    const { getAllPosts, addPost, updatePost, deletePost, initStorage } = BlogStorage;
    const { renderHeader, renderFooter, formatDate } = BlogUI;

    initStorage();
    renderHeader('admin');
    renderFooter();

    const adminTableBody = document.getElementById('adminTableBody');
    const blogForm = document.getElementById('blogForm');
    const formSection = document.getElementById('formSection');
    const titleInput = document.getElementById('titleInput');
    const categoryInput = document.getElementById('categoryInput');
    const contentInput = document.getElementById('contentInput');
    const postIdInput = document.getElementById('postIdInput');
    const showFormBtn = document.getElementById('showFormBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const adminNoResults = document.getElementById('adminNoResults');
    const toast = document.getElementById('toast');

    let posts = getAllPosts();

    const showToast = (message) => {
        toast.innerText = message;
        toast.style.opacity = '1';
        setTimeout(() => toast.style.opacity = '0', 3000);
    };

    const renderTable = (posts) => {
        adminTableBody.innerHTML = '';
        if (posts.length === 0) {
            adminNoResults.style.display = 'block';
            return;
        }
        adminNoResults.style.display = 'none';

        posts.forEach(post => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div style="font-weight: 600;">${post.title}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${post.content.slice(0, 50)}...</div>
                </td>
                <td><span style="font-size: 0.8rem; background: rgba(255,255,255,0.05); padding: 0.2rem 0.5rem; border-radius: 4px;">${post.category}</span></td>
                <td style="font-size: 0.85rem; color: var(--text-muted);">${formatDate(post.date)}</td>
                <td>
                    <div class="action-btns">
                        <button class="btn btn-outline edit-btn" data-id="${post.id}" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;"><i class="fas fa-edit"></i> Edit</button>
                        <button class="btn btn-danger delete-btn" data-id="${post.id}" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;"><i class="fas fa-trash"></i> Delete</button>
                    </div>
                </td>
            `;
            adminTableBody.appendChild(row);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = btn.dataset.id;
                if (confirm('Are you sure you want to delete this post?')) {
                    deletePost(id);
                    posts = getAllPosts();
                    renderTable(posts);
                    showToast('Post deleted successfully');
                }
            });
        });

        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const post = posts.find(p => p.id === id);
                if (post) {
                    postIdInput.value = post.id;
                    titleInput.value = post.title;
                    categoryInput.value = post.category;
                    contentInput.value = post.content;
                    
                    document.getElementById('formTitle').innerText = 'Edit Blog Post';
                    formSection.style.display = 'block';
                    window.scrollTo({ top: formSection.offsetTop - 100, behavior: 'smooth' });
                }
            });
        });
    };

    showFormBtn.addEventListener('click', () => {
        blogForm.reset();
        postIdInput.value = '';
        document.getElementById('formTitle').innerText = 'Create New Blog Post';
        formSection.style.display = 'block';
        window.scrollTo({ top: formSection.offsetTop - 100, behavior: 'smooth' });
    });

    cancelBtn.addEventListener('click', () => {
        formSection.style.display = 'none';
        blogForm.reset();
        postIdInput.value = '';
    });

    blogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const postData = {
            title: titleInput.value,
            category: categoryInput.value,
            content: contentInput.value
        };

        if (postIdInput.value) {
            updatePost({ ...postData, id: postIdInput.value });
            showToast('Post updated successfully');
        } else {
            addPost(postData);
            showToast('Post created successfully');
        }

        formSection.style.display = 'none';
        blogForm.reset();
        posts = getAllPosts();
        renderTable(posts);
    });

    renderTable(posts);
});
