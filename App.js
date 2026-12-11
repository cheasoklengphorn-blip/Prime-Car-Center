// បង្ហាញឈ្មោះអ្នកប្រើប្រាស់បើបាន Login រួច
document.addEventListener('DOMContentLoaded', () => {
    const authContainer = document.querySelector('.auth-actions');
    const savedUser = localStorage.getItem('dashiq_user');

    if (authContainer && savedUser) {
        const user = JSON.parse(savedUser);
        authContainer.innerHTML = `
            <span style="font-size:13px;font-weight:600;color:#0F172A;">
                <i class="fa-regular fa-user"></i> ${user.fullName || user.email}
            </span>
            <button class="btn-login" onclick="logoutUser()">Log Out</button>
        `;
    }

    // ភ្ជាប់ Topbar Search ទៅកាន់ Listing
    const topInput = document.getElementById('topSearchInput');
    if (topInput) {
        topInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                window.location.href = `/listing?q=${encodeURIComponent(topInput.value.trim())}`;
            }
        });
    }
});

function logoutUser() {
    localStorage.removeItem('dashiq_user');
    window.location.reload();
}