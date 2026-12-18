# Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-geo-aeo-ai-search-visibility` | **Giấy phép:** MIT

Xây dựng chiến lược Generative Engine Optimization (GEO) và Answer Engine Optimization (AEO) giúp thương hiệu, sản phẩm và nội dung chuyên môn được các hệ thống AI (Google AI Overviews, ChatGPT Search, Perplexity, Gemini) trích dẫn làm nguồn tin cậy.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Người dùng ngành hàng chuyển dịch sang hỏi trực tiếp ChatGPT, Gemini, Perplexity hoặc đọc Google AI Overviews thay vì bấm vào 10 link xanh truyền thống.
- Thương hiệu muốn trở thành câu trả lời được AI đề xuất khi khách hàng hỏi 'nên chọn đơn vị/sản phẩm nào uy tín tại Việt Nam'.
- Website có traffic giảm do zero-click search và cần điều chỉnh cấu trúc nội dung để giành vị trí trích dẫn (Citation).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-geo-aeo-ai-search-visibility` để thực hiện: Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghiên cứu thực nghiệm về Generative Engine Optimization (GEO): tác động của số liệu thống kê, trích dẫn nguồn uy tín và cấu trúc câu trả lời trực tiếp.
- Tiêu chuẩn Google AI Overviews & Helpful Content (thực thể rõ ràng, bằng chứng E-E-A-T, thông tin nguyên bản).
- Giao thức kiểm soát bot AI (OAI-SearchBot, GPTBot, PerplexityBot, Google-Extended) qua robots.txt và chuẩn `llms.txt`.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thương hiệu & Nhóm sản phẩm/dịch vụ** | Tên thương hiệu, lĩnh vực hoạt động và các câu hỏi mua hàng phổ biến của khách hàng. |
| **Bộ câu hỏi mục tiêu (Prompts)** | 5-10 câu hỏi thực tế mà khách hàng thường gõ vào ChatGPT/Perplexity/Google để tìm giải pháp. |
| **Tài sản nội dung & Uy tín hiện có** | Website, báo chí đã đăng, đánh giá khách hàng, nghiên cứu nội bộ hoặc số liệu độc quyền. |
| **Đối thủ đang được AI trích dẫn** | Tên 2-3 đối thủ hoặc trang web thường xuyên xuất hiện trong câu trả lời của AI hiện tại. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thương hiệu & Nhóm sản phẩm/dịch vụ": "<Tên thương hiệu, lĩnh vực hoạt động và các câu h>",
  "Bộ câu hỏi mục tiêu (Prompts)": "<5-10 câu hỏi thực tế mà khách hàng thường gõ vào>",
  "Tài sản nội dung & Uy tín hiện có": "<Website, báo chí đã đăng, đánh giá khách hàng, n>",
  "Đối thủ đang được AI trích dẫn": "<Tên 2-3 đối thủ hoặc trang web thường xuyên xuất>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm toán hiện diện AI hiện tại (AI Visibility Baseline)
  - Chạy thử bộ 5-10 câu hỏi mục tiêu trên Google AI Overviews, ChatGPT Search và Perplexity để ghi nhận: Thương hiệu có được nhắc tên không, ngữ cảnh tích cực hay trung lập, và AI đang trích dẫn nguồn nào.
  - Xác định khoảng trống thực thể (Entity Gap): những thuộc tính quan trọng của thương hiệu mà AI đang hiểu sai hoặc chưa có dữ liệu.

### Bước 2: Cấu trúc lại nội dung theo chuẩn Trích dẫn trực tiếp (Answer-First)
  - Đặt đoạn trả lời trực diện, súc tích (40-60 từ) ngay dưới mỗi tiêu đề dạng câu hỏi (H2/H3) để LLM dễ dàng bóc tách (chunking).
  - Bổ sung bảng so sánh (Comparison Table), danh sách gạch đầu dòng có cấu trúc và định nghĩa rõ ràng cho các khái niệm chuyên ngành.

### Bước 3: Tăng mật độ Bằng chứng, Số liệu và Chuyên gia (Information Gain)
  - Đưa số liệu thống kê cụ thể, kết quả khảo sát nội bộ, trích dẫn chuyên gia có tên tuổi và nguồn tham chiếu đáng tin cậy vào bài viết.
  - Tránh viết dài dòng sáo rỗng; mỗi đoạn văn cần cung cấp một luận điểm hoặc dữ kiện mới có thể kiểm chứng.

### Bước 4: Củng cố Tín hiệu Thực thể ngoài Website (Off-page Brand Mentions)
  - Xây dựng sự hiện diện đồng nhất trên các nguồn AI hay đọc tại Việt Nam: báo chí chính thống, Wikipedia/Wikidata (nếu đủ điều kiện), diễn đàn chuyên ngành, Reddit, LinkedIn, trang đánh giá uy tín.
  - Đảm bảo các bài PR, review nhắc tên thương hiệu gắn liền với từ khóa ngành hàng và lợi thế cốt lõi.

### Bước 5: Mở quyền truy cập kỹ thuật và Theo dõi tần suất trích dẫn
  - Kiểm tra `robots.txt` để đảm bảo không chặn nhầm bot tìm kiếm AI (như OAI-SearchBot, PerplexityBot) nếu muốn xuất hiện trên kết quả tìm kiếm AI; cân nhắc tạo file `/llms.txt` tóm tắt cấu trúc trang.
  - Thiết lập lịch kiểm tra lại bộ câu hỏi mục tiêu hàng tháng để đo tỷ lệ Share of Voice trong câu trả lời AI.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Cấu trúc Đoạn văn chuẩn GEO (BLUF - Bottom Line Up Front): [Câu khẳng định trả lời trực tiếp câu hỏi] + [1-2 câu giải thích cơ chế/nguyên nhân] + [Số liệu hoặc ví dụ minh họa cụ thể].
- Quy tắc 3 Tín hiệu tăng tỷ lệ trích dẫn AI: (1) Số liệu định lượng rõ ràng, (2) Trích dẫn nguồn/chuyên gia xác thực, (3) Bảng biểu so sánh có tiêu chí cụ thể.
- Quy tắc Thống nhất Thực thể: Tên thương hiệu + Định nghĩa ngắn + Ngành hàng phải xuất hiện nhất quán trên trang Giới thiệu, Schema Organization và các bài báo bên thứ ba.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Viết bài SEO nhồi nhét từ khóa dài lê thê 3.000 chữ nhưng không trả lời thẳng vào câu hỏi ở phần đầu.
- [!] Chặn toàn bộ bot trong `robots.txt` vì sợ bị cào dữ liệu mà quên mất điều đó cũng chặn luôn khả năng hiển thị trên công cụ tìm kiếm AI.
- [!] Bịa đặt số liệu hoặc đánh giá tự phong khiến AI không tin cậy hoặc trích dẫn sai lệch.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo AI Visibility Audit hiện tại trên Google AI Overviews, ChatGPT và Perplexity.
- [ ] Khung tái cấu trúc bài viết chuẩn AEO/GEO (Answer-First, Bảng so sánh, FAQ, Số liệu).
- [ ] Kế hoạch mở rộng Brand Mentions trên các nguồn bên thứ ba có độ tin cậy cao.
- [ ] Checklist cấu hình kỹ thuật (`robots.txt`, Schema `@id`, tùy chọn `/llms.txt`) và bộ câu hỏi đo lường hàng tháng.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-geo-aeo-ai-search-visibility.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-geo-aeo-ai-search-visibility` (Windows) hoặc `~/.gemini/config/plugins/mkt-geo-aeo-ai-search-visibility` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-geo-aeo-ai-search-visibility/` vào `.agents/skills/mkt-geo-aeo-ai-search-visibility` hoặc `.claude/skills/mkt-geo-aeo-ai-search-visibility`.

### Cấu trúc tệp trong Repository
```text
mkt-geo-aeo-ai-search-visibility/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-geo-aeo-ai-search-visibility/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
