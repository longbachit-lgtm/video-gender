📘 MASTER UX/UI SPEC

AI Video Analysis & Script Generator

I. UX GOAL & DESIGN PRINCIPLES
Product goal:
Help content creators analyze videos and generate high-performing scripts
using AI, with full control over features, tone, and output style.

UX principles:

- Step-by-step clarity: user always knows what to do next
- AI-transparent: show what AI will do and is doing
- Modular: features can be added without breaking UX
- Creator-first: outputs are structured, copyable, reusable

II. GLOBAL PAGE LAYOUT (TEXT VẼ TỔNG THỂ)
┌───────────────────────────────────────────────────────────────┐
│ AI VIDEO ANALYSIS PAGE │
├───────────────────────────────┬───────────────────────────────┤
│ LEFT COLUMN (CONTROL PANEL) │ RIGHT COLUMN (CONTEXT & OUTPUT)│
│ │ │
│ [1. Video Source] │ [2. Video Preview] │
│ │ │
│ [3. AI Feature Selection] │ [6. Analysis Results] │
│ │ │
│ [4. Tone & Style] │ │
│ │ │
│ [5. Primary Action Button] │ │
└───────────────────────────────┴───────────────────────────────┘

III. 1️⃣ VIDEO SOURCE – NGUỒN VIDEO
🎯 UX PURPOSE

Cho người dùng đưa video vào hệ thống và nhận phản hồi rõ ràng.

🧱 TEXT WIRE
[Card: Video Source]
├─ Title: "Nguồn Video"
├─ Upload Area (Drag & Drop)
│ ├─ Upload Icon
│ ├─ Text: "Tải video lên"
│ └─ Subtext: "MP4, MOV • Tối đa 10 phút"
├─ Divider: "HOẶC"
├─ Input Field: "Dán link YouTube"
├─ Button: "Lấy video"
└─ Status Line (dynamic)

🔄 STATES
Idle → Uploading → Processing → Ready → Error

IV. 2️⃣ VIDEO PREVIEW – NGỮ CẢNH VIDEO
🎯 UX PURPOSE

Giữ ngữ cảnh trực quan cho người dùng & AI.

🧱 TEXT WIRE
[Video Preview Panel]
├─ Video Player (16:9)
├─ Timeline Bar
│ ├─ Time markers
│ └─ Draggable selection range
├─ Segment Labels
│ ├─ Hook
│ ├─ Main Content
│ └─ CTA

🧠 UX RULE

- User can select specific segments for AI focus
- If no segment selected → analyze full video

V. 3️⃣ AI FEATURE SELECTION – CHỌN CHỨC NĂNG AI
🎯 UX PURPOSE

Cho creator chỉ định chính xác AI sẽ làm gì.

🧱 TEXT WIRE
[Card: AI Features]
├─ Grid (2 columns)
│
│ [ ] Trích xuất kịch bản
│ → Lấy transcript & chia cảnh
│
│ [ ] Viết lại kịch bản
│ → Tối ưu hook & pacing
│
│ [ ] Phân tích sâu
│ → Phân tích cấu trúc, viral yếu/tốt
│
│ [ ] Đánh giá thumbnail
│ → Gợi ý tăng CTR
│
│ [✓] Kịch bản TikTok
│ → Tạo 3–5 kịch bản ngắn
│
│ [ ] Hook trending
│ → Đề xuất hook viral

🔄 FEATURE TILE STATES
Default:

- Dark card

Hover:

- Lift + glow

Selected:

- Highlight border
- Check icon (top-right)

VI. 4️⃣ TONE & STYLE SELECTOR
🎯 UX PURPOSE

Cho người dùng điều chỉnh “giọng nói” của AI mà không cần prompt tay.

🧱 TEXT WIRE
[Card: Tone & Style]
├─ Title: "Tone & Style"
├─ Chip Group (multi-select)
│
│ ( ) Chuyên nghiệp
│ ( ) Thân thiện
│ ( ) Hài hước
│ ( ) Kích thích
│ ( ) Giáo dục
│ (✓) Storytelling

🧠 UX RULE

- Có thể chọn nhiều tone
- Nếu không chọn → default = Neutral

VII. 5️⃣ PRIMARY ACTION BUTTON – BẮT ĐẦU AI
🎯 UX PURPOSE

Một điểm duy nhất để kích hoạt AI pipeline.

🧱 TEXT WIRE
[Button: BẮT ĐẦU PHÂN TÍCH]

🔄 STATES
Disabled:

- Chưa có video
- Chưa chọn feature

Loading:

- Spinner
- Lock inputs

Success:

- Auto-scroll sang Results

VIII. 6️⃣ ANALYSIS RESULTS – KẾT QUẢ AI
🎯 UX PURPOSE

Hiển thị kết quả AI có cấu trúc – dễ dùng – dễ copy.

🧱 TEXT WIRE
[Results Panel]
├─ Tabs
│ ├─ 🧠 Phân tích
│ ├─ ✍️ Kịch bản
│ ├─ 🎯 Hook
│ ├─ 🖼 Thumbnail
│ └─ 📌 CTA
│
├─ Content Area
│ └─ Structured output
│
└─ Action Bar
├─ Copy
├─ Export
└─ Regenerate

📄 OUTPUT EXAMPLE – KỊCH BẢN TIKTOK
TIKTOK SCRIPT #1
Hook (0–2s):

- "90% người mới làm video sai ngay từ đây..."

Body (2–12s):

- Ý chính 1
- Ý chính 2

CTA (12–15s):

- "Follow để xem phần tiếp theo"

IX. 7️⃣ ITERATION / REFINE – CHỈNH SỬA AI
🎯 UX PURPOSE

Cho phép chỉnh kết quả nhanh mà không chạy lại toàn bộ.

🧱 TEXT WIRE
[Refine Input Box]
Placeholder:
"Muốn chỉnh gì? Ví dụ: ngắn hơn, gắt hơn, thêm drama..."

🧠 UX RULE

- Refine chỉ tác động output hiện tại
- Không phân tích lại video trừ khi user yêu cầu

X. 8️⃣ LANGUAGE SELECTOR – NGÔN NGỮ ĐẦU RA
🧱 TEXT WIRE
[Footer Control]
├─ Label: "Ngôn ngữ đầu ra"
└─ Toggle: [ VI ] [ EN ]

XI. GLOBAL UI RULES (CHO CURSOR)

- Dark theme, modern AI tool
- Cards: rounded, shadow nhẹ
- Buttons: primary nổi bật
- Mọi async action đều có state
- Không output text thô, luôn có cấu trúc

XII. FINAL PROMPT DÙNG CHO CURSOR CODE
Implement the UI strictly based on this UX/UI specification.
Use state-driven components.
Follow the text wireframes exactly.
Do not simplify component hierarchy or states.
Ask before making assumptions.
