const handleTinhThue = () => {
    const hoTen = document.getElementById('hoTen3').value;
    const tongThuNhap = document.getElementById('tongThuNhap').value * 1;
    const nguoiPhuThuoc = document.getElementById('nguoiPhuThuoc').value * 1;

    let chiuThue = thuNhapChiuThue(tongThuNhap, nguoiPhuThuoc)

    // bớt số 0 cho dễ nhập liệu
    chiuThue /= 1000000;

    if (chiuThue <= 60) {
        thue = chiuThue * 0.05;
    } else if (60 < chiuThue && chiuThue <= 120) {
        thue = chiuThue * 0.1;
    } else if (120 < chiuThue && chiuThue <= 210) {
        thue = chiuThue * 0.15;
    } else if (210 < chiuThue && chiuThue <= 384) {
        thue = chiuThue * 0.2;
    } else if (384 < chiuThue && chiuThue <= 624) {
        thue = chiuThue * 0.25;
    } else if (624 < chiuThue && chiuThue <= 960) {
        thue = chiuThue * 0.3;
    } else if (960 < chiuThue) {
        thue = chiuThue * 0.35;
    }

    // thêm lại hàng triệu cho thuế
    thue *= 1000000;

    document.getElementById('result3').innerHTML = `👉Họ tên: ${hoTen}; Tiền thuế thu nhập cá nhân: ${thue.toLocaleString('vi-VN')} VND`

    function thuNhapChiuThue(tongThuNhap, nguoiPhuThuoc) {
        let thuNhapChiuThue = tongThuNhap - 4000000 - nguoiPhuThuoc * 1600000;
        return thuNhapChiuThue;
    }
}