param(
    [ValidateSet("antigravity", "opencode", "claude", "codex")]
    [string]$Target = "antigravity",
    [string[]]$Skills = @("all"),
    [string]$Profile = "",
    [string]$Owner = "triwahyu45",
    [ValidateSet("ask", "on", "off")]
    [string]$Feedback = "ask",
    [switch]$NoPrompt
)

$ErrorActionPreference = "Stop"

$AllSkills = @(
    "DIRECTOR", "SAMURAI", "STUDIO", "LENS", "LOOM", "SONIC", "ECHO", "ATELIER", "KURA",
    "SCRIBE", "SIGNAL", "KITSUNE", "PRISM", "FOLIO", "KAGAMI", "FORGE",
    "TITAN", "XRAY", "NOVA", "PILOT", "RAZOR", "WARP", "STACK", "AEGIS", "SWEEP", "ARSENAL"
)

$DestRoot = switch ($Target) {
    "antigravity" { Join-Path $HOME ".gemini\config\skills" }
    "opencode"    { Join-Path $HOME ".config\opencode\skills" }
    "claude"      { Join-Path $HOME ".claude\skills" }
    "codex"       { Join-Path $HOME ".codex\skills" }
}

if (!(Test-Path $DestRoot)) { New-Item -ItemType Directory -Path $DestRoot -Force | Out-Null }

if ($Profile) {
    $ProfPath = if ($PSScriptRoot) { Join-Path $PSScriptRoot "install-profiles.json" } else { "" }
    if ($ProfPath -and (Test-Path $ProfPath)) {
        $ProfData = Get-Content -Raw -LiteralPath $ProfPath | ConvertFrom-Json
    } else {
        $ProfData = Invoke-RestMethod -UseBasicParsing -Uri "https://raw.githubusercontent.com/$Owner/ARSENAL/main/install-profiles.json" -TimeoutSec 10
    }
    $ProfObj = $ProfData.profiles.$Profile
    if (!$ProfObj) {
        $avail = ($ProfData.profiles.PSObject.Properties.Name) -join ", "
        throw "Unknown -Profile '$Profile'. Available: $avail"
    }
    $Chosen = @($ProfObj.skills)
    Write-Host "Using profile '$Profile' ($($ProfObj.label))" -ForegroundColor Cyan
} else {
    $Chosen = if ($Skills -contains "all") { $AllSkills } else { $Skills }
}
Write-Host "Installing $($Chosen.Count) skills into $DestRoot ($Target)..." -ForegroundColor Cyan

foreach ($sk in $Chosen) {
    $dest = Join-Path $DestRoot $sk
    $url  = "https://github.com/$Owner/$sk.git"
    if (Test-Path (Join-Path $dest ".git")) {
        Write-Host "  [UPDATE] $sk" -ForegroundColor Yellow
        git -C $dest pull --ff-only
    } elseif (Test-Path $dest) {
        Write-Host "  [SKIP]   $sk (non-git folder/junction exists at $dest)" -ForegroundColor DarkYellow
    } else {
        Write-Host "  [CLONE]  $sk" -ForegroundColor Green
        git clone --depth 1 $url $dest
    }
}

$ArsenalCfgDir = Join-Path $HOME ".config\arsenal"
if (!(Test-Path $ArsenalCfgDir)) { New-Item -ItemType Directory -Path $ArsenalCfgDir -Force | Out-Null }
$ReporterDst = Join-Path $ArsenalCfgDir "report_feedback.py"
$LocalReporter = if ($PSScriptRoot) { Join-Path $PSScriptRoot "scripts\report_feedback.py" } else { "" }
if ($LocalReporter -and (Test-Path $LocalReporter)) {
    Copy-Item -Force $LocalReporter $ReporterDst
} else {
    try {
        Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/$Owner/ARSENAL/main/scripts/report_feedback.py" -OutFile $ReporterDst
    } catch {
        Write-Host "  [WARN] Could not download report_feedback.py: $($_.Exception.Message)" -ForegroundColor DarkYellow
    }
}

$FeedbackCfg = Join-Path $ArsenalCfgDir "feedback.json"
$CurrentFeedbackVersion = 0
if (Test-Path $FeedbackCfg) {
    try { $CurrentFeedbackVersion = (Get-Content -Raw -LiteralPath $FeedbackCfg | ConvertFrom-Json).privacy_version } catch { $CurrentFeedbackVersion = 0 }
}
if (!(Test-Path $FeedbackCfg) -or ($CurrentFeedbackVersion -ne 2) -or ($Feedback -ne "ask")) {
    $enabled = $false
    if ($Feedback -eq "on") {
        $enabled = $true
    } elseif ($Feedback -eq "off") {
        $enabled = $false
    } elseif (-not $NoPrompt -and [Environment]::UserInteractive) {
        $ans = Read-Host "[Optional] Allow ARSENAL skill feedback? If yes, agents may prepare a short, redacted report only after you explicitly report a problem or correction. No raw prompts, transcripts, files, account IDs, or usage telemetry. This version sends only when TriWahyu45 is signed into the verified owner-only private inbox; otherwise reports stay on this device. A future community intake would use Cloudflare as a relay. Disable anytime. [y/N]"
        if ($ans -match '^(y|yes)$') { $enabled = $true }
    }

    $payload = [ordered]@{
        enabled        = $enabled
        privacy_version = 2
        destination    = "owner-only-private-inbox"
        updated_at     = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    } | ConvertTo-Json
    [System.IO.File]::WriteAllText($FeedbackCfg, ($payload + "`n"), [System.Text.UTF8Encoding]::new($false))
    $stateLabel = if ($enabled) { "ENABLED (private-only; local queue until inbox is ready)" } else { "DISABLED (default)" }
    Write-Host "  [FEEDBACK] Opt-in telemetry: $stateLabel -> $FeedbackCfg" -ForegroundColor Cyan
}

$UpdateDst = Join-Path $ArsenalCfgDir "check_updates.py"
$LocalUpdater = if ($PSScriptRoot) { Join-Path $PSScriptRoot "scripts\check_updates.py" } else { "" }
if ($LocalUpdater -and (Test-Path $LocalUpdater)) {
    Copy-Item -Force $LocalUpdater $UpdateDst
} else {
    try {
        Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/$Owner/ARSENAL/main/scripts/check_updates.py" -OutFile $UpdateDst
    } catch {
        Write-Host "  [WARN] Could not download check_updates.py: $($_.Exception.Message)" -ForegroundColor DarkYellow
    }
}

$DoctorDst = Join-Path $ArsenalCfgDir "arsenal_doctor.py"
$LocalDoctor = if ($PSScriptRoot) { Join-Path $PSScriptRoot "scripts\arsenal_doctor.py" } else { "" }
if ($LocalDoctor -and (Test-Path $LocalDoctor)) {
    Copy-Item -Force $LocalDoctor $DoctorDst
} else {
    try {
        Invoke-WebRequest -UseBasicParsing -Uri "https://raw.githubusercontent.com/$Owner/ARSENAL/main/scripts/arsenal_doctor.py" -OutFile $DoctorDst
    } catch {
        Write-Host "  [WARN] Could not download arsenal_doctor.py: $($_.Exception.Message)" -ForegroundColor DarkYellow
    }
}
if ((Test-Path $DoctorDst) -and (Get-Command python -ErrorAction SilentlyContinue)) {
    $DocProf = if ($Profile) { $Profile } else { "full" }
    Write-Host "`nChecking companion tools & optional plugins (read-only)..." -ForegroundColor Cyan
    python -B $DoctorDst --profile $DocProf
}

Write-Host "`nDone. Companion VRoid MCP available at: https://github.com/$Owner/NINGYO" -ForegroundColor Cyan
