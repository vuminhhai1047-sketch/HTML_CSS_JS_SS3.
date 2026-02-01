
let extend = prompt("Có yêu cầu gia hạn mới không?");
let extendMany = prompt("Có bao nhiêu lần gia hạn: ");

let extendSuccess = 0;
let extendNoSuccess = 0;

if (extend === "không") {
    alert("Kết thúc chương trình");
} else if (extend === "có") {

    for (let i = 1 ; i <= extendMany ; i++ ) {

    alert("Nhập thông tin gia hạn thứ ", +i );
            
    let borrowName = prompt("Tên người đọc mượn: ");
    let bookName = prompt("Tên của sách: ");
    let borrowCurrently = +prompt("Số ngày đã mượn hiện tại ( số nguyên >= 1): ");
    let extendDay = +prompt("Số ngày muốn gia hạn ( số nguyên >= 1):");

    while (borrowCurrently < 1 ) {
        alert("Yêu cầu nhập lại cho đến khi đúng");
        borrowCurrently = +prompt("Hãy nhập lại cho đến khi đúng: ");
    } 

     while (extendDay < 1 ) {
        alert("Yêu cầu nhập lại cho đến khi đúng");
        extendDay = +prompt("Hãy nhập lại cho đến khi đúng: ");
    }

    if (borrowCurrently + extendDay > 60 ) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        extendNoSuccess++;
    } else if (borrowCurrently > 45 ) {
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        extendNoSuccess++;
    } else if (borrowCurrently + extendcosDay <= 30 ){
        console.log("Gia hạn thành công");
        extendSuccess++;
    }
    }

}

console.log("-----THỐNG KÊ CUỐI NGÀY-----");
console.log("SỐ lần gia hạn thành công: " , extendSuccess);
console.log("Số lầ gia hạn không thành công: " , extendNoSuccess);




