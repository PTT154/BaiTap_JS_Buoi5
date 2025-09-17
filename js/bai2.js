function handleTinhTienDien() {
    hoTen = document.getElementById('hoTen2').value;
    kw = document.getElementById('kw').value * 1;

    let tongTien = 0;
    if (0 <= kw && kw <= 50) {
        tongTien = kw * 500;
    } else if (50 < kw && kw <= 100) {
        tongTien = 50 * 500 + (kw - 50) * 650;
    } else if (100 < kw && kw <= 200) {
        tongTien = 50 * 500 + 50 * 650 + (kw - 100) * 850;
    } else if (200 < kw && kw <= 350) {
        tongTien = 50 * 500 + 50 * 650 + 100 * 850 + (kw - 200) * 1100;
    } else if (kw > 350) {
        tongTien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (kw - 350) * 1300;
    } else {
        alert('Số liệu không hợp lệ! Vui lòng nhập lại')
    }

    document.getElementById('result2').innerHTML = `👉Họ tên: ${hoTen}; Tiền điện: ${tongTien.toLocaleString('vi-VN')} VND`
}