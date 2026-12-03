# 🏹 Arrow Escape - Escape Puzzle Game (Android & iOS Production Ready)

Game giải đố vượt ngục mũi tên đa nền tảng (**Android**, **iOS** và **Web Mobile**), được thiết kế đồ hoạ 3D mượt mà, tích hợp trọn vẹn plugin native và hoàn thiện 100% cho cả hệ điều hành Android và iOS:

1. **Language Selection Screen** (Màn chọn ngôn ngữ: Tiếng Việt, English, French, Spanish, German, Korean, Italian, Indonesian, Hindi, Japanese).
2. **Main Menu Screen** (Trang chủ menu: Logo 3D ARROW ESCAPE, Nút VIP Crown, Cài đặt Gear, Cửa hàng vật phẩm, 3 thẻ chức năng 3D: **Game**, **Challenge**, **Daily**).
3. **Map Screen** (Bản đồ 100 màn chơi đường cong uốn lượn trên nền gạch đá & bờ cát, bong bóng bóng loáng, nút xanh lá "Play (Level X)").
4. **Challenge Screen** (Chế độ thử thách với các tab: **Easy**, **Medium**, **Hard**, thẻ màn chơi có biểu tượng `?` và huy hiệu cánh sao khi hoàn thành).
5. **Game Arena Screen** (Màn chơi câu đố: Hiển thị Level, 3 Trái tim ❤️❤️❤️, Hộp tường đen & các mũi tên thẳng, mũi tên uốn góc/bent arrows, chướng ngại vật gương xoay và tường nứt vỡ. Cơ chế va chạm & thoát ra. 4 công cụ bổ trợ ở dưới đáy: Gợi ý 💡, Cục tẩy 🧼, Đũa thần 🪄, Thước kẻ laser 📏).

---

## 🚀 Tính Năng Native Android & iOS Đã Hoàn Thiện

- 📱 **Bộ Icon 3D Độc Quyền**:
  - **Android**: Đầy đủ icon launcher vuông, tròn (`ic_launcher_round`), và adaptive vector foreground (`ic_launcher_foreground`) cho tất cả các mật độ phân giải (`mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, `xxxhdpi`).
  - **iOS**: Bộ `AppIcon-512@2x.png` chuẩn 1024x1024 Retina cho App Store và màn hình chính iPhone / iPad.
  - **Web / PWA**: Favicon, Apple Touch Icon, icons 192x192 & 512x512.
- 🎨 **Màn Hình Khởi Động (Splash Screen)**:
  - Tích hợp ảnh Splash 3D chủ đề "Arrow Escape" rực rỡ với hiệu ứng ánh sáng vàng ấm `#FBF6EB`.
  - Android: Bộ splash drawable đầy đủ cho cả chế độ đứng (`drawable-port-*`) và xoay ngang (`drawable-land-*`).
  - iOS: Asset splash phổ quát 2732x2732 cho toàn bộ các dòng iPhone và iPad.
- 📳 **Rung Phản Hồi Xúc Giác Native (Haptics Engine)**:
  - Tích hợp `@capacitor/haptics`:
    - Chạm nút / mũi tên: Rung nhẹ `ImpactStyle.Light`.
    - Mũi tên thoát an toàn: Rung vừa `ImpactStyle.Medium`.
    - Mũi tên va chạm / Chặn đường: Rung cảnh báo `NotificationType.Error`.
    - Phá vỡ cổng / chướng ngại vật: Rung mạnh `ImpactStyle.Heavy`.
    - Chiến thắng / Vượt màn: Nhịp rung vinh quang `NotificationType.Success`.
    - Hỗ trợ cả Taptic Engine trên iPhone và mô tơ rung chuẩn trên Android.
- 🔙 **Xử Lý Nút Back Phần Cứng (Android Hardware Back Button)**:
  - Tích hợp `@capacitor/app`:
    - Khi đang mở Modal (Shop, Settings, VIP, Daily, Victory): Nhấn Back sẽ đóng Modal.
    - Khi đang ở Game Arena: Nhấn Back sẽ quay về Bản đồ Map hoặc Màn Thử Thách.
    - Khi đang ở Map / Challenge / Language: Nhấn Back sẽ quay về Menu chính.
    - Khi đang ở Menu chính: Nhấn Back sẽ thoát ứng dụng.
- 🔒 **Khóa Chiều Xoay Màn Hình (Portrait Lock)**:
  - Khóa chiều dọc cho trải nghiệm giải đố tối ưu trên cả Android (`android:screenOrientation="portrait"` + `@capacitor/screen-orientation`) và iOS (`UIInterfaceOrientationPortrait` trong `Info.plist`).
- 🔋 **Tối Ưu Thanh Trạng Thái (Status Bar)**:
  - Tự động cấu hình `@capacitor/status-bar` với theme màu kem `#FBF6EB`, icon tối màu và không che phủ giao diện game.
- 📐 **Safe Area Insets Chuẩn Xác (Tai thỏ, Dynamic Island, Vùng phím điều hướng)**:
  - Sử dụng `env(safe-area-inset-top)` và `env(safe-area-inset-bottom)` trên tất cả các màn hình, đảm bảo không bị che khuất nút chức năng trên iPhone 12/13/14/15/16 và các dòng máy Android tràn viền.
- 🔊 **Tự Động Mở Khóa Âm Thanh Trên iOS (WebAudio Auto-Unlock)**:
  - Tự động bắt sự kiện tương tác đầu tiên trên màn hình cảm ứng để kích hoạt AudioContext, khắc phục triệt để lỗi không có tiếng trên WebKit / iOS.

---

## 📱 Cài Đặt & Chạy Ứng Dụng

### 1. Chạy trên trình duyệt (Web / Mobile Simulator)
```bash
npm install
npm run dev
```
Truy cập: `http://localhost:5173/`

### 2. Xuất và chạy trên Android (Android Studio / File APK)
- File APK đã được biên dịch sẵn tại thư mục gốc: [ArrowEscape.apk](file:///c:/work/ArrowsOutEscapePuzzle/ArrowEscape.apk) (Bạn có thể copy trực tiếp vào điện thoại Android để cài đặt ngay).
- Để tự build lại APK debug mới nhất:
```bash
npm run build:apk
```
- Để mở dự án trong Android Studio:
```bash
npx cap open android
```

### 3. Xuất và chạy trên iOS (iPhone / iPad qua Xcode trên macOS)
```bash
npm run build
npx cap sync
npx cap open ios
```
*Lệnh trên sẽ mở Xcode với workspace `ios/App/App.xcworkspace`. Các plugin native (`CapacitorApp`, `CapacitorHaptics`, `CapacitorScreenOrientation`, `CapacitorSplashScreen`, `CapacitorStatusBar`) đã được đồng bộ qua Swift Package Manager (SPM) trong file `Package.swift`.*

---

## 🎮 Chi Tiết 4 Công Cụ Bổ Trợ (Boosters)
- 💡 **Gợi ý (Hint)**: Tự động phân tích toàn bộ màn chơi và nhấp nháy phát sáng mũi tên an toàn có thể thoát ngay lập tức.
- 🧼 **Cục tẩy (Eraser)**: Kích hoạt chế độ tẩy xóa. Người chơi chạm vào bất kỳ mũi tên chắn đường nào để xoá nó khỏi bàn cờ.
- 🪄 **Đũa thần (Magic Wand)**: Tự động đưa một mũi tên bay xuyên vật cản thoát ngay ra ngoài màn hình một cách kỳ diệu.
- 📏 **Thước kẻ (Laser Ruler)**: Kích hoạt tia laser định hướng quỹ đạo cho toàn bộ mũi tên (Tia màu xanh = đường thoát an toàn, Tia màu đỏ = bị tường hoặc mũi tên khác chặn).

---

## 🧠 Công Nghệ & Thuật Toán Solvability
- **Engine Vật Lý & Va Chạm**: Hệ thống raycasting và kiểm tra giao điểm đoạn thẳng (`linesIntersect`), sweep collision cho cả mũi tên thẳng, mũi tên gấp khúc, cổng xoay đổi hướng và tường nứt vỡ.
- **100 Màn Chơi Chính (Map)**: 100% các màn đều được kiểm định bằng bộ test giải thuật tự động, đảm bảo có nước đi ban đầu và hoàn toàn giải được.
- **30 Màn Chơi Thử Thách (Challenge)**: Chia thành 3 cấp độ Easy, Medium, Hard với mật độ mũi tên và độ phức tạp cao hơn.
- **Màn Hàng Ngày (Daily Puzzle)**: Sinh câu đố ngẫu nhiên theo từng ngày dương lịch.
