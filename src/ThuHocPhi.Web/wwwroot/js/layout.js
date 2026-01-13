document.addEventListener('DOMContentLoaded', function () {
    // --- 1. XỬ LÝ THEME (SÁNG/TỐI) ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlEl = document.documentElement;

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        htmlEl.setAttribute('data-theme', 'dark');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (htmlEl.getAttribute('data-theme') !== 'dark') {
                htmlEl.setAttribute('data-theme', 'dark');
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                htmlEl.removeAttribute('data-theme');
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // --- 2. XỬ LÝ SIDEBAR & SUBMENU ---
    const subToggles = document.querySelectorAll('.sub-toggle');
    subToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const parent = this.parentElement;
            parent.classList.toggle('open');
            
            // Xử lý mũi tên xoay
            const arrow = this.querySelector('.arrow');
            if (arrow) {
                arrow.style.transform = parent.classList.contains('open') ? 'rotate(90deg)' : 'rotate(0deg)';
            }
        });
    });

    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.app-sidebar');
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed'); // Bạn có thể thêm CSS .collapsed để thu nhỏ sidebar
        });
    }

    // --- 3. XỬ LÝ AUTH & TOKEN (LOGIC CỦA BẠN) ---
    const token = localStorage.getItem("thuhocphi_token");
    const loginBtnContainer = document.querySelector(".nav-login");
    const logoutBtn = document.querySelector(".nav-logout");
    const dateEl = document.getElementById("today-date");
    const bodyEl = document.body;

    // Hiển thị ngày tháng (Cập nhật sang định dạng dài cho sang)
    if (dateEl) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('vi-VN', options);
    }

    // Logic ẩn hiện dựa trên Auth
    if (bodyEl.classList.contains("auth-page")) {
        // Trang đăng nhập/đăng ký thì ẩn các nút không cần thiết
        if (logoutBtn) logoutBtn.classList.add("hidden");
        if (loginBtnContainer) loginBtnContainer.classList.add("hidden");
    } else if (token) {
        // Đã đăng nhập
        if (loginBtnContainer) loginBtnContainer.classList.add("hidden");
        if (logoutBtn) {
            logoutBtn.classList.remove("hidden");
            logoutBtn.onclick = () => {
                localStorage.removeItem("thuhocphi_token");
                document.cookie = "thuhocphi_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
                window.location.href = "/";
            };
        }
    } else {
        // Chưa đăng nhập
        if (logoutBtn) logoutBtn.classList.add("hidden");
        if (loginBtnContainer) loginBtnContainer.classList.remove("hidden");
    }
});