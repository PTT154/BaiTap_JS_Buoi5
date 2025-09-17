function handleLoaiKhachHangChange() {
    const loaiKH = document.getElementById('loaiKhachHang').value;
    const soKetNoi = document.getElementById('soKetNoi');
    if (loaiKH === 'doanhNghiep') {
        soKetNoi.classList.remove('hidden');
    } else {
        soKetNoi.classList.add('hidden');
    }
}

function handleTinhTienCap() {
    const loaiKH = document.getElementById('loaiKhachHang').value;
    const maKH = document.getElementById('maKhachHang').value;
    const soKenhCaoCap = document.getElementById('soKenhCaoCap').value * 1;
    const soKetNoi = document.getElementById('soKetNoi').value * 1;

    let tienCap = 0;
    if (loaiKH === 'nhaDan') {
        tienCap = 4.5 + 20.5 + soKenhCaoCap * 7.5
    } else if (loaiKH === 'doanhNghiep') {
        tienCap = 15 + 75 + soKenhCaoCap * 50 + soKetNoi * 5
    } else {
        alert("Vui lòng chọn loại khách hàng");
        return;
    }

    document.getElementById('result4').innerHTML =
        `👉Mã khách hàng: ${maKH}; Tiền cáp: ${tienCap.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}`;
}