<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-editing-conciseness-pass.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-editing-conciseness-pass'
)

$ErrorActionPreference = 'Stop'
$SkillId = '419'
$SkillSlug = 'doc-editing-conciseness-pass'
$RepoUrl = 'https://github.com/vbc-official/doc-editing-conciseness-pass.git'

$RequiredInputs = @(
    @{ Field = 'Draft Text'; Detail = 'The full text to line-edit.' },
    @{ Field = 'Target Reduction or Limit'; Detail = 'Desired percentage cut (default 25-35%) or exact word/character ceiling.' },
    @{ Field = 'Voice & Audience'; Detail = 'Desired register (technical, executive, conversational) to preserve.' },
    @{ Field = 'Non-Negotiable Content'; Detail = 'Specific quotes, data points, or legal phrasing that must remain intact.' }
)
$Checklist = @(
    'Tightly line-edited final text.',
    'Before/After word count comparison and reduction percentage.',
    'All original facts, numbers, and required clauses verified intact.',
    'Filler phrases, tautologies, and weak ''There is/It is'' openers removed.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Line-Editing Drafts to Cut Fluff by 30% Without Losing Meaning'
            Category = 'Technical & Business Writing'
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
