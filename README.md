# VHP Media — vhphuoc.shop

Trang chủ tập hợp các dự án miễn phí của VH Phước. React + Vite + TypeScript + Tailwind, 100% tĩnh.

```bash
npm install
npm run dev     # phát triển
npm run build   # build vào dist/
npm run lint
```

Nội dung mặc định nằm trong `src/lib/content.ts`; phiên bản trong `src/version.ts`.

## Firebase (trang Quản trị `#/quan-tri`)

- Nội dung trang lưu ở Firestore, document `site/content`. Khách chỉ đọc; lỗi mạng hoặc chưa cấu hình thì dùng nội dung mặc định.
- Config chỉ lấy từ biến môi trường `VITE_FIREBASE_*` (Vercel env vars, hoặc `.env.local` git-ignored — xem `.env.example`).
- Đăng nhập: tên `phuocvh` → Firebase Auth Email/Password `phuocvh@vhphuoc.shop`. Tài khoản do chủ sở hữu tạo trong Firebase console.
- `firestore.rules`: đọc công khai, chỉ admin được ghi. Chủ sở hữu tự duyệt và đăng trong Firebase console.

## Sơ đồ dự án riêng (`#/so-do`)

- Chỉ tài khoản quản trị (`phuocvh`) xem được; trang không có link từ trang chủ và gắn `noindex`.
- Dữ liệu sơ đồ (link quản trị, repo) chỉ nằm ở Firestore `private/projectMap`, không có trong bundle công khai. Rules chỉ cho admin đọc/ghi.
- Lần đầu: đăng nhập, bấm "Nhập JSON" hoặc "Tạo từ danh sách trang chủ", rồi Lưu.

Chạy thử với emulator (cần Java 21+):

```bash
npx firebase emulators:start --only auth,firestore --project demo-vhp-media
VITE_FIREBASE_EMULATOR=1 npx vite build --outDir dist-emu && npx vite preview --outDir dist-emu
```

© 2026 VH Phước. Mọi nội dung thuộc về VH Phước.
