<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-geo-aeo-ai-search-visibility.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-geo-aeo-ai-search-visibility'
)

$ErrorActionPreference = 'Stop'
$SkillId = '156'
$SkillSlug = 'mkt-geo-aeo-ai-search-visibility'
$RepoUrl = 'https://github.com/vbc-official/mkt-geo-aeo-ai-search-visibility.git'

$RequiredInputs = @(
    @{ Field = 'Thương hiệu & Nhóm sản phẩm/dịch vụ'; Detail = 'Tên thương hiệu, lĩnh vực hoạt động và các câu hỏi mua hàng phổ biến của khách hàng.' },
    @{ Field = 'Bộ câu hỏi mục tiêu (Prompts)'; Detail = '5-10 câu hỏi thực tế mà khách hàng thường gõ vào ChatGPT/Perplexity/Google để tìm giải pháp.' },
    @{ Field = 'Tài sản nội dung & Uy tín hiện có'; Detail = 'Website, báo chí đã đăng, đánh giá khách hàng, nghiên cứu nội bộ hoặc số liệu độc quyền.' },
    @{ Field = 'Đối thủ đang được AI trích dẫn'; Detail = 'Tên 2-3 đối thủ hoặc trang web thường xuyên xuất hiện trong câu trả lời của AI hiện tại.' }
)
$Checklist = @(
    'Báo cáo AI Visibility Audit hiện tại trên Google AI Overviews, ChatGPT và Perplexity.',
    'Khung tái cấu trúc bài viết chuẩn AEO/GEO (Answer-First, Bảng so sánh, FAQ, Số liệu).',
    'Kế hoạch mở rộng Brand Mentions trên các nguồn bên thứ ba có độ tin cậy cao.',
    'Checklist cấu hình kỹ thuật (`robots.txt`, Schema `@id`, tùy chọn `/llms.txt`) và bộ câu hỏi đo lường hàng tháng.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tối ưu hiện diện thương hiệu trên công cụ tìm kiếm AI (GEO/AEO)'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
