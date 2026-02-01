let returnBook = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));

let totalReturn = 0;
let borrowReturn = 0;

for (let i = 1 ; i <= returnBook ; i++ ){

    alert("Nhập thông tin lượt trả thứ" + i );

    let returnName = prompt("Hãy nhập tên người trả: ");
    let bookName = prompt("Hãy nhập tên sách: ");
    let borrowDay = +prompt("Số ngày đã mượn thực tế (người dùng nhập số nguyên từ 1 trở lên): ");
    

    while (borrowDay < 1 ) {
        alert("Yêu cầu nhập lại cho đến khi đúng");
        borrowDay = +prompt("Hãy nhập lại cho đến khi đúng: ");
    }

    if (borrowDay <= 14 ) {
        console.log(`Lượt ${i} : ${returnName} "${bookName}" (${borrowDay}) ngày `);
        console.log("Trả đúng hạn");
    } else if (borrowDay >= 15 && borrowDay <= 21 ){
        console.log(`Lượt ${i} : ${returnName} "${bookName}" (${borrowDay}) ngày `);
        console.log("Trả muộn nhẹ , Phạt nhắc nhở");
        borrowReturn++;
    } else if (borrowDay > 21 ) {
        console.log(`Lượt ${i} : ${returnName} "${bookName}" (${borrowDay}) ngày `);
        console.log("Quá hạn nghiêm trọng , Cần ghi biên bản phạt");
        borrowReturn++;
    } 

    totalReturn++;
}


console.log("-----THỐNG KÊ CUỐI NGÀY-----");
console.log("Tổng số lượt trả: ", totalReturn);
console.log("Tổng số lượt trả muộn (> 15) : " , borrowReturn);



