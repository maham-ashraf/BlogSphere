/**
 * Shared layout components (Header, Footer)
 */

const BlogUI = (() => {
    const renderHeader = (activePage) => {
        const header = document.querySelector('header');
        if (!header) return;

        header.innerHTML = `
            <div class="brand" onclick="window.location.href='index.html'">BlogSphere</div>
            <nav>
                <ul>
                    <li><a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a></li>
                    <li><a href="blogs.html" class="${activePage === 'blog' ? 'active' : ''}">Blog</a></li>
                    <li><a href="about.html" class="${activePage === 'about' ? 'active' : ''}">About</a></li>
                    <li><a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
                    <li><a href="admin.html" class="btn btn-primary">Add Blog</a></li>
                    <li style="display: flex; align-items: center; cursor: pointer;" id="themeToggle">
                        <i class="fas fa-moon"></i>
                    </li>
                </ul>
            </nav>
        `;

        // Theme toggle logic
        const themeToggle = document.getElementById('themeToggle');
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeToggle.innerHTML = currentTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';

        themeToggle.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            themeToggle.innerHTML = theme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
        });
    };

    const renderFooter = () => {
        const footer = document.querySelector('footer');
        if (!footer) return;

        footer.innerHTML = `
            <div class="footer-content">
                <div class="footer-section">
                    <div class="brand">BlogSphere</div>
                    <p style="color: var(--text-muted); margin-top: 1rem;">A premium platform for sharing thoughts, insights, and stories with the world.</p>
                    <div class="social-links">
                        <a href="https://github.com/maham-ashraf" class="github" target="_blank"><i class="fab fa-github"></i></a>
                        <a href="https://www.linkedin.com/in/maham-ashraf-22a641380?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" class="linkedin" target="_blank"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
                <div class="footer-section">
                    <h4>Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                        <li><a href="admin.html">Admin</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Categories</h4>
                    <ul class="footer-links">
                        <li><a href="blogs.html?cat=Tech">Technology</a></li>
                        <li><a href="blogs.html?cat=Life">Lifestyle</a></li>
                        <li><a href="blogs.html?cat=Self-Improvement">Self-Improvement</a></li>
                        <li><a href="blogs.html?cat=Food">Food</a></li>
                        <li><a href="blogs.html?cat=Travel">Travel</a></li>
                        <li><a href="blogs.html?cat=Health">Health &amp; Fitness</a></li>
                        <li><a href="blogs.html?cat=Finance">Finance</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Newsletter</h4>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">Get latest updates in your inbox.</p>
                    <div style="display: flex; gap: 0.5rem;">
                        <input type="email" placeholder="Your email..." class="newsletter-input">
                        <button class="btn btn-primary" style="padding: 0.5rem 1rem; white-space: nowrap;">Join</button>
                    </div>
                </div>
            </div>
            <div class="copyright">
                &copy; 2026 BlogSphere. Designed for excellence.
            </div>
        `;
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return {
        renderHeader,
        renderFooter,
        formatDate
    };
})();
