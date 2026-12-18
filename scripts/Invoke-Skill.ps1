<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-bug-severity-sla-triage.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-bug-severity-sla-triage'
)

$ErrorActionPreference = 'Stop'
$SkillId = '273'
$SkillSlug = 'pmg-bug-severity-sla-triage'
$RepoUrl = 'https://github.com/vbc-official/pmg-bug-severity-sla-triage.git'

$RequiredInputs = @(
    @{ Field = 'Product & SLA Context'; Detail = 'B2B/B2C model, contractual enterprise SLAs, and current on-call/triage team structure.' },
    @{ Field = 'Current Bug Volume & Backlog'; Detail = 'Weekly incoming bug count, current open bug age, and pain points between Support and Engineering.' },
    @{ Field = 'Issue Tracker & Escalation Tools'; Detail = 'Tools used (Jira, Linear, Zendesk, PagerDuty, Slack) for intake and tracking.' },
    @{ Field = 'Intake Bug Template'; Detail = 'Minimum reproduction details required before engineering accepts a bug.' }
)
$Checklist = @(
    'Sev 1-4 classification rubric with concrete product-specific examples.',
    'SLA table covering Triage Time, Update Cadence, and Target Resolution per tier.',
    'Standardized Bug Intake Template (Repro steps, Expected vs. Actual, Account/Env, Workaround).',
    'Triage rotation schedule, sprint bug-budget policy, and SLA health dashboard metrics.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Consistent Bug Severity Classification and Triage SLAs'
            Category = 'Product Management & Agile'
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
