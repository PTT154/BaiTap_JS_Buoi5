// chuyển tab
function showTab(tab) {
    for (let i = 1; i <= 4; i++) {
        document.getElementById('tab' + i).classList.add('hidden');
    }
    document.getElementById('tab' + tab).classList.remove('hidden');
}

// chuyển màu nền khi click các tab
document.querySelectorAll('.sidebar-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active-btn'));
        this.classList.add('active-btn');
    });
});
