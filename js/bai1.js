document.getElementById('btnKetQua').onclick = function () {
    const diemChuan = document.getElementById('diemChuan').value * 1;
    const khuVuc = document.getElementById('khuVuc').value;
    const doiTuong = document.getElementById('doiTuong').value;
    const diemMon1 = document.getElementById('diemMon1').value * 1;
    const diemMon2 = document.getElementById('diemMon2').value * 1;
    const diemMon3 = document.getElementById('diemMon3').value * 1;

    // Kiểm tra chọn khu vực
    if (!khuVuc) {
        document.getElementById('result1').innerHTML = "📍 Vui lòng chọn khu vực!";
        return;
    }

    if (!doiTuong) {
        document.getElementById('result1').innerHTML = "👤 Vui lòng chọn đối tượng!";
        return;
    }

    // Kiểm tra điều kiện nhập điểm
    if (
        diemMon1 < 0 || diemMon1 > 10 ||
        diemMon2 < 0 || diemMon2 > 10 ||
        diemMon3 < 0 || diemMon3 > 10
    ) {
        document.getElementById('result1').innerHTML = "❌ Điểm từng môn phải trong đoạn 0 đến 10!";
        return;
    }
    if (diemChuan < 0 || diemChuan > 30) {
        document.getElementById('result1').innerHTML = "❌ Điểm chuẩn phải nằm trong đoạn 0 đến 30!";
        return;
    }

    const tongDiem = diemTongKet(diemMon1, diemMon2, diemMon3, khuVuc, doiTuong);
    if (diemMon1 == 0 || diemMon2 == 0 || diemMon3 == 0) {
        document.getElementById('result1').innerHTML = `👉Bạn đã rớt. Do có điểm nhỏ hơn hoặc bằng 0`
    } else if (kiemTraTrungTuyen(diemChuan, diemMon1, diemMon2, diemMon3, khuVuc, doiTuong)) {
        document.getElementById('result1').innerHTML = `👉Bạn đã đậu. Tổng điểm: ${tongDiem}`
    } else {
        document.getElementById('result1').innerHTML = `👉Bạn đã rớt. Tổng điểm: ${tongDiem}`
    }
}

function diemUuTien(khuVuc, doiTuong) {
    let tongDiemUT = 0;
    switch (khuVuc) {
        case "A":
            tongDiemUT += 2;
            break;
        case "B":
            tongDiemUT += 1;
            break;
        case "C":
            tongDiemUT += 0.5;
            break;
        case "X":
            tongDiemUT += 0;
            break;
    }

    switch (doiTuong) {
        case "1":
            tongDiemUT += 2.5;
            break;
        case "2":
            tongDiemUT += 1.5;
            break;
        case "3":
            tongDiemUT += 1;
            break;
        case "0":
            tongDiemUT += 0;
            break;
    }

    return tongDiemUT
}

function diemTongKet(diemMon1, diemMon2, diemMon3, khuVuc, doiTuong) {
    let tong = diemMon1 + diemMon2 + diemMon3 + diemUuTien(khuVuc, doiTuong);
    return tong;
}

function kiemTraTrungTuyen(diemChuan, diemMon1, diemMon2, diemMon3, khuVuc, doiTuong) {
    if (diemTongKet(diemMon1, diemMon2, diemMon3, khuVuc, doiTuong) >= diemChuan) {
        return true;
    }
    return false;
}