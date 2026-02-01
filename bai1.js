
let soLuotMuon = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

let tongLuotMuon = 0;

for (let i = 1; i <= soLuotMuon; i++) {
    alert("Nhập thông tin cho lượt mượn thứ " + i);

    let tenNguoiMuon = prompt("Tên người mượn:");
    let tenSach = prompt("Tên sách:");
    let soNgayMuon = parseInt(prompt("Số ngày mượn (1 - 30):"));

    if (soNgayMuon > 14) {
        console.log(
            `Lượt ${i}: ${tenNguoiMuon} mượn "${tenSach}" (${soNgayMuon} ngày)`
        );
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log(
            `Lượt ${i}: ${tenNguoiMuon} mượn "${tenSach}" (${soNgayMuon} ngày)`
        );
        console.log("Mượn thành công");
    }

    tongLuotMuon++;
}

// In thống kê cuối ngày
console.log("----- THỐNG KÊ CUỐI NGÀY -----");
console.log("Tổng số lượt mượn:", tongLuotMuon);