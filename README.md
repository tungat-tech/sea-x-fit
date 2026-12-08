# Sea X Fit

Starter cho app tập luyện. Mã nguồn trong `web/` build ra `dist/` để dùng chung cho ChatGPT Sites và Capacitor. Màn hình nhật ký mẫu lưu dữ liệu trên từng trình duyệt hoặc bản cài ứng dụng bằng localStorage.

## Web và ChatGPT Sites

Yêu cầu Node.js 22+. Chạy từ thư mục gốc:

```sh
npm ci
npm run build
```

Mở `dist/` với một HTTP server để chạy thử. Khi đăng ký Site, điền `project_id` của Site vào `.openai/hosting.json`, giữ `static.directory` là `dist`, rồi dùng quy trình đồng bộ nguồn và triển khai của ChatGPT Sites. Bản web là static và dùng đường dẫn asset tương đối.

## Android APK

Cài Android Studio, JDK 21 và Android SDK Platform 36. Project hỗ trợ thiết bị từ Android 7 (API 24).

```sh
npm ci
npm run android:sync
npm run android:open
```

Trong Android Studio, chọn **Build APK(s)**. Có thể build từ thư mục `android/` bằng `./gradlew :app:assembleDebug` trên macOS/Linux hoặc `.\gradlew.bat :app:assembleDebug` trên Windows. APK debug ở `android/app/build/outputs/apk/debug/app-debug.apk`.

Trên GitHub, vào **Actions → Build Android APK → Run workflow**. Khi chạy thành công, tải artifact `sea-x-fit-debug`. Debug APK dùng để cài thử. Bản release cần cấu hình ký riêng.

## iOS

Trên macOS có Xcode, chạy `npm ci`, `npm run build`, `npx cap add ios` (một lần), `npm run ios:sync` và `npx cap open ios`. Thiết lập signing trong Xcode để xuất bản cài iOS.
