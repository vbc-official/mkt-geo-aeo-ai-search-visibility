import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "156",
  "slug": "mkt-geo-aeo-ai-search-visibility",
  "title": "Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)",
  "description": "Xây dựng chiến lược Generative Engine Optimization (GEO) và Answer Engine Optimization (AEO) giúp thương hiệu, sản phẩm và nội dung chuyên môn được các hệ thống AI (Google AI Overviews, ChatGPT Search, Perplexity, Gemini) trích dẫn làm nguồn tin cậy.",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thương hiệu & Nhóm sản phẩm/dịch vụ",
      "detail": "Tên thương hiệu, lĩnh vực hoạt động và các câu hỏi mua hàng phổ biến của khách hàng."
    },
    {
      "field": "Bộ câu hỏi mục tiêu (Prompts)",
      "detail": "5-10 câu hỏi thực tế mà khách hàng thường gõ vào ChatGPT/Perplexity/Google để tìm giải pháp."
    },
    {
      "field": "Tài sản nội dung & Uy tín hiện có",
      "detail": "Website, báo chí đã đăng, đánh giá khách hàng, nghiên cứu nội bộ hoặc số liệu độc quyền."
    },
    {
      "field": "Đối thủ đang được AI trích dẫn",
      "detail": "Tên 2-3 đối thủ hoặc trang web thường xuyên xuất hiện trong câu trả lời của AI hiện tại."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm toán hiện diện AI hiện tại (AI Visibility Baseline)",
      "actions": [
        "Chạy thử bộ 5-10 câu hỏi mục tiêu trên Google AI Overviews, ChatGPT Search và Perplexity để ghi nhận: Thương hiệu có được nhắc tên không, ngữ cảnh tích cực hay trung lập, và AI đang trích dẫn nguồn nào.",
        "Xác định khoảng trống thực thể (Entity Gap): những thuộc tính quan trọng của thương hiệu mà AI đang hiểu sai hoặc chưa có dữ liệu."
      ]
    },
    {
      "stepTitle": "Cấu trúc lại nội dung theo chuẩn Trích dẫn trực tiếp (Answer-First)",
      "actions": [
        "Đặt đoạn trả lời trực diện, súc tích (40-60 từ) ngay dưới mỗi tiêu đề dạng câu hỏi (H2/H3) để LLM dễ dàng bóc tách (chunking).",
        "Bổ sung bảng so sánh (Comparison Table), danh sách gạch đầu dòng có cấu trúc và định nghĩa rõ ràng cho các khái niệm chuyên ngành."
      ]
    },
    {
      "stepTitle": "Tăng mật độ Bằng chứng, Số liệu và Chuyên gia (Information Gain)",
      "actions": [
        "Đưa số liệu thống kê cụ thể, kết quả khảo sát nội bộ, trích dẫn chuyên gia có tên tuổi và nguồn tham chiếu đáng tin cậy vào bài viết.",
        "Tránh viết dài dòng sáo rỗng; mỗi đoạn văn cần cung cấp một luận điểm hoặc dữ kiện mới có thể kiểm chứng."
      ]
    },
    {
      "stepTitle": "Củng cố Tín hiệu Thực thể ngoài Website (Off-page Brand Mentions)",
      "actions": [
        "Xây dựng sự hiện diện đồng nhất trên các nguồn AI hay đọc tại Việt Nam: báo chí chính thống, Wikipedia/Wikidata (nếu đủ điều kiện), diễn đàn chuyên ngành, Reddit, LinkedIn, trang đánh giá uy tín.",
        "Đảm bảo các bài PR, review nhắc tên thương hiệu gắn liền với từ khóa ngành hàng và lợi thế cốt lõi."
      ]
    },
    {
      "stepTitle": "Mở quyền truy cập kỹ thuật và Theo dõi tần suất trích dẫn",
      "actions": [
        "Kiểm tra `robots.txt` để đảm bảo không chặn nhầm bot tìm kiếm AI (như OAI-SearchBot, PerplexityBot) nếu muốn xuất hiện trên kết quả tìm kiếm AI; cân nhắc tạo file `/llms.txt` tóm tắt cấu trúc trang.",
        "Thiết lập lịch kiểm tra lại bộ câu hỏi mục tiêu hàng tháng để đo tỷ lệ Share of Voice trong câu trả lời AI."
      ]
    }
  ],
  "rules": [
    "Cấu trúc Đoạn văn chuẩn GEO (BLUF - Bottom Line Up Front): [Câu khẳng định trả lời trực tiếp câu hỏi] + [1-2 câu giải thích cơ chế/nguyên nhân] + [Số liệu hoặc ví dụ minh họa cụ thể].",
    "Quy tắc 3 Tín hiệu tăng tỷ lệ trích dẫn AI: (1) Số liệu định lượng rõ ràng, (2) Trích dẫn nguồn/chuyên gia xác thực, (3) Bảng biểu so sánh có tiêu chí cụ thể.",
    "Quy tắc Thống nhất Thực thể: Tên thương hiệu + Định nghĩa ngắn + Ngành hàng phải xuất hiện nhất quán trên trang Giới thiệu, Schema Organization và các bài báo bên thứ ba."
  ],
  "pitfalls": [
    "Viết bài SEO nhồi nhét từ khóa dài lê thê 3.000 chữ nhưng không trả lời thẳng vào câu hỏi ở phần đầu.",
    "Chặn toàn bộ bot trong `robots.txt` vì sợ bị cào dữ liệu mà quên mất điều đó cũng chặn luôn khả năng hiển thị trên công cụ tìm kiếm AI.",
    "Bịa đặt số liệu hoặc đánh giá tự phong khiến AI không tin cậy hoặc trích dẫn sai lệch."
  ],
  "checklist": [
    "Báo cáo AI Visibility Audit hiện tại trên Google AI Overviews, ChatGPT và Perplexity.",
    "Khung tái cấu trúc bài viết chuẩn AEO/GEO (Answer-First, Bảng so sánh, FAQ, Số liệu).",
    "Kế hoạch mở rộng Brand Mentions trên các nguồn bên thứ ba có độ tin cậy cao.",
    "Checklist cấu hình kỹ thuật (`robots.txt`, Schema `@id`, tùy chọn `/llms.txt`) và bộ câu hỏi đo lường hàng tháng."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
