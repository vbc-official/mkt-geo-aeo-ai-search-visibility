#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="156"
SKILL_SLUG="mkt-geo-aeo-ai-search-visibility"
REPO_URL="https://github.com/vbc-official/mkt-geo-aeo-ai-search-visibility.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thương hiệu & Nhóm sản phẩm/dịch vụ" "Tên thương hiệu, lĩnh vực hoạt động và các câu hỏi mua hàng phổ biến của khách hàng."
  printf '  - %s: %s\n' "Bộ câu hỏi mục tiêu (Prompts)" "5-10 câu hỏi thực tế mà khách hàng thường gõ vào ChatGPT/Perplexity/Google để tìm giải pháp."
  printf '  - %s: %s\n' "Tài sản nội dung & Uy tín hiện có" "Website, báo chí đã đăng, đánh giá khách hàng, nghiên cứu nội bộ hoặc số liệu độc quyền."
  printf '  - %s: %s\n' "Đối thủ đang được AI trích dẫn" "Tên 2-3 đối thủ hoặc trang web thường xuyên xuất hiện trong câu trả lời của AI hiện tại."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo AI Visibility Audit hiện tại trên Google AI Overviews, ChatGPT và Perplexity."
  printf '%s\n' "2. [ ] Khung tái cấu trúc bài viết chuẩn AEO/GEO (Answer-First, Bảng so sánh, FAQ, Số liệu)."
  printf '%s\n' "3. [ ] Kế hoạch mở rộng Brand Mentions trên các nguồn bên thứ ba có độ tin cậy cao."
  printf '%s\n' "4. [ ] Checklist cấu hình kỹ thuật (`robots.txt`, Schema `@id`, tùy chọn `/llms.txt`) và bộ câu hỏi đo lường hàng tháng."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
