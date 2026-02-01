
let totalFeedback = 0;

let seriousComplaints = 0;   
let mediumComplaints = 0;    
let lightComplaints = 0;     

let improvementSuggestions = 0;
let positiveFeedbacks = 0;


while (true) {
    let hasFeedback = prompt(
        "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)"
    );

    if (hasFeedback === null || hasFeedback.toLowerCase() === "không") {
        
        break;
    }

    if (hasFeedback.toLowerCase() !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    
    let readerName = "";
    while (readerName.trim() === "") {
        readerName = prompt("Nhập tên bạn đọc (không được để trống):");
    }

    let readerCard = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

    let type = parseInt(prompt(
        "Nhập loại phản hồi:\n" +
        "1 = Phàn nàn / Khiếu nại\n" +
        "2 = Đề xuất cải thiện\n" +
        "3 = Phản hồi tích cực / Khen ngợi"
    ));

    let severity = null;
    if (type === 1) {
        severity = parseInt(prompt(
            "Nhập mức độ nghiêm trọng:\n" +
            "1 = Nhẹ\n2 = Trung bình\n3 = Nghiêm trọng"
        ));
    }

    let content = prompt("Nhập nội dung ngắn gọn (tham khảo):");

    totalFeedback++;

 
    if (type === 1 && severity === 3) {
        seriousComplaints++;
        console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    }
    else if (type === 1 && severity === 2) {
        mediumComplaints++;
        console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    }
    else if (type === 1 && severity === 1) {
        lightComplaints++;
        console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    }
    else if (type === 2) {
        improvementSuggestions++;
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
    }
    else if (type === 3) {
        positiveFeedbacks++;
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
    }
    else {
        console.log("→ Thông tin phản hồi không hợp lệ");
    }
}


console.log("===== BÁO CÁO KẾT THÚC CA =====");
console.log("Tổng số phản hồi/khiếu nại đã xử lý:", totalFeedback);
console.log("Số khiếu nại nghiêm trọng (mức 3):", seriousComplaints);
console.log("Số khiếu nại trung bình (mức 2):", mediumComplaints);
console.log("Số khiếu nại nhẹ (mức 1):", lightComplaints);
console.log("Số đề xuất cải thiện:", improvementSuggestions);
console.log("Số phản hồi tích cực:", positiveFeedbacks);
