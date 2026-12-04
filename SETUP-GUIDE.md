# Hướng dẫn kết nối nhận đơn hàng & Newsletter — LUXORA JEWELRY

Website đã tích hợp sẵn **Checkout Modal** và **Newsletter** trong `script.js` để gửi dữ liệu đồng thời (hoặc riêng lẻ) về **Google Sheets** và **Email (Web3Forms)**.

---

## Phần A: Kết nối Google Sheets (Lưu đơn vào bảng tính)

1. Tạo một bảng tính mới tại [sheets.google.com](https://sheets.google.com) (đặt tên tùy ý, ví dụ `LUXORA Orders`).
2. Trên thanh menu chọn **Extensions (Tiện ích mở rộng) → Apps Script**.
3. Xóa code mẫu và dán toàn bộ đoạn code sau:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.recordType === "newsletter") {
      var subSheet = ss.getSheetByName("Newsletter") || ss.insertSheet("Newsletter");
      if (subSheet.getLastRow() === 0) {
        subSheet.appendRow(["Thời gian", "Email", "Nguồn"]);
      }
      subSheet.appendRow([data.timestamp || "", data.email || "", data.source || ""]);
    } else {
      var orderSheet = ss.getSheetByName("Orders") || ss.insertSheet("Orders");
      if (orderSheet.getLastRow() === 0) {
        orderSheet.appendRow([
          "Mã đơn",
          "Thời gian",
          "Họ tên",
          "Số điện thoại",
          "Email",
          "Địa chỉ",
          "Gói quà",
          "Ghi chú",
          "Sản phẩm",
          "Tạm tính",
          "Phí vận chuyển",
          "Tổng cộng"
        ]);
      }
      orderSheet.appendRow([
        data.orderCode || "",
        data.timestamp || "",
        data.customerName || "",
        "'" + (data.phone || ""),
        data.email || "",
        data.address || "",
        data.giftWrap || "",
        data.note || "",
        data.itemsText || "",
        data.subtotal || 0,
        data.shippingFee || 0,
        data.grandTotal || 0
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Bấm **Save (Ctrl + S)**, sau đó chọn **Deploy → New deployment**.
5. Ở mục *Select type* (biểu tượng bánh răng), chọn **Web app**:
   - **Execute as:** `Me` (Tài khoản của bạn)
   - **Who has access:** `Anyone` (Bất kỳ ai)
6. Bấm **Deploy** → **Authorize access** (chọn tài khoản Google → *Advanced* → *Go to ... (unsafe)* → *Allow* nếu là script cá nhân).
7. Copy đường dẫn **Web app URL** (có dạng `https://script.google.com/macros/s/.../exec`).
8. Mở `script.js`, dán vào dòng `googleSheetsWebAppUrl`:

```javascript
const INTEGRATION_CONFIG = {
  googleSheetsWebAppUrl: "https://script.google.com/macros/s/.../exec",
  web3FormsAccessKey: ""
};
```

> Lưu ý: Mỗi lần sửa lại code trong Apps Script, bạn cần **Deploy → Manage deployments → Edit → New version** để URL cập nhật bản mới.

---

## Phần B: Kết nối Web3Forms (Gửi thông báo về Gmail / Email)

1. Truy cập [https://web3forms.com](https://web3forms.com).
2. Nhập địa chỉ **Email của bạn** (nơi muốn nhận thông báo đơn hàng & đăng ký bản tin) rồi bấm **Create Access Key**.
3. Mở hộp thư Email để lấy **Access Key** (dạng chuỗi UUID).
4. Mở `script.js`, dán vào dòng `web3FormsAccessKey`:

```javascript
const INTEGRATION_CONFIG = {
  googleSheetsWebAppUrl: "https://script.google.com/macros/s/.../exec",
  web3FormsAccessKey: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
};
```

5. Lưu file và thử thêm sản phẩm vào giỏ → bấm **Tiến hành đặt hàng** → điền form và gửi thử. Đơn hàng sẽ tự động ghi vào tab **Orders** trên Google Sheets đồng thời gửi chi tiết về Email của bạn.
