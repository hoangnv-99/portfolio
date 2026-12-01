# NGUYỄN VŨ HOÀNG
## FULLSTACK DEVELOPER

📞 0964.499.158 · 🎂 1999 · ✉️ ngvhoang6886@gmail.com · 📍 Hà Nội
🛠️ TypeScript, NestJS, Next.js, ReactJS, PHP/Laravel, Swoole, PostgreSQL, MySQL, Redis, Docker

---

### MỤC TIÊU

Fullstack Developer với hơn 4 năm kinh nghiệm và hơn 1,5 năm ở vai trò Project Manager / Product Owner theo mô hình Agile/Scrum. Kết hợp lập trình thực tế (Laravel, Swoole, ReactJS, Next.js, NestJS) với phân tích yêu cầu, quản lý scope và backlog, điều phối sprint (planning, daily, review, retrospective) và đội ngũ. Đã dẫn dắt đội 6 người xây dựng các hệ thống cổng thông tin du lịch hiệu năng cao, cùng các dự án bất động sản và truyền thông; làm cầu nối giữa stakeholder với đội phát triển để kiểm soát scope, bàn giao sản phẩm chất lượng, đúng tiến độ.

**Mục tiêu:** Tìm cơ hội ở vị trí Fullstack Developer hoặc Project Manager / Product Owner.

### KINH NGHIỆM LÀM VIỆC

**03/2026 – 11/2026 · DEVELOPER + PRODUCT OWNER**
**CÔNG TY CỔ PHẦN CÔNG NGHỆ & TRUYỀN THÔNG DIGITAL SPACE**
*Product Owner (40%)*
- Thu thập, phân tích yêu cầu nghiệp vụ và chốt scope với stakeholder cho 2 sản phẩm: Nhadat247 (sàn bất động sản hơn 60.000 tin đăng) và NetFoto (hệ thống ảnh sự kiện ~100.000 ảnh mỗi sự kiện).
- Vận hành Scrum với sprint 2 tuần cho cả hai dự án: sprint planning, daily stand-up, sprint review demo cho stakeholder và retrospective để cải tiến quy trình sau mỗi sprint.
- Quản lý quy trình Agile trên Lark Base: Product Backlog, Product Roadmap và Epic; theo dõi sprint qua Active Sprint, Kanban và Sprint Gantt; dashboard tổng quan, goals tracker và automation tự cập nhật dữ liệu, độ ưu tiên.
- Viết user story kèm acceptance criteria, chia nhỏ thành task phát triển + kiểm thử, ước lượng story point theo thang Fibonacci; lập kế hoạch sprint dựa trên capacity của từng developer.
- Định hình các luồng sản phẩm cốt lõi và bàn giao dần theo từng sprint: tin đăng xác thực, ví điện tử và thanh toán VietQR, kiểm duyệt ảnh tự động (Nhadat247); tìm ảnh bằng selfie, gói dịch vụ và thanh toán SePay (NetFoto).
- Theo dõi bug (kể cả bug tái diễn), kiểm soát thay đổi scope giữa các sprint, nghiệm thu tính năng, điều phối phát hành, duy trì tài liệu và báo cáo tiến độ cho stakeholder.

*Lập trình (60%)*
- Thiết kế kiến trúc một codebase Next.js + Payload CMS + PostgreSQL cho Nhadat247, trang quản trị riêng có phân quyền RBAC.
- Xây ví điện tử và thanh toán VietQR: ledger idempotent cho mọi biến động số dư, chống âm số dư, trigger DB chặn ghi số dư ngoài luồng ví.
- Xử lý bất đồng bộ bằng BullMQ/Redis: kiểm duyệt ảnh tự động trước khi đăng tin, thống kê giá theo khu vực; xác thực số điện thoại / Google / SSO, 2FA TOTP và Passkey cho quản trị.
- NetFoto: tìm ảnh bằng selfie với SCRFD + ArcFace qua ONNX Runtime trên CPU (không gọi API AI bên ngoài); pipeline tải ảnh presigned lên S3 + BullMQ, ảnh WebP qua imgproxy + CDN.
- Kiểm thử nhiều tầng (unit / integration / E2E / load), review code, sửa lỗi và theo dõi hiệu năng sau phát hành.

**04/2024 – 02/2026 · CÔNG TY CỔ PHẦN VIETISO**

*Developer (06/2024 – 01/2025)*
- Phát triển và triển khai tính năng theo yêu cầu của Technical Manager.
- Xây dựng và cải tiến các module quản lý du lịch: tour, khách sạn, du thuyền và các dịch vụ liên quan.
- Bảo trì và hỗ trợ website hiện có của công ty.

*Developer + Project Manager (02/2025 – 02/2026)*
- **Quản lý dự án (40%):** thu thập và phân tích yêu cầu từ BA, làm rõ phạm vi dự án; lập kế hoạch, phân công công việc và quản lý tiến độ; theo dõi đội phát triển để đảm bảo đúng hạn; phối hợp với các phòng ban, đối tác liên quan để bàn giao đảm bảo chất lượng.
- **Lập trình (60%):** xây dựng các tính năng cốt lõi của hệ thống; hỗ trợ review code và đảm bảo chất lượng kỹ thuật trước khi phát hành (kiểm thử, sửa lỗi); phối hợp xử lý sự cố và tối ưu hiệu năng trong quá trình vận hành.

**01/2022 – 12/2023 · FULLSTACK DEVELOPER**
**CÔNG TY TNHH VIETGOING**
- Phát triển và cải tiến tính năng theo yêu cầu của ban quản lý.
- Xây dựng module quản lý khách sạn và tour.
- Tùy biến giao diện website và tích hợp Google Maps.
- Hỗ trợ và bảo trì các module đã triển khai.

### DỰ ÁN

**NETFOTO — FOTO.NETSPACE.VN**
*Hệ thống ảnh sự kiện: tìm lại mọi bức ảnh của mình chỉ với một tấm selfie (thiết kế cho ~100.000 ảnh mỗi sự kiện)*
Fullstack Developer · 10/2026 – 11/2026 · Quy mô: 3 thành viên
- Monorepo pnpm 4 ứng dụng (web công khai, CMS, API NestJS, dịch vụ ML FastAPI); một image API chạy hai vai trò HTTP / worker để scale độc lập.
- Tìm ảnh bằng selfie: SCRFD + ArcFace qua ONNX Runtime trên CPU (không gọi API AI bên ngoài); vector 512 chiều giữ trong RAM, nạp gia tăng; xin đồng ý trước (NĐ 13/2023), selfie không được lưu lại.
- Pipeline tải ảnh: presigned POST thẳng lên S3 (tạm dừng / tiếp tục / thử lại, bỏ ảnh trùng theo SHA-1); BullMQ xen kẽ công bằng giữa các sự kiện, ghi kết quả idempotent; ảnh WebP 4 cỡ qua imgproxy ký HMAC + CDN.
- Trình chỉnh watermark (lớp chữ + logo, bố cục riêng ảnh dọc / ngang) và xử lý lại cả sự kiện có tiến độ, ETA, huỷ được.
- Gói và thanh toán: quota, dùng thử, mã kích hoạt, webhook SePay (HMAC) + job đối soát idempotent, chương trình giới thiệu bạn bè.
- Vận hành: Bull Board, báo lỗi qua Telegram, giám sát ML pod, rate limit bằng Redis; kiểm thử bằng node:test và pytest.
- **Công nghệ:** Next.js, NestJS, FastAPI, TypeScript, Python, PostgreSQL, Prisma, Redis, BullMQ, TailwindCSS, shadcn/ui, Better Auth, InsightFace (ONNX), OpenCV, AWS S3, imgproxy, SePay, Docker

**NHADAT247.VN**
*Sàn bất động sản tin đăng xác thực với hơn 60.000 tin trên toàn quốc*
Fullstack Developer & Product Owner · 03/2026 – 11/2026 · Quy mô: 7 thành viên
- Phân tích nghiệp vụ, chốt scope với stakeholder, quản lý backlog và điều phối sprint theo Scrum.
- Thiết kế kiến trúc một codebase Next.js + Payload CMS + PostgreSQL, trang quản trị riêng có phân quyền RBAC.
- Xây ví điện tử và thanh toán VietQR: ledger idempotent cho mọi biến động số dư, chống âm số dư, trigger DB chặn ghi số dư ngoài luồng ví.
- Xử lý bất đồng bộ bằng BullMQ/Redis và Payload Jobs: kiểm duyệt ảnh tự động trước khi đăng tin, thống kê giá theo khu vực.
- Xác thực: số điện thoại, Google, SSO Thiên Khôi; 2FA TOTP và Passkey cho quản trị; hợp nhất tài khoản; tích hợp OpenAI viết nội dung tin đăng.
- Tối ưu SEO và hiệu năng (URL lọc thân thiện SEO, cache Redis); kiểm thử unit / integration / E2E / load, review code, theo dõi sau phát hành.
- **Công nghệ:** Next.js, Payload CMS, PostgreSQL, Redis, BullMQ, TailwindCSS, AWS S3, OpenAI, VietQR, Docker

**VISITNGHEAN.GOV.VN**
*Hệ thống cổng thông tin du lịch hiệu năng cao, tối ưu SEO, xử lý bất đồng bộ*
Project Manager & Fullstack Developer · 02/2025 – 02/2026 · Quy mô: 6 thành viên
- Thu thập và phân tích yêu cầu từ BA.
- Lập kế hoạch dự án, phân công công việc và quản lý tiến độ.
- Phối hợp với các nhóm liên quan để triển khai và vận hành hệ thống.
- **Công nghệ:** Core PHP + Swoole, ReactJS, TailwindCSS, AWS S3, Docker

**6 CỔNG DU LỊCH KHÁC: QNTA.VN; DULICHPHUTHO.GOV.VN; DULICHBACNINH.GOV.VN; HPTA.VN; HAIPHONGNEWS.GOV.VN; DUONGLAMVILLAGE.COM**
- Website du lịch chính thức, phối hợp phát triển cùng Sở Du lịch của tỉnh và địa phương.

**CHEFSTORE.VN**
*Website thương mại điện tử kèm trang quản trị*
Fullstack Developer · 04/2023 – 12/2023
- Xây dựng trang quản trị: quản lý người dùng, sản phẩm, đơn hàng.
- Phát triển tính năng hỗ trợ quản lý nội dung SEO.
- Tích hợp Zalo live chat và API ViettelPost tự động tính phí vận chuyển.
- Tích hợp cổng thanh toán VNPay, MoMo.
- Tích hợp Google reCAPTCHA chống spam và bot.
- **Công nghệ:** PHP, HTML, CSS, JavaScript, Bootstrap, ViettelPost, VNPay, MoMo, reCAPTCHA

**TOBILL — EXPENSE.TOBIHUB.IO.VN (DỰ ÁN CÁ NHÂN)**
*Ứng dụng chia tiền nhóm: ghi hoá đơn, biết ngay ai nợ ai và gạch nợ bằng VietQR*
Tự lên ý tưởng & phát triển toàn bộ (Solo) · 06/2026 – 11/2026
- Viết đặc tả trước khi code: pnpm workspace NestJS 11 + Next.js 16, Prisma 7 + PostgreSQL, tiền lưu BigInt theo đơn vị nhỏ nhất (ISO 4217); tài liệu Docusaurus với 15 spec và 13 bộ kịch bản kiểm thử.
- Nghiệp vụ chia tiền: nhóm, lời mời, khách chưa có tài khoản, chia đều / tuỳ chỉnh từng người, tính nợ ròng theo cặp.
- Đa tiền tệ và thanh toán: cron lấy tỷ giá Vietcombank hằng ngày, QR VietQR, webhook SePay HMAC riêng cho từng chủ nợ + job đối soát 5 phút tự gạch nợ.
- AI tự điền số tiền từ ảnh hoặc giọng nói qua OpenRouter (model đọc ảnh, có model dự phòng) và Web Speech API.
- Thông báo: hàng đợi BullMQ + Redis ghi trạng thái từng lần gửi, email SMTP, push FCM, chuông thông báo trong app.
- Bảo mật và triển khai: Better Auth (mật khẩu, Google OAuth, magic link), helmet, rate limit; CI GitHub Actions (lint, typecheck, Jest / Supertest) → Vercel + Docker Compose trên VPS sau nginx.
- **Công nghệ:** Next.js, NestJS, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, TailwindCSS, shadcn/ui, TanStack Query, Better Auth, FCM, OpenRouter, VietQR, SePay, Docker, Vercel

### KỸ NĂNG

- **Backend:** PHP, Laravel, Swoole, NestJS, Python, FastAPI, Prisma, Payload CMS, BullMQ
- **Frontend:** HTML5, CSS3, JavaScript, TypeScript, ReactJS, Next.js, Tailwind CSS, Bootstrap, shadcn/ui, TanStack Query, Zustand, React Hook Form, Zod
- **Cơ sở dữ liệu & Cache:** MySQL, PostgreSQL, Redis
- **Thanh toán & Tích hợp:** VietQR, SePay, VNPay, MoMo, ViettelPost, OpenAI, OpenRouter, Google Maps, Zalo Live Chat, Firebase Cloud Messaging
- **Xác thực & Bảo mật:** Better Auth, OAuth (Google), Magic link, 2FA TOTP, Passkey (WebAuthn), RBAC
- **Kiểm thử & Giám sát:** Jest, Vitest, Playwright, Supertest, pytest, k6, Sentry
- **Cloud & DevOps:** AWS S3, imgproxy, Docker, GitHub Actions, Vercel, nginx
- **Công cụ:** Git, GitHub, GitLab, Tin học văn phòng

### HỌC VẤN

**2017 – 2023 · CÔNG NGHỆ THÔNG TIN**
**TRƯỜNG ĐẠI HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI**
- Xếp loại tốt nghiệp: Khá
- TOEIC 550
