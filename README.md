# AI Video Analysis & Script Generator

AI-powered web interface for analyzing videos and generating high-performing scripts with full control over features, tone, and output style.

## Features

- 📹 **Video Upload & YouTube**: Drag & drop upload hoặc paste YouTube link
- 🎬 **Video Preview**: Player với timeline và segment selection
- 🤖 **AI Features** (6 tính năng):
  - Trích xuất kịch bản
  - Viết lại kịch bản
  - Phân tích sâu
  - Đánh giá thumbnail
  - Kịch bản TikTok (3-5 scripts)
  - Hook trending
- 🎨 **Tone & Style Selector**: Chọn nhiều tone (Chuyên nghiệp, Thân thiện, Hài hước, Kích thích, Giáo dục, Storytelling)
- 📝 **Structured Output**: Hook, Body, CTA với format rõ ràng
- ✏️ **Refinement**: Chỉnh sửa kết quả nhanh
- 🌐 **Language Toggle**: Chọn ngôn ngữ đầu ra (VI/EN)

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── VideoSourceCard.tsx      # Upload video/YouTube với drag & drop
│   ├── VideoPreviewPanel.tsx    # Video player với timeline
│   ├── FeatureSelectionCard.tsx # Chọn 6 tính năng AI (grid 2 cột)
│   ├── ToneStyleSelector.tsx    # Chọn tone & style (multi-select chips)
│   ├── PrimaryActionButton.tsx  # Nút bắt đầu phân tích
│   ├── AnalysisResultPanel.tsx  # Panel kết quả với 5 tabs
│   └── LanguageSelector.tsx     # Toggle VI/EN
├── App.tsx                       # Main component với state management
├── main.tsx                      # Entry point
└── index.css                     # Global styles
```

## UI/UX Features

- **Dark Theme**: Modern AI tool aesthetic với màu mint green accent
- **State-driven**: Tất cả components đều có states rõ ràng
- **Responsive**: Two-column layout (Control Panel | Context & Output)
- **Interactive**: Hover effects, transitions, loading states
- **Structured Output**: Không bao giờ output text thô, luôn có cấu trúc

## Component States

### Video Source

- Idle → Uploading → Processing → Ready → Error

### Primary Action Button

- Disabled (chưa có video hoặc chưa chọn feature)
- Loading (spinner + lock inputs)
- Success (auto-scroll to results)

### Feature Tiles

- Default: Dark card
- Hover: Lift + glow
- Selected: Highlight border + check icon (top-right)
