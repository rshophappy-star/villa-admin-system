// Admin Login System dengan Netlify Functions
class AdminAuth {
    constructor() {
        this.init();
    }

    init() {
        if (window.location.pathname.includes('login.html')) {
            this.initLogin();
        } else if (window.location.pathname.includes('dashboard.html')) {
            this.initDashboard();
        }
    }

    async initLogin() {
        const loginForm = document.getElementById('loginForm');
        const messageDiv = document.getElementById('loginMessage');

        if (loginForm) {
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                
                try {
                    const response = await fetch('/admin/api/login', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ username, password })
                    });
                    
                    const result = await response.json();
                    
                    if (result.success) {
                        this.showMessage('Login berhasil! Mengalihkan...', 'success');
                        setTimeout(() => {
                            window.location.href = result.redirect;
                        }, 1500);
                    } else {
                        this.showMessage(result.message, 'error');
                    }
                } catch (error) {
                    console.error('Login error:', error);
                    this.showMessage('Terjadi kesalahan. Coba lagi.', 'error');
                }
            });
        }
    }

    showMessage(message, type) {
        const messageDiv = document.getElementById('loginMessage');
        if (messageDiv) {
            messageDiv.textContent = message;
            messageDiv.className = `message ${type}`;
            messageDiv.style.display = 'block';
            
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 3000);
        }
    }

    async initDashboard() {
        this.initLogout();
        this.initNavigation();
        this.initMenuToggle();
    }

    async initLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', async () => {
                try {
                    await fetch('/admin/api/logout');
                    window.location.href = '/admin/login.html';
                } catch (error) {
                    console.error('Logout error:', error);
                    window.location.href = '/admin/login.html';
                }
            });
        }
    }

    initNavigation() {
        const navLinks = document.querySelectorAll('.sidebar-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                const pageId = link.getAttribute('data-page');
                this.showPage(pageId);
            });
        });
    }

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            
            const pageTitle = document.querySelector('.main-content h1');
            if (pageTitle) {
                const titles = {
                    'dashboard': 'Dashboard Admin',
                    'content': 'Kelola Konten',
                    'users': 'Kelola Pengguna',
                    'settings': 'Pengaturan Sistem'
                };
                pageTitle.textContent = titles[pageId] || 'Dashboard Admin';
            }
        }
    }

    initMenuToggle() {
        const menuToggle = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        
        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const adminAuth = new AdminAuth();
});