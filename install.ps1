param(
    [ValidateSet("antigravity", "opencode", "claude", "codex")]
    [string]$Target = "antigravity",
    [string[]]$Skills = @("all"),
    [string]$Owner = "triwahyu45"
)

$ErrorActionPreference = "Stop"

$AllSkills = @(
    "DIRECTOR", "SAMURAI", "STUDIO", "SONIC", "ECHO", "ATELIER", "KURA",
    "SCRIBE", "SIGNAL", "KITSUNE", "PRISM", "KAGAMI", "FORGE",
    "TITAN", "XRAY", "NOVA", "PILOT", "RAZOR", "WARP", "STACK", "AEGIS", "SWEEP"
)

$DestRoot = switch ($Target) {
    "antigravity" { Join-Path $HOME ".gemini\config\skills" }
    "opencode"    { Join-Path $HOME ".config\opencode\skills" }
    "claude"      { Join-Path $HOME ".claude\skills" }
    "codex"       { Join-Path $HOME ".codex\skills" }
}

if (!(Test-Path $DestRoot)) { New-Item -ItemType Directory -Path $DestRoot -Force | Out-Null }

$Chosen = if ($Skills -contains "all") { $AllSkills } else { $Skills }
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

Write-Host "`nDone. Companion VRoid MCP available at: https://github.com/$Owner/NINGYO" -ForegroundColor Cyan
