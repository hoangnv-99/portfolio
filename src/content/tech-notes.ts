// Personal interview notes, shown as tooltips only when NEXT_PUBLIC_APP_ENV=dev.
// Every project-specific statement is verified against the nhadat-247-web, netfoto or
// tob_group_expense (Tobill) codebase.
export type TechNote = { summary: string; followUps?: { q: string; a: string }[] };

const noDoubleCredit =
  "Khoá idempotency topup:{orderId} có unique index trong DB; request thua trong race rollback và nhận lại dòng ledger của bên thắng. Đơn được đánh dấu paid bằng UPDATE … WHERE status <> 'paid'.";

export const techNotes: Record<string, TechNote> = {
  "Payload CMS": {
    summary:
      "Headless CMS mã nguồn mở viết bằng TypeScript, chạy ngay bên trong Next.js. Chỉ cần khai báo các bảng dữ liệu bằng code, Payload tự sinh ra API, trang quản trị, đăng nhập và phân quyền, nên team không phải dựng backend riêng. Ở Nhadat247, Payload làm backend, kết nối PostgreSQL; frontend, API và hệ thống quản trị nằm chung một codebase Next.js, nên phát triển nhanh, dễ deploy và type an toàn từ database tới giao diện.",
    followUps: [
      {
        q: "Sao không dùng Strapi?",
        a: "Payload cấu hình hoàn toàn bằng code, có type TypeScript đầy đủ và chạy chung với Next.js. Strapi thì chạy như một server riêng.",
      },
      {
        q: "Ngoài CRUD thì Payload còn làm được gì?",
        a: "Có sẵn hooks để chèn logic nghiệp vụ trước và sau khi lưu dữ liệu, migration database, upload ảnh lên S3 và hàng đợi job cho các tác vụ nền.",
      },
    ],
  },
  PostgreSQL: {
    summary:
      "Cơ sở dữ liệu quan hệ, mạnh về transaction. Ở Nhadat247 lưu toàn bộ dữ liệu của 63 collection qua adapter Drizzle của Payload. Ví dùng transaction và UPDATE có điều kiện để số dư không âm, pg_advisory_xact_lock theo user khi trả tiền VIP, và trigger guard_user_wallet_balance chặn ghi số dư ngoài service ví.",
    followUps: [
      {
        q: "Tối ưu truy vấn thế nào?",
        a: "Index GIN pg_trgm cho tìm kiếm ILIKE '%q%' trên khoảng 790k media ở trang quản trị, index riêng cho dashboard ledger ví; index ở prod được tạo bằng CREATE INDEX CONCURRENTLY.",
      },
    ],
  },
  Redis: {
    summary:
      "Kho dữ liệu key-value trong bộ nhớ. Ở Nhadat247 dùng cho: cache handler của Next.js (@trieb.work/nextjs-turbo-redis-cache) dùng chung giữa các pod; nền cho BullMQ; đếm lượt xem bằng HINCRBY vào hash theo ngày (TTL 7 ngày); giới hạn gửi SMS OTP theo sliding window; chọn leader pod.",
    followUps: [
      {
        q: "Xoá cache thế nào?",
        a: "Hook afterChange của Properties gọi revalidatePropertyTags, hàm này gọi revalidateTag(tag, { expire: 0 }) theo tag của tin.",
      },
    ],
  },
  BullMQ: {
    summary:
      "Thư viện hàng đợi job cho Node.js, chạy trên Redis. Ở Nhadat247 có các hàng đợi: image-scan (quét ảnh tin), view-sync (mỗi giờ: phút 05 ghi lượt xem theo ngày, phút 15 cộng tổng), notifications (gồm chốt snapshot số dư ví lúc 00:10 hằng ngày), thienkhoi-pull (kéo tin từ đối tác). Việc định kỳ khác như đối soát đơn mỗi phút, giá khu vực mỗi 15 phút chạy bằng Payload Jobs.",
    followUps: [
      {
        q: "Job lỗi thì sao?",
        a: "image-scan retry 5 lần, backoff mũ từ 30s; view-sync retry 3 lần từ 60s. Sai API key (401/403) thì dừng hẳn, không retry.",
      },
    ],
  },
  VietQR: {
    summary:
      "Chuẩn mã QR chuyển khoản liên ngân hàng tại Việt Nam. Ở Nhadat247 người dùng quét QR (tạo qua cổng SFIN) để nạp tiền vào ví; tiền chỉ được cộng khi webhook SFIN qua kiểm tra JWT và chữ ký RSA-SHA256, hoặc khi job đối soát hỏi lại SFIN thấy thành công, không dựa vào việc người dùng mở QR.",
    followUps: [{ q: "Chống cộng tiền hai lần thế nào?", a: noDoubleCredit }],
  },
  FastAPI: {
    summary:
      "Framework web Python, khai báo route bằng type hint, chạy trên uvicorn. Ở NetFoto là dịch vụ ML nội bộ: không có xác thực, chỉ API NestJS gọi tới; nhận ảnh để tìm mặt / tính vector / đóng watermark rồi ghi thẳng kết quả vào PostgreSQL dùng chung (psycopg, SQL thô) và S3 (boto3).",
    followUps: [
      {
        q: "Sao không viết ML bằng Node?",
        a: "Hệ sinh thái ảnh và model (onnxruntime, OpenCV, numpy, Pillow) ở Python đầy đủ và nhanh hơn. Schema DB vẫn do API giữ qua Prisma migration; ML chỉ đọc/ghi các bảng nó cần.",
      },
      {
        q: "Scale thế nào?",
        a: "Mỗi worker giữ một bộ model riêng (~250 MB RAM) và dùng ORT_THREADS thread; WORKERS × ORT_THREADS không vượt số core. Bên API đặt ML_CONCURRENCY bằng tổng WORKERS của các pod, trang Giám sát tự gợi ý khi hai số này lệch.",
      },
    ],
  },
  "InsightFace (ONNX)": {
    summary:
      "Bộ model buffalo_l của InsightFace: SCRFD-10G tìm khuôn mặt + 5 điểm mốc, ArcFace R50 tính vector 512 chiều trên ảnh mặt đã căn chỉnh 112×112. NetFoto gọi thẳng hai file ONNX bằng onnxruntime trên CPU và tự viết lại phần tiền/hậu xử lý (~100 dòng, bám code gốc), không dùng gói insightface vì gói đó phải biên dịch C++ và kéo theo scikit-image, albumentations, matplotlib.",
    followUps: [
      {
        q: "So khớp thế nào?",
        a: "Vector đã chuẩn hoá nên cosine = tích vô hướng: M @ selfie trên ma trận vector của cả sự kiện trong RAM, mặt nào vượt FACE_MATCH_THRESHOLD thì trả ảnh đó, mỗi ảnh lấy điểm cao nhất.",
      },
      {
        q: "Có rủi ro gì?",
        a: "Code InsightFace là MIT nhưng model buffalo_l chỉ cho nghiên cứu phi thương mại; bán thật phải mua license hoặc đổi model (ghi ở mục Rủi ro của SPEC). Ngưỡng khớp cũng chưa đo trên dữ liệu NetFoto.",
      },
    ],
  },
  imgproxy: {
    summary:
      "Server resize ảnh theo URL. Ở NetFoto mọi ảnh hiển thị (32 / 480 / 960 / 1600 px, cả ảnh bìa) đều đi qua imgproxy và ép WebP; S3 chỉ giữ một file nguồn, không lưu thumbnail. Link ký HMAC-SHA256(key, salt + path) dạng base64url nên không ai tự dựng link bắt server resize được. Đo trên một ảnh: WebP nhẹ hơn JPEG cùng cỡ khoảng 40–47%.",
    followUps: [
      {
        q: "Đổi watermark thì cache sao?",
        a: "imgproxy trả cache-control max-age 1 năm, nên link nguồn mang dấu phiên bản ?v= theo phiên bản watermark; đóng lại watermark là link đổi. File khách tải về vẫn là JPEG lấy thẳng từ S3 qua link ký.",
      },
    ],
  },
  SePay: {
    summary:
      "Dịch vụ nhận biến động số dư ngân hàng tại Việt Nam. Ở NetFoto khách chuyển khoản qua VietQR kèm mã đơn; SePay gọi webhook ký HMAC-SHA256 (header X-SePay-Signature, so bằng timingSafeEqual). Một job chạy 5 phút một lần kéo lại giao dịch 3 ngày gần nhất phòng khi webhook bị lỡ; giao dịch đã có thì bỏ qua (ON CONFLICT).",
    followUps: [
      {
        q: "Tiền vào không khớp đơn thì sao?",
        a: "Mỗi giao dịch được phân loại: matched, no_code / no_request, order_closed (trả lần hai), wrong_account, outgoing; admin gắn tay, bỏ qua hoặc ghi nhận hoàn tiền ở trang Đối soát. Yêu cầu thanh toán hết hạn sau 24 giờ nhưng tiền về mã cũ vẫn nhận nếu đơn còn mở.",
      },
    ],
  },
  "Better Auth": {
    summary:
      "Thư viện xác thực TypeScript chạy trong NestJS. NetFoto đăng nhập không mật khẩu bằng plugin emailOTP: thư có mã 6 số + nút đăng nhập, gửi lại thì dùng đúng mã cũ (lưu mã đã mã hoá), trả cùng kết quả dù email đã có tài khoản hay chưa. Có thêm Google OAuth, plugin admin (vai trò, khoá tài khoản) và api-key.",
    followUps: [
      {
        q: "CMS và web dùng chung đăng nhập thế nào?",
        a: "Cookie phiên đặt trên COOKIE_DOMAIN (crossSubDomainCookies), tên cookie có COOKIE_PREFIX riêng mỗi môi trường để prod và dev không đá phiên nhau. CMS và web proxy /api/* về cùng origin nên không cần SameSite=None.",
      },
    ],
  },
  OpenRouter: {
    summary:
      "Cổng gọi nhiều model AI qua một API kiểu OpenAI chat completions. Ở Tobill dùng model free có đọc ảnh để tách cặp tên + số tiền từ ảnh ghi chú / tin nhắn hoặc từ câu nói, trả JSON {items: [{memberId, name, amount}]}. Danh sách model nằm trong env OPENROUTER_MODEL; có nhiều model thì gửi mảng models để OpenRouter tự chuyển sang model dự phòng. Thiếu API key thì endpoint báo chưa cấu hình, app vẫn chạy.",
    followUps: [
      {
        q: "Sao model khớp đúng người?",
        a: "Prompt gửi danh sách ứng viên đánh số \"1\", \"2\"… thay cho UUID, vì model chép số ngắn chính xác hơn; backend đổi lại thành groupMemberId và bỏ id lạ. Prompt dạy cách đọc \"120k\", \"1tr2\", \"một triệu rưỡi\" và khớp tên gần đúng (không dấu, viết tắt); không chắc thì trả memberId null để người dùng tự điền.",
      },
      {
        q: "Sao dùng model free?",
        a: "Tính năng chỉ để giảm gõ tay, kết quả chỉ điền sẵn ô và người dùng vẫn sửa được, validation lúc lưu giữ nguyên. Model free có thể bị gỡ bất cứ lúc nào nên tên model để trong env, đổi không cần sửa code.",
      },
    ],
  },
  "Firebase Cloud Messaging": {
    summary:
      "Dịch vụ push notification của Google. Ở Tobill là kênh thứ hai của hàng đợi thông báo (sau email), để báo người dùng khi app đang đóng: backend gửi bằng firebase-admin, trình duyệt đăng ký token qua Firebase JS SDK + service worker rồi POST lên /users/me/devices. Token báo không còn hiệu lực (registration-token-not-registered…) thì bị gỡ.",
    followUps: [
      {
        q: "Sao gửi data-only?",
        a: "Nếu gửi kèm khối notification thì Firebase SDK trong service worker tự vẽ một thông báo và service worker của app vẽ thêm một bản, mỗi push hiện hai lần. Nên title / body nằm trong data và chỉ onBackgroundMessage vẽ; tab đang mở nhận qua onMessage.",
      },
    ],
  },
  "Web Speech API": {
    summary:
      "API nhận dạng giọng nói có sẵn trong trình duyệt, miễn phí. Ở Tobill dùng ngôn ngữ vi-VN để người dùng đọc \"Việt 120 nghìn, Trung 80 nghìn\"; văn bản nhận được gửi lên backend, cùng model OpenRouter tách tên + số tiền. Im lặng 2 giây thì tự dừng và gửi, 8 giây không nghe gì thì báo không nghe thấy, tối đa 60 giây. Trình duyệt không hỗ trợ (Firefox) thì ẩn nút mic.",
  },
};

// Keyed by project slug; each array lines up BY INDEX with that project's `responsibilities`
// (vi and en). Reorder both together.
export const responsibilityNotes: Record<string, TechNote[]> = {
  nhadat247: [
    {
      summary:
        "Ví điện tử có tài liệu requirement riêng; 38 spec thiết kế trong docs/superpowers/specs được viết trước khi làm. Code đi qua merge request trên GitLab, mỗi tính năng một cặp nhánh: X-dev → dev (môi trường dev) và X → prod. Bên vận hành là Công ty CP Sàn Giao dịch BĐS Thiên Việt; Thiên Khôi là đối tác đẩy tin qua External API có API key, và hệ thống cũng kéo tin từ Thiên Khôi bằng worker.",
    },
    {
      summary:
        "Next.js 16 App Router và Payload 3 chạy chung một app, 63 collection. 47 file frontend dùng type sinh từ Payload; khoảng 130 file gọi Local API (getPayload, payload.find…), truy vấn phức tạp dùng SQL thô qua Drizzle. Trang quản trị /private tự xây bằng shadcn/ui; /admin mặc định của Payload bị chặn 404 trong proxy.ts. RBAC: 37 resource × CRUD, khoảng 19 quyền theo trang và các action riêng (approve, publish, refund…), gán theo role; withPermissions bọc các collection, cộng thêm lên access rule sẵn có.",
      followUps: [
        {
          q: "Chạy nhiều pod thì sao?",
          a: "Chọn leader bằng SET nhadat247:startup-leader <token> NX EX 60, leader gia hạn mỗi 30s; chỉ leader chạy worker quét ảnh và reset Payload job bị kẹt. Mọi pod chạy migration lúc khởi động nhưng bọc pg_advisory_lock nên chỉ một pod chạy tại một thời điểm.",
        },
      ],
    },
    {
      summary:
        "users.balance là ví chính, users.promo_balance là ví khuyến mãi; tiền khuyến mãi lưu theo lô promo_lots có expires_at, tiêu lô cũ trước (FIFO). Nạp tiền: tạo order pending → gọi SFIN tạo VietQR; tiền chỉ cộng khi webhook SFIN hợp lệ hoặc job đối soát xác nhận. Mọi biến động đi qua một service: mở transaction → UPDATE số dư với điều kiện balance + delta >= 0 → ghi ledger wallet-transactions có before/after và idempotencyKey. Ledger chỉ thêm, không sửa/xoá được, FK ON DELETE RESTRICT.",
      followUps: [
        { q: "Callback gửi lặp có bị cộng tiền 2 lần không?", a: noDoubleCredit },
        {
          q: "Trigger DB để làm gì?",
          a: "guard_user_wallet_balance chạy BEFORE UPDATE trên users: nếu không có cờ wallet.allow_balance_write='on' (chỉ service ví bật bằng SET LOCAL) thì giữ lại số dư cũ. Nhờ vậy payload.update ghi đè cả document không làm sai số dư.",
        },
        {
          q: "Trả tiền VIP mà có race thì sao?",
          a: "Khoá pg_advisory_xact_lock theo user, trừ ví khuyến mãi trước rồi mới đến ví chính, tất cả trong một transaction.",
        },
        {
          q: "Callback không về thì sao?",
          a: "Job settlePendingOrders (Payload Jobs) chạy mỗi phút, hỏi SFIN trạng thái tối đa 20 giao dịch pending: thành công thì hoàn tất đơn, thất bại thì failed, quá hạn thì expired.",
        },
        {
          q: "Đối soát thế nào?",
          a: "Job BullMQ 00:10 hằng ngày chốt snapshot số dư từ ledger. Trang /private/wallets/doi-soat so số dư đang lưu với tổng ledger, khớp đơn nạp với ledger và xuất Excel.",
        },
      ],
    },
    {
      summary:
        "Tin Thiên Khôi chuyển sang pending khi cổng quét đang bật → hook afterChange đẩy job image-scan (trễ 10s). Worker chỉ chạy ở leader, gửi ảnh theo lô tối đa 50 tới /v1/scan/batch. Ngưỡng nằm trong code: khuôn mặt (độ tin ≥90 và ≥2,5% ảnh, hoặc ≥82 và ≥5%), bản đồ ≥50, mặt tiền ≥97. Có hit → re_review và báo chủ tin; có ảnh không quét được → giữ pending cho admin; còn lại → tự đăng. Mỗi quyết định ghi action-logs, có trang thống kê “Duyệt tự động”. URL scanner, API key, phiên bản và concurrency đọc từ System Configs (cache 60s). Giá khu vực: trigger DB ghi bucket phường/tỉnh vào bảng dirty; Payload Job mỗi 15 phút tính lại các bucket dirty (lô 500, FOR UPDATE SKIP LOCKED), 3h sáng tính lại toàn bộ.",
      followUps: [
        {
          q: "Job quét lỗi thì sao?",
          a: "Retry 5 lần, backoff mũ từ 30s. Job sweep mỗi 5 phút đưa lại vào hàng đợi các tin đã pending quá 2 phút.",
        },
        {
          q: "Giá khu vực hiển thị ra sao?",
          a: "Mục “Giá tin này so với {khu vực}” cần ít nhất 10 tin mẫu, thiếu thì lùi từ phường lên tỉnh; chênh lệch trong ±5% coi là tương đương.",
        },
      ],
    },
    {
      summary:
        "Khách đăng nhập tại /dang-nhap bằng số điện thoại + mật khẩu, Google (nếu đã cấu hình) hoặc tài khoản đối tác Thiên Khôi (OAuth). OTP SMS dùng khi đăng ký, quên mật khẩu và xác minh số điện thoại. Trang quản trị bắt buộc 2FA TOTP sau mật khẩu, có thêm đăng nhập Passkey (SimpleWebAuthn). Hợp nhất tài khoản: user Thiên Khôi xác minh OTP một số điện thoại đã thuộc tài khoản khác, đồng ý thì gộp vào tài khoản đó; admin cũng gộp tay được; log gộp không sửa/xoá được. AES-256-GCM mã hoá email, username, số điện thoại (mã hoá tất định để vẫn tra cứu được), secret TOTP, cấu hình bí mật và giấy tờ doanh nghiệp. OpenAI sinh tiêu đề và mô tả từ thông số tin; phong cách là các prompt admin quản lý; kết quả được stream; token cộng dồn theo ngày và model.",
      followUps: [
        {
          q: "Chống spam OTP thế nào?",
          a: "Sliding window trên Redis: 3 SMS/60s mỗi IP (quá 2 thì bắt reCAPTCHA), 5/giờ mỗi số, 5/ngày mỗi tài khoản, 30/phút toàn hệ thống; Redis lỗi thì chặn gửi. OTP sống 5 phút, sai 5 lần thì hỏng, gửi lại sau 60s. Sai mật khẩu 5 lần khoá 10 phút.",
        },
        {
          q: "Passkey là gì?",
          a: "Đăng nhập bằng vân tay hoặc Face ID theo chuẩn WebAuthn, dùng cho trang quản trị. Thiết bị giữ khoá bí mật, server chỉ lưu khoá công khai, nên không lộ mật khẩu và chống được phishing.",
        },
      ],
    },
    {
      summary:
        "Bộ lọc nằm trong slug URL (vd. duoi-8ty, 50-100m2). JSON-LD cho tin, danh sách, tổ chức, bài viết; sitemap động; plugin SEO cho 6 collection. Cache Next.js lưu trên Redis, xoá theo tag khi tin thay đổi. Vitest chạy trên Postgres 16 riêng trong Docker, Playwright E2E, k6 load test trang chi tiết; oxlint, gitleaks quét phần thay đổi của nhánh; Sentry theo dõi lỗi client và server.",
      followUps: [
        {
          q: "Sao test cần DB riêng?",
          a: "DB dev nằm ở máy khác: suite mất khoảng 2,5 phút, đỏ ngẫu nhiên và ghi thẳng vào DB cả team dùng; trên DB local còn khoảng 1 phút. Mỗi spec tự tạo dữ liệu của mình.",
        },
        {
          q: "Đo hiệu năng thế nào?",
          a: "Dùng k6 bắn tải trang chi tiết tin; có một đợt khảo sát Core Web Vitals (docs/CWV_REPORT.html).",
        },
      ],
    },
  ],
  netfoto: [
    {
      summary:
        "pnpm workspace gồm apps/api (NestJS), apps/ml-service (FastAPI), apps/cms và apps/web (Next.js 16, React 19). Làm theo spec: docs/specs/SPEC.md hơn 2.200 dòng, chia thành 65+ bước có ghi lại quyết định. Code đi qua merge request trên GitLab, nhánh dev → prod. API chạy theo PROCESS_ROLE: api chỉ phục vụ HTTP, worker chỉ chạy hàng đợi, all gộp cả hai cho máy nhỏ.",
      followUps: [
        {
          q: "Vì sao tách api và worker?",
          a: "Nếu worker chung tiến trình với HTTP thì tăng số bản api để chịu tải upload cũng nhân số job gửi sang ml-service (mỗi bản gửi ML_CONCURRENCY job), ML quá tải và job hết hạn. Tách ra thì api scale theo người dùng, worker giữ cố định đúng sức ML.",
        },
        {
          q: "Nhiều pod cùng chạy migration thì sao?",
          a: "Container chạy prisma migrate deploy lúc khởi động; lệnh này giữ advisory lock của Postgres nên api và worker cùng lên không chạy trùng. /health là liveness, luôn 200 để k8s không giết pod chỉ vì DB chớp tắt. /health/ready là readiness, trả 503 khi DB hoặc Redis không trả lời. ML chết thì api vẫn ready, vì sự kiện, đăng nhập, upload vẫn chạy và ảnh nằm chờ trong hàng.",
        },
      ],
    },
    {
      summary:
        "Selfie được thu nhỏ và xoay theo EXIF ngay trên trình duyệt rồi gửi lên; ML tìm mặt, tính vector và so với ma trận vector của sự kiện, selfie không được lưu. Selfie có từ hai mặt rõ trở lên thì người dùng chọn mặt của mình. Đồng ý dùng dữ liệu khuôn mặt (sinh trắc, NĐ 13/2023) được hỏi riêng cho từng sự kiện.",
      followUps: [
        {
          q: "Nạp gia tăng hoạt động thế nào?",
          a: "Sự kiện 100.000 ảnh có khoảng 275.000 vector × 2 KB ≈ 560 MB. Cột face không bao giờ bị UPDATE, chỉ thêm, xoá hoặc mất vector, nên dấu vân tay (COUNT, MAX(id), SUM(id), COUNT(vector)) đủ để biết: không đổi thì dùng nguyên; đổi thì kéo id > max; vẫn lệch (id commit không theo thứ tự) thì đối chiếu danh sách id. Test kiểm từng ca cho kết quả giống hệt nạp lại từ đầu.",
        },
      ],
    },
    {
      summary:
        "Trình duyệt xin link theo lô 50 ảnh (gửi tên, sha1, dung lượng, giờ chụp EXIF), ảnh trùng nội dung được báo bỏ qua, nên tải lại cả thư mục sau khi mất mạng chỉ tốn công tính sha1. 4 ảnh POST song song thẳng lên S3, ảnh không đi qua server nào của mình. Bản xem cạnh 1600 px tạo bằng createImageBitmap ngay lúc tải để lưới ảnh hiện ảnh thật trước khi ML xử lý xong.",
      followUps: [
        {
          q: "Sự kiện lớn có chiếm hết hàng đợi không?",
          a: "Không. Priority BullMQ = 1 + floor(vị trí / 1.000) + 100 nếu là job xử lý lại, nên các sự kiện chạy xen kẽ theo lô 1.000 ảnh: sự kiện ít ảnh xong sớm, sự kiện hết hạn hoặc bị chặn không chiếm hàng đợi.",
        },
        {
          q: "Job chạy hai lần có sao không?",
          a: "Lỗi S3/DB là TransientError, được retry; ảnh hỏng là lỗi vĩnh viễn, không retry. Kết quả ghi trong một transaction: xoá mặt cũ của ảnh rồi chèn mặt mới, nên chạy lại bao nhiêu lần cũng ra cùng một trạng thái.",
        },
      ],
    },
    {
      summary:
        "Watermark lưu dạng JSON gồm các lớp text / logo với x, y, size, rotation, opacity theo tỉ lệ khung, có thêm portrait_layers cho ảnh dọc (vì lớp đặt cho ảnh 3:2 sẽ ra sát mép trên ảnh 2:3). Chế độ khung dùng hai PNG nền trong suốt 3:2 và 2:3, API kiểm tỉ lệ khi tải lên, CMS xem trước bằng object-fit: cover giống cách ML phủ khung. ML vẽ bằng Pillow với font Archivo.",
      followUps: [
        {
          q: "Sao tách 3 kiểu xử lý lại?",
          a: "Đổi watermark hay cỡ ảnh khách chỉ cần vẽ lại, không cần chạy lại model mặt vốn tốn CPU nhất; còn đổi ngưỡng / model nhận diện thì chỉ cần tìm lại mặt. Mỗi sự kiện chỉ chạy một lượt xử lý lại nhẹ tại một thời điểm, CMS hiện tiến độ, tốc độ, ETA và cho huỷ.",
        },
      ],
    },
    {
      summary:
        "Ngày của gói tính từ ngày bắt đầu sự kiện, gói sau cộng dồn vào gói trước. Trước ngày bắt đầu được tải thử 20 ảnh. Hết hạn: khách nhận HTTP 410, xin link tải nhận 403, chủ chỉ còn vào được trang Gói để gia hạn; quá 30 ngày thì dữ liệu bị dọn. Thanh toán online đang tạm tắt bằng cờ PAYMENTS_ENABLED vì website chưa thông báo với Bộ Công Thương; gói vẫn cấp được bằng mã kích hoạt (nhập mã ở popup mua là được cấp nguyên gói) hoặc admin cấp tay, còn webhook và job đối soát vẫn chạy cho đơn cũ.",
      followUps: [
        {
          q: "Referral chống gian lận thế nào?",
          a: "Thưởng ảnh cho cả hai bên khi người được mời tạo sự kiện đầu tiên. Lúc cộng thưởng có pg_advisory_xact_lock theo người giới thiệu và kiểm trần mỗi tháng trong cấu hình, nên hai request song song không vượt trần.",
        },
        {
          q: "Xoá sự kiện / tài khoản thế nào?",
          a: "Sự kiện xoá mềm, nhưng ảnh, mặt và file S3 thì xoá hẳn. Xoá tài khoản (chỉ admin) xoá mềm các sự kiện của người đó, ẩn danh email / tên, xoá phiên và API key. Lượt cấp gói chỉ huỷ mềm (revoked_at + lý do), khoá ngoại tới event chuyển từ CASCADE sang RESTRICT nên đơn và lượt dùng mã vẫn còn.",
        },
      ],
    },
    {
      summary:
        "Mỗi pod ML ghi heartbeat vào bảng ml_node (khoá = hostname) với CPU, RAM đã dùng / giới hạn đọc từ cgroup, số worker và tốc độ; trang Giám sát gộp lại, cảnh báo pod không đặt memory limit và gợi ý WORKERS / ORT_THREADS / ML_CONCURRENCY. Bull Board chỉ cho admin, dùng chung cookie phiên với CMS, giữ 500 job xong / lỗi gần nhất. Test: 52 file spec ở API (19 file integration chạy với DB thật), 7 ở web, 7 module pytest ở ML.",
      followUps: [
        {
          q: "Telegram có bị spam khi cả sự kiện lỗi không?",
          a: "Không. Cùng một lỗi chỉ gửi một lần mỗi 10 phút, toàn hệ thống tối đa 10 tin mỗi cửa sổ; lỗi bị nuốt được đếm và tin sau ghi \"đã lặp N lần\". Nội dung được che dữ liệu nhạy cảm và cắt ngắn; tin xếp hàng gửi, không bao giờ retry.",
        },
      ],
    },
  ],
  tobill: [
    {
      summary:
        "Dự án cá nhân, chạy thật tại expense.tobihub.io.vn. Mỗi tính năng lớn có một spec trong docs/docs/specs ghi quyết định đã chốt, thiết kế và khối \"Trạng thái\" ghi lại chỗ bản thi công lệch đặc tả; docs/docs/testing có 13 bộ kịch bản kiểm thử theo mảng nghiệp vụ. Code đi qua pull request trên GitHub. Enum lưu DB dùng giá trị chuỗi khớp đúng constants của frontend nên hai phía không cần map.",
      followUps: [
        {
          q: "Sao tiền lưu BigInt?",
          a: "Tránh lỗi số thực và tràn Int. Mỗi số tiền lưu theo đơn vị nhỏ nhất của cột currency (VND là đồng, USD là cent, KWD là 1/1000), frontend format bằng BigInt chứ không qua số thực.",
        },
      ],
    },
    {
      summary:
        "Người tạo hoá đơn là người ứng tiền và là chủ nợ (creditor); mỗi người tham gia có một phần chia (share). Gạch nợ theo từng share: một lần trả có thể gạch nhiều hoá đơn nhưng mỗi share phải gạch trọn, không trả một phần. Khách là group_members loại guest, trạng thái OWING / SETTLED / CLEAR suy ra từ hoá đơn, chỉ CLEAR mới xoá được.",
      followUps: [
        {
          q: "Sao lại siết quyền hoá đơn?",
          a: "Trước đó chủ nhóm sửa được hoá đơn của người khác. Refactor đổi thống nhất thuật ngữ sang creditor / debtor trên code, schema, i18n và chỉ cho chủ nợ thao tác trên hoá đơn của mình; cờ isSuperAdmin là lối thoát khi chủ nợ ngừng dùng app, có ma trận kiểm thử riêng cho các thao tác của siêu quản trị.",
        },
      ],
    },
    {
      summary:
        "Tỷ giá lấy từ XML công khai của Vietcombank (cột Bán), cron lúc 8:30 giờ VN và thử lại mỗi giờ, lưu thành snapshot có lịch sử; snapshot quá 24 giờ thì không dùng để quy đổi. Lúc trả, backend báo giá (quote) và ghi nhận thanh toán kèm đúng rateId của báo giá đó. Mô hình SePay port từ NetFoto, nhưng đổi từ một tài khoản nhận cấu hình bằng env sang mỗi chủ nợ một liên kết lưu trong DB; tiền đi thẳng từ con nợ sang chủ nợ, app không thu hộ.",
      followUps: [
        {
          q: "Xác thực webhook SePay thế nào?",
          a: "Mỗi liên kết có URL webhook riêng theo token. Chữ ký X-SePay-Signature = HMAC-SHA256(Secret Key, \"{timestamp}.{body thô}\"), lệch đồng hồ quá 300 giây thì từ chối. Webhook ký đúng đầu tiên chuyển liên kết từ pending sang active; đổi Secret Key thì về lại pending.",
        },
        {
          q: "Webhook bị lỡ thì sao?",
          a: "SePay chỉ retry trong khoảng 5 giờ, nên job 5 phút một lần gọi API giao dịch của SePay để đối soát (cần API token, không bắt buộc). Tiền về chỉ tự gạch khi khớp mã và đủ tiền; mã yêu cầu thanh toán sống 24 giờ. Giao dịch không khớp mã nào của app thì không báo ai, vì tài khoản cá nhân nhận đủ thứ tiền.",
        },
      ],
    },
    {
      summary:
        "Ba nút cạnh tiêu đề \"Số tiền tùy chỉnh\": Chọn ảnh, Chụp ảnh (chỉ hiện trên thiết bị cảm ứng, mở thẳng camera sau) và Nói. Ảnh được thu về cạnh dài 1568 px ngay trên trình duyệt vì ảnh điện thoại gốc thường quá 5 MB; backend dùng sharp xoay theo EXIF, giữ trong bộ nhớ rồi gửi model, không ghi đĩa. Mỗi lần quét ô của người khớp bị ghi đè và ô Tổng được tính lại để phần của mình không âm.",
    },
    {
      summary:
        "Trước đây gửi mail đồng bộ trong request và nuốt lỗi nên không biết mail có tới không. Giờ mọi lần gửi là một row notification_deliveries có trạng thái; worker BullMQ chiếm row bằng UPDATE có điều kiện (CAS) để hai bên không gửi trùng. Thêm kênh FCM chỉ cần thêm một class sender, không đổi bảng hay worker.",
      followUps: [
        {
          q: "Redis chết thì sao?",
          a: "Sweeper chạy mỗi phút, có hai vòng: gửi các row pending chưa ai đụng và lấy lại các row kẹt ở processing / retrying quá 15 phút. Nó gọi thẳng worker.deliver() chứ không đưa lại vào hàng, nên vẫn gửi được khi không có Redis. Magic link vẫn gửi đồng bộ vì token sống quá ngắn.",
        },
      ],
    },
    {
      summary:
        "Web chạy trên Vercel, API + PostgreSQL + Redis chạy Docker Compose trên VPS, nginx giữ SSL bằng Let's Encrypt. Upload ảnh tách hai bước: POST /uploads chuyển ảnh sang WebP 320 / 768 / 1920 px, sau đó module nghiệp vụ gắn path vào bảng attachments trong cùng transaction; job lúc 00:30 xoá file không còn gắn với gì. Rate limit bằng @nestjs/throttler: upload 30 lần / 10 phút, phản hồi 5 lần / giờ mỗi người. Workflow GitHub Actions chạy lint, typecheck, 48 file unit test và 20 file e2e trên Postgres thật, build web và image Docker, rồi deploy qua SSH.",
      followUps: [
        {
          q: "Sao web và API phải chung domain?",
          a: "Phiên Better Auth nằm trong cookie. Web ở xxx.vercel.app còn API ở domain khác thì cookie thành third-party, Safari và Brave chặn mặc định. Đặt web ở expense.tobihub.io.vn, API ở api-expense.tobihub.io.vn và set cookie cho domain cha .tobihub.io.vn thì hai bên cùng site, trình duyệt nào cũng nhận.",
        },
        {
          q: "Sao API không chạy serverless?",
          a: "Ảnh hoá đơn ghi thẳng ra đĩa, mà filesystem của serverless không bền nên ảnh sẽ mất; Prisma cần giữ connection pool, mở pool mỗi lần gọi sẽ cạn max_connections của Postgres. Ngoài ra API còn worker BullMQ và các cron (tỷ giá, đối soát SePay, sweeper, dọn ảnh) cần một tiến trình chạy liên tục.",
        },
      ],
    },
  ],
};
