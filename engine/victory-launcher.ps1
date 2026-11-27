<#
  VictoryHub - launcher multi-versions pour les forks de VIctory (GTA VI Xbox Series sur PC)

  Sans option : ouvre un menu interactif.
  Chaque version est un depot GitHub clone dans <Root>\versions\<nom>, avec ses propres
  caches/sauvegardes dans <Root>\data\<nom>. On peut en installer plusieurs, lancer celle
  qu'on veut, changer de version, ou tout desinstaller.

  Ligne de commande :
    -Action list
    -Action install   -Url https://github.com/Zettrox/ztrx [-Name x] [-Preset standard|amd] [-ExtraEnv "A=1;B=2"] [-NoLaunch]
    -Action launch    [-Name x]            (sans -Name : la version par defaut)
    -Action update    [-Name x] [-Rebuild]
    -Action uninstall [-Name x] [-KeepSaves] [-Yes]
    -Action uninstall-all [-KeepSaves] [-CleanCargoCache] [-Yes]
    -Action import    -Path D:\un\dossier\deja\installe
    -Action shaders   [-Name x]            (pre-traduit les shaders de shaders.rpf, reprenable)

  Ne desinstalle JAMAIS : Rust, Git, Build Tools, ni les fichiers du jeu.
#>
param(
    [ValidateSet('menu','list','state','install','launch','update','uninstall','uninstall-all','import','shaders')]
    [string]$Action = 'menu',
    [string]$Name = '',
    [string]$Url = '',
    [string]$Path = '',
    [ValidateSet('','standard','amd','nvidia')]
    [string]$Preset = '',
    [string]$ExtraEnv = '',
    [string]$Root = (Join-Path $env:LOCALAPPDATA 'VictoryHub'),
    [string]$GameDir = '',
    [string]$GameExeName = '',
    [ValidateSet('series-s','series-x')]
    [string]$Console = 'series-x',
    [switch]$SmoothMotion,
    [switch]$DryRun,
    [switch]$KeepSaves,
    [switch]$CleanCargoCache,
    [switch]$NoTweaks,
    [switch]$Rebuild,
    [switch]$NoLaunch,
    [switch]$Yes
)

$ErrorActionPreference = 'Continue'
$UrlRegex = '^https://github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+?)(?:\.git)?/?$'
$HubFile  = Join-Path $Root 'hub.json'
$AmdSkip  = '4e35b816f2f91d68,b3ba0ef9ee352720,5d627391703fcb4c,ec6e4c363cf9ef2b,c89489afd89ee7f0,45f081396c2c59ba,63083c777948927a,0bd4d80ad23b106b'
$Known = @(
    @{ label = 'trustno1-coder/VIctory-NVIDIA (NVIDIA RTX, play-nvidia)'; url = 'https://github.com/trustno1-coder/VIctory-NVIDIA' },
    @{ label = 'Belobug/VIctory-Belobug-AMD  (cartes AMD Radeon)';         url = 'https://github.com/Belobug/VIctory-Belobug-AMD' },
    @{ label = 'Zettrox/ztrx                 (NVIDIA RTX serie 20+)';      url = 'https://github.com/Zettrox/ztrx' },
    @{ label = 'fxceless/victory-gta6';                                     url = 'https://github.com/fxceless/victory-gta6' }
)
$script:PrereqsOk = $false

# ---------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------
function Info($m)  { Write-Host "[INFO] $m" -ForegroundColor Cyan }
function Ok($m)    { Write-Host "[ OK ] $m" -ForegroundColor Green }
function Warn($m)  { Write-Host "[WARN] $m" -ForegroundColor Yellow }
function Fail($m)  { throw $m }
function Has($cmd) { return [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
function FullPath($p) { return [System.IO.Path]::GetFullPath($p).TrimEnd('\') }
function Ask-YesNo($q) {
    if ($Yes) { return $true }
    $r = Read-Host "$q (o/N)"
    return ($r -match '^[oOyY]')
}
function Get-GpuNames {
    try { return ((Get-CimInstance Win32_VideoController | ForEach-Object { $_.Name }) -join ', ') }
    catch { return 'inconnue' }
}
function Parse-Env([string]$s) {
    $h = @{}
    if ($s) {
        foreach ($p in ($s -split ';')) {
            $i = $p.IndexOf('=')
            if ($i -gt 0) { $h[$p.Substring(0, $i).Trim()] = $p.Substring($i + 1).Trim() }
        }
    }
    return $h
}

# ---------------------------------------------------------------
# Registre (hub.json)
# ---------------------------------------------------------------
function New-Hub {
    return [pscustomobject]@{
        gameDir      = ''
        gameExeName  = 'game_scarlett_master.exe'
        active       = ''
        versions     = @()
    }
}
function Load-Hub {
    $h = $null
    if (Test-Path -LiteralPath $HubFile) {
        try { $h = Get-Content -LiteralPath $HubFile -Raw | ConvertFrom-Json } catch { Warn "hub.json illisible, il sera recree." }
    }
    if ($null -eq $h) { $h = New-Hub }
    if ($null -eq $h.versions) { $h.versions = @() } else { $h.versions = @($h.versions) }
    return $h
}
function Save-Hub {
    New-Item -ItemType Directory -Force -Path $Root | Out-Null
    $json = ConvertTo-Json -InputObject $script:Hub -Depth 6
    Set-Content -LiteralPath $HubFile -Value $json -Encoding UTF8
}
function Get-Version([string]$n) {
    foreach ($v in @($script:Hub.versions)) { if ($v.name -eq $n) { return $v } }
    return $null
}
function Get-Exe($v) { return (Join-Path $v.path ('target\' + $v.build + '\victory.exe')) }
function Set-Prop($o, [string]$n, $val) {
    if ($o.PSObject.Properties[$n]) { $o.$n = $val } else { Add-Member -InputObject $o -NotePropertyName $n -NotePropertyValue $val }
}

function Show-List {
    $vs = @($script:Hub.versions)
    if ($vs.Count -eq 0) { Write-Host '  (aucune version installee)'; return }
    for ($i = 0; $i -lt $vs.Count; $i++) {
        $v = $vs[$i]
        $built = if (Test-Path -LiteralPath (Get-Exe $v)) { 'compilee' } else { 'a compiler' }
        $def = if ($v.name -eq $script:Hub.active) { '  <- defaut' } else { '' }
        Write-Host ("  [{0}] {1}   ({2}, {3}){4}" -f ($i + 1), $v.name, $v.preset, $built, $def)
    }
}
function Pick-Version([string]$prompt) {
    $vs = @($script:Hub.versions)
    if ($vs.Count -eq 0) { Fail 'Aucune version installee.' }
    if ($vs.Count -eq 1) { return $vs[0] }
    Show-List
    $n = Read-Host $prompt
    if ($n -match '^\d+$' -and [int]$n -ge 1 -and [int]$n -le $vs.Count) { return $vs[[int]$n - 1] }
    Fail 'Choix invalide.'
}
function Resolve-Version([string]$n, [string]$prompt) {
    if ($n) {
        $v = Get-Version $n
        if (-not $v) { Fail "Version inconnue : $n" }
        return $v
    }
    return (Pick-Version $prompt)
}

# ---------------------------------------------------------------
# Prerequis (Git, Build Tools C++, Rust)
# ---------------------------------------------------------------
function Ensure-Prereqs {
    if ($script:PrereqsOk) { return }

    if (-not (Has git)) {
        if (Has winget) {
            Info 'Installation de Git via winget...'
            winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements | Out-Host
            $env:Path += ";$env:ProgramFiles\Git\cmd"
        }
        if (-not (Has git)) { Fail 'Git introuvable. Installe-le depuis https://git-scm.com puis relance.' }
    }

    $vswhere = Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer\vswhere.exe'
    $hasVc = $false
    if (Test-Path $vswhere) {
        $p = & $vswhere -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -latest -property installationPath 2>$null
        if ($p) { $hasVc = $true }
    }
    if (-not $hasVc) {
        if (Has winget) {
            Warn 'Outils C++ absents. Installation via winget (plusieurs Go, UAC possible)...'
            winget install --id Microsoft.VisualStudio.2022.BuildTools -e --accept-package-agreements --accept-source-agreements --override '--passive --wait --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended' | Out-Host
        } else {
            Fail 'Build Tools C++ absents. Installe "Build Tools for Visual Studio" (Developpement Desktop en C++) puis relance.'
        }
    }

    $cargoBin = Join-Path $env:USERPROFILE '.cargo\bin'
    if (-not (Has cargo)) { $env:Path = "$cargoBin;$env:Path" }
    if (-not (Has cargo)) {
        if (Has winget) {
            Info 'Installation de Rust (rustup) via winget...'
            winget install --id Rustlang.Rustup -e --accept-package-agreements --accept-source-agreements | Out-Host
            $env:Path = "$cargoBin;$env:Path"
        }
        if (-not (Has cargo)) { Fail 'Rust introuvable. Installe-le depuis https://rustup.rs puis relance.' }
    }

    $script:PrereqsOk = $true
    Ok 'Git, outils C++ et Rust presents.'
}

# ---------------------------------------------------------------
# Compilation / installation / mise a jour
# ---------------------------------------------------------------
function Build-Version($v) {
    Ensure-Prereqs
    Info "Compilation de $($v.name) ($($v.build)). Ca peut etre long la premiere fois..."
    Push-Location $v.path
    try {
        if ($v.build -eq 'diag') {
            if ($v.preset -eq 'nvidia') {
                cargo build --locked --profile diag -p victory --features diagnostics | Out-Host
            } else {
                cargo build --profile diag -p victory --features diagnostics | Out-Host
            }
        } else {
            cargo build --release -p victory | Out-Host
        }
        if ($LASTEXITCODE -ne 0) { Fail 'La compilation a echoue (voir les erreurs ci-dessus).' }
    } finally { Pop-Location }
    Ok 'Compilation terminee.'
    Set-Prop $v 'shadersDone' $false
    if (Get-Version $v.name) { Save-Hub }
}

function Install-Version([string]$url, [string]$name, [string]$preset, [string]$extraEnv) {
    $m = [regex]::Match($url.Trim(), $UrlRegex)
    if (-not $m.Success) { Fail 'Lien invalide. Format attendu : https://github.com/auteur/depot' }
    $url = 'https://github.com/' + $m.Groups[1].Value + '/' + $m.Groups[2].Value

    if (-not $name) {
        $name = (($m.Groups[1].Value + '-' + $m.Groups[2].Value) -replace '[^A-Za-z0-9._-]', '-').ToLower()
    }
    if (Get-Version $name) { Fail "La version '$name' existe deja (utilise update, ou desinstalle-la d'abord)." }

    $path = Join-Path (Join-Path $Root 'versions') $name
    if (Test-Path -LiteralPath $path) { Fail "Le dossier existe deja : $path" }

    if (-not $preset) {
        $auto = 'standard'
        if ($url -match 'AMD') { $auto = 'amd' }
        elseif ($url -match 'NVIDIA') { $auto = 'nvidia' }
        if ($Yes -or $Action -ne 'menu') {
            $preset = $auto
        } else {
            Write-Host ''
            Write-Host '  Profil de build/lancement :'
            Write-Host '    1. standard : build release, aucun reglage special'
            Write-Host '    2. amd      : build diag + reglages du README du fork Belobug (Radeon)'
            Write-Host '    3. nvidia   : build diag (--locked) pour VIctory-NVIDIA'
            $def = if ($auto -eq 'amd') { '2' } elseif ($auto -eq 'nvidia') { '3' } else { '1' }
            $c = Read-Host "  Choix (Entree = $def)"
            if (-not $c) { $c = $def }
            $preset = if ($c -eq '2') { 'amd' } elseif ($c -eq '3') { 'nvidia' } else { 'standard' }
        }
    }

    $gpu = Get-GpuNames
    Info "Carte(s) graphique(s) detectee(s) : $gpu"
    if ($preset -eq 'amd' -and $gpu -notmatch 'AMD|Radeon') {
        Warn 'Le profil amd est pense pour une carte AMD Radeon, et ta carte ne semble pas en etre une.'
    }

    Write-Host ''
    Write-Host "  Depot   : $url" -ForegroundColor Yellow
    Write-Host "  Version : $name   (profil $preset)" -ForegroundColor Yellow
    Warn 'Tu vas telecharger et COMPILER du code tiers, qui s''executera ensuite sur ton PC avec tes droits.'
    Warn 'Verifie que tu fais confiance a l''auteur du depot.'
    if (-not (Ask-YesNo 'Installer ?')) { Info 'Annule.'; return $null }

    Ensure-Prereqs

    New-Item -ItemType Directory -Force -Path (Split-Path $path -Parent) | Out-Null
    Info "Clonage dans $path ..."
    git clone $url $path | Out-Host
    if ($LASTEXITCODE -ne 0) { Fail 'Le clonage a echoue.' }

    $build = if ($preset -eq 'amd' -or $preset -eq 'nvidia') { 'diag' } else { 'release' }
    $dataBase = Join-Path (Join-Path $Root 'data') $name
    $entry = [pscustomobject]@{
        name        = $name
        url         = $url
        path        = $path
        preset      = $preset
        build       = $build
        cacheDir    = (Join-Path $dataBase 'cache')
        dataDir     = (Join-Path $dataBase 'data')
        env         = $extraEnv
        installedAt = (Get-Date).ToString('yyyy-MM-dd HH:mm')
        shadersDone = $false
    }

    try {
        Build-Version $entry
    } catch {
        Warn "Installation incomplete : $($_.Exception.Message)"
        Warn "Le depot est clone dans $path. Relance 'update' apres avoir corrige le probleme, ou desinstalle-le."
    }

    $script:Hub.versions = @($script:Hub.versions) + $entry
    if (-not $script:Hub.active) { $script:Hub.active = $name }
    Save-Hub
    Ok "Version '$name' enregistree."
    return $entry
}

function Update-Version($v) {
    if (-not (Test-Path -LiteralPath (Join-Path $v.path '.git'))) { Fail "Pas un depot git : $($v.path)" }
    Ensure-Prereqs
    $before = git -C $v.path rev-parse HEAD
    Info "Mise a jour de $($v.name) (git pull --ff-only)..."
    git -C $v.path pull --ff-only | Out-Host
    if ($LASTEXITCODE -ne 0) { Fail 'git pull a echoue (modifications locales ou historique reecrit ?).' }
    $after = git -C $v.path rev-parse HEAD
    if (($before -eq $after) -and (-not $Rebuild) -and (Test-Path -LiteralPath (Get-Exe $v))) {
        Ok 'Deja a jour.'
        return
    }
    Build-Version $v
}

function Import-Version([string]$path) {
    $path = FullPath $path
    if (-not (Test-Path -LiteralPath (Join-Path $path 'Cargo.toml'))) { Fail "Pas un projet Rust (Cargo.toml absent) : $path" }
    $n = ((Split-Path $path -Leaf) -replace '[^A-Za-z0-9._-]', '-').ToLower()
    if (Get-Version $n) { Fail "La version '$n' est deja enregistree." }

    $url = ''
    if (Test-Path -LiteralPath (Join-Path $path '.git')) {
        $u = git -C $path remote get-url origin 2>$null
        if ($u) { $url = [string]$u }
    }
    $preset = if ($url -match 'AMD' -or $n -match 'amd') { 'amd' } else { 'standard' }
    $build = 'release'
    if (Test-Path -LiteralPath (Join-Path $path 'target\diag\victory.exe')) { $build = 'diag' }
    elseif ($preset -eq 'amd' -and -not (Test-Path -LiteralPath (Join-Path $path 'target\release\victory.exe'))) { $build = 'diag' }

    $dataBase = Join-Path (Join-Path $Root 'data') $n
    $cache = Join-Path $dataBase 'cache'
    $data  = Join-Path $dataBase 'data'
    if ((-not $Yes) -and (Test-Path 'D:\victory-data')) {
        Write-Host "  Un ancien dossier de donnees existe : D:\victory-data"
        $c = Read-Host '  Le reutiliser pour cette version (garde tes sauvegardes) ? (o/N)'
        if ($c -match '^[oOyY]') {
            $cache = 'D:\victory-data\cache'
            $data  = 'D:\victory-data\data'
        }
    }

    $entry = [pscustomobject]@{
        name = $n; url = $url; path = $path; preset = $preset; build = $build
        cacheDir = $cache; dataDir = $data; env = ''
        installedAt = (Get-Date).ToString('yyyy-MM-dd HH:mm')
    }
    $script:Hub.versions = @($script:Hub.versions) + $entry
    if (-not $script:Hub.active) { $script:Hub.active = $n }
    Save-Hub
    Ok "Version importee : '$n' (profil $preset, build $build)."
}

# ---------------------------------------------------------------
# Lancement
# ---------------------------------------------------------------
function Get-LaunchVars($v, [bool]$pathsOnly) {
    New-Item -ItemType Directory -Force -Path $v.cacheDir, $v.dataDir | Out-Null
    $vars = @{}
    $vars['VICTORY_GAME_DIR']  = $script:Hub.gameDir
    $vars['VICTORY_CACHE_DIR'] = $v.cacheDir
    $vars['VICTORY_DATA_DIR']  = $v.dataDir
    if (-not $pathsOnly) {
        if (($v.preset -eq 'amd') -and (-not $NoTweaks)) {
            $vars['VICTORY_PRESENT_TARGET'] = '1x1:1'
            $vars['VICTORY_HAIR'] = '1'
            if ($v.build -eq 'diag') { $vars['VICTORY_SKIP_PIPELINES'] = $AmdSkip }
            Info 'Reglages du fork AMD actifs.'
        }
        $extra = Parse-Env $v.env
        foreach ($k in $extra.Keys) { $vars[$k] = $extra[$k] }
        $cliExtra = Parse-Env $ExtraEnv
        foreach ($k in $cliExtra.Keys) { $vars[$k] = $cliExtra[$k] }
        if (-not $vars.ContainsKey('VICTORY_WINDOWS_BAR_MB')) {
            $ram = try { (Get-CimInstance Win32_ComputerSystem -ErrorAction Stop).TotalPhysicalMemory } catch { 0 }
            if ($ram -gt 0 -and $ram -lt 24GB) {
                $vars['VICTORY_WINDOWS_BAR_MB'] = '3072'
                Info "RAM < 24 Go detectee : VICTORY_WINDOWS_BAR_MB=3072 active."
            }
        }
    }
    return $vars
}

function Launch-Version($v) {
    $gameExe = Join-Path $script:Hub.gameDir $script:Hub.gameExeName
    if (-not $DryRun) {
        if (-not (Test-Path -LiteralPath $gameExe)) {
            Fail "Executable du jeu introuvable : $gameExe  (change le dossier du jeu : menu C, ou -GameDir)"
        }
        if (-not (Test-Path -LiteralPath (Join-Path $script:Hub.gameDir 'appdata0.rpf'))) {
            Warn 'appdata0.rpf absent a cote de l''executable : le jeu plante sans lui d''apres les README.'
        }
        if (-not (Test-Path -LiteralPath $v.path)) { Fail "Dossier de la version introuvable : $($v.path)" }
    }

    $exe = Get-Exe $v
    if (-not $DryRun -and -not (Test-Path -LiteralPath $exe)) {
        Warn 'Cette version n''est pas encore compilee.'
        Build-Version $v
    }
    if ((Get-Process -Name 'victory','victory_sm' -ErrorAction SilentlyContinue)) { Fail 'victory.exe tourne deja. Ferme-le avant de relancer.' }

    if ($SmoothMotion) {
        $sm = Join-Path (Split-Path $exe) 'victory_sm.exe'
        if (-not $DryRun) {
            if (-not (Test-Path $sm) -or (Get-Item $sm).LastWriteTime -lt (Get-Item $exe).LastWriteTime) {
                Copy-Item $exe $sm -Force
            }
        }
        $exe = $sm
    }

    if (-not $DryRun -and -not $v.shadersDone) {
        Write-Host ''
        if ($Action -eq 'menu') {
            Warn 'Les shaders de cette version ne sont pas encore pre-traduits (conseille par le README).'
            $r = Read-Host 'Les traduire maintenant avant de lancer ? (O/n)'
            if ($r -notmatch '^[nN]') { Translate-Shaders $v }
        } else {
            Warn 'Shaders non pre-traduits : lance -Action shaders pour eviter un tres long premier chargement.'
        }
    }

    $vars = Get-LaunchVars $v $false
    if ($DryRun) {
        Write-Host "[DRY-RUN] Exe  : $exe"
        Write-Host "[DRY-RUN] Args : run `"$gameExe`" --execute --console $Console"
        foreach ($k in ($vars.Keys | Sort-Object)) { Write-Host "[DRY-RUN] Env  : $k=$($vars[$k])" }
        return
    }
    foreach ($k in $vars.Keys) { [Environment]::SetEnvironmentVariable($k, $vars[$k], 'Process') }

    Write-Host ''
    Warn 'Rappels : 20-24 Go de RAM, 1-5 images/s, reset du pilote graphique (ecrans noirs) possible.'
    Warn 'Apres une compilation, le premier chargement peut rester fige plusieurs minutes (traduction des shaders).'
    Write-Host ''
    Info "Lancement de '$($v.name)' (--console $Console)..."

    $code = $null
    Push-Location $v.path
    try {
        & $exe run $gameExe --execute --console $Console | Out-Host
        $code = $LASTEXITCODE
    } finally {
        Pop-Location
        foreach ($k in $vars.Keys) { [Environment]::SetEnvironmentVariable($k, $null, 'Process') }
    }
    Info "Le jeu s'est ferme (code $code)."
}

function Translate-Shaders($v) {
    $rpf = Join-Path $script:Hub.gameDir 'shaders.rpf'
    if (-not (Test-Path -LiteralPath $rpf)) { Fail "shaders.rpf introuvable : $rpf" }
    if (-not (Test-Path -LiteralPath $v.path)) { Fail "Dossier de la version introuvable : $($v.path)" }
    $exe = Get-Exe $v
    if (-not (Test-Path -LiteralPath $exe)) {
        Warn 'Cette version n''est pas encore compilee.'
        Build-Version $v
    }
    if (Get-Process -Name 'victory' -ErrorAction SilentlyContinue) { Fail 'victory.exe tourne deja. Ferme-le avant.' }

    # Memes dossiers de cache/donnees qu'au lancement, pour que le jeu retrouve les shaders traduits.
    $vars = Get-LaunchVars $v $true
    foreach ($k in $vars.Keys) { [Environment]::SetEnvironmentVariable($k, $vars[$k], 'Process') }

    Info "Traduction des shaders de '$($v.name)' (quelques minutes)."
    Info 'Tu peux interrompre (Ctrl+C) et reprendre plus tard : la progression est conservee d''apres le README.'
    $code = $null
    Push-Location $v.path
    try {
        & $exe shaders $rpf | Out-Host
        $code = $LASTEXITCODE
    } finally {
        Pop-Location
        foreach ($k in $vars.Keys) { [Environment]::SetEnvironmentVariable($k, $null, 'Process') }
    }
    if ($code -eq 0) {
        Set-Prop $v 'shadersDone' $true
        Save-Hub
        Ok 'Shaders traduits.'
    } else {
        Warn "Traduction terminee avec le code $code (interrompue ?). Relance l'option S pour reprendre."
    }
}

# ---------------------------------------------------------------
# Desinstallation
# ---------------------------------------------------------------
function Invoke-Removal([string[]]$paths) {
    $gameFull = FullPath $script:Hub.gameDir
    $rootFull = FullPath $Root
    $scriptFull = ''
    if ($PSScriptRoot) { $scriptFull = FullPath $PSScriptRoot }

    $safe = @()
    foreach ($t in $paths) {
        if (-not $t) { continue }
        $full = FullPath $t
        if ($gameFull -eq $full -or $gameFull.StartsWith($full + '\')) {
            Write-Host "IGNORE (contient le jeu) : $t" -ForegroundColor Red
        } elseif ($full.Length -le 3) {
            Write-Host "IGNORE (racine de disque) : $t" -ForegroundColor Red
        } elseif ($full -eq $rootFull -or $rootFull.StartsWith($full + '\')) {
            Write-Host "IGNORE (dossier du hub ou parent) : $t" -ForegroundColor Red
        } elseif ($scriptFull -and ($scriptFull -eq $full -or $scriptFull.StartsWith($full + '\'))) {
            Write-Host "IGNORE (contient ce launcher, deplace-le ailleurs) : $t" -ForegroundColor Red
        } else {
            $safe += $full
        }
    }
    $existing = @($safe | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -Unique)
    if ($existing.Count -eq 0) { Ok 'Rien a supprimer sur le disque.'; return $true }

    Write-Host ''
    Write-Host 'Dossiers qui seront supprimes :' -ForegroundColor Yellow
    $existing | ForEach-Object { Write-Host "  $_" }
    Write-Host 'Conserves : Rust, Git, Build Tools, fichiers du jeu.' -ForegroundColor Green
    if (-not (Ask-YesNo 'Continuer ?')) { Info 'Annule.'; return $false }

    Get-Process -Name 'victory' -ErrorAction SilentlyContinue | ForEach-Object {
        Info "Arret de victory (PID $($_.Id))..."
        Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
    }
    Start-Sleep -Seconds 2
    Set-Location $env:USERPROFILE

    $failed = @()
    foreach ($d in $existing) {
        Info "Suppression de $d ..."
        Remove-Item -LiteralPath $d -Recurse -Force -ErrorAction SilentlyContinue
        if (Test-Path -LiteralPath $d) {
            Start-Sleep -Seconds 3
            Remove-Item -LiteralPath $d -Recurse -Force -ErrorAction SilentlyContinue
        }
        if (Test-Path -LiteralPath $d) { $failed += $d }
    }
    if ($failed.Count -gt 0) {
        Write-Host 'Dossiers non supprimes (fichiers verrouilles) :' -ForegroundColor Red
        $failed | ForEach-Object { Write-Host "  $_" }
        Write-Host 'Ferme les programmes qui les utilisent (Explorateur, antivirus) ou redemarre le PC, puis recommence.'
        return $false
    }
    return $true
}

function Remove-EmptyDataParent([string]$dir) {
    if (-not $dir) { return }
    $parent = Split-Path $dir -Parent
    $dataRoot = FullPath (Join-Path $Root 'data')
    if ($parent -and (FullPath $parent).StartsWith($dataRoot + '\') -and (Test-Path -LiteralPath $parent)) {
        if (-not (Get-ChildItem -LiteralPath $parent -Force -ErrorAction SilentlyContinue)) {
            Remove-Item -LiteralPath $parent -Force -ErrorAction SilentlyContinue
        }
    }
}

function Uninstall-Version($v, [bool]$keepSaves) {
    $others = @($script:Hub.versions | Where-Object { $_.name -ne $v.name })
    $paths = @($v.path)

    $dirs = @($v.cacheDir)
    if (-not $keepSaves) { $dirs += $v.dataDir }
    foreach ($d in $dirs) {
        $shared = $others | Where-Object { $_.cacheDir -eq $d -or $_.dataDir -eq $d }
        if ($shared) { Warn "Dossier partage avec une autre version, conserve : $d" } else { $paths += $d }
    }
    if (-not $keepSaves) {
        Write-Host "Attention : les sauvegardes de '$($v.name)' seront supprimees." -ForegroundColor Yellow
    }

    if (-not (Invoke-Removal $paths)) { return }

    $script:Hub.versions = @($script:Hub.versions | Where-Object { $_.name -ne $v.name })
    if ($script:Hub.active -eq $v.name) {
        $next = @($script:Hub.versions)
        $script:Hub.active = if ($next.Count -gt 0) { $next[0].name } else { '' }
    }
    Save-Hub
    foreach ($d in $dirs) { Remove-EmptyDataParent $d }
    Ok "Version '$($v.name)' desinstallee."
}

function Uninstall-All([bool]$keepSaves, [bool]$cleanCargo) {
    $paths = @()
    foreach ($v in @($script:Hub.versions)) {
        $paths += $v.path
        $paths += $v.cacheDir
        if (-not $keepSaves) { $paths += $v.dataDir }
    }
    $paths += (Join-Path $Root 'versions')
    if (-not $keepSaves) { $paths += (Join-Path $Root 'data') }
    $paths += (Join-Path $env:LOCALAPPDATA 'victory')
    if ($cleanCargo) {
        $paths += (Join-Path $env:USERPROFILE '.cargo\registry')
        $paths += (Join-Path $env:USERPROFILE '.cargo\git')
    }
    if (-not $keepSaves) {
        Write-Host 'Attention : toutes les sauvegardes du jeu gerees par ce hub seront supprimees.' -ForegroundColor Yellow
    }
    if (-not (Invoke-Removal $paths)) { return }

    $script:Hub.versions = @()
    $script:Hub.active = ''
    Save-Hub
    Ok 'Tout est desinstalle. Rust, Git et le jeu sont intacts.'
}

# ---------------------------------------------------------------
# Menu interactif
# ---------------------------------------------------------------
function Install-Interactive {
    Write-Host ''
    Write-Host '  Installer depuis un lien GitHub :'
    for ($i = 0; $i -lt $Known.Count; $i++) { Write-Host ("    {0}. {1}" -f ($i + 1), $Known[$i].label) }
    Write-Host ("    {0}. Coller un autre lien" -f ($Known.Count + 1))
    $c = Read-Host '  Choix'
    $url = ''
    if ($c -match '^\d+$' -and [int]$c -ge 1 -and [int]$c -le $Known.Count) { $url = $Known[[int]$c - 1].url }
    elseif ($c -match '^\d+$' -and [int]$c -eq ($Known.Count + 1)) { $url = Read-Host '  Lien GitHub (https://github.com/auteur/depot)' }
    elseif ($c -match '^https://') { $url = $c }
    else { Fail 'Choix invalide.' }

    $entry = Install-Version $url '' '' ''
    if ($entry -and (Ask-YesNo 'Lancer cette version maintenant ?')) { Launch-Version $entry }
}

function Show-Menu {
    while ($true) {
        Clear-Host
        Write-Host '==================================================' -ForegroundColor Cyan
        Write-Host '   VictoryHub - launcher multi-versions'            -ForegroundColor Cyan
        Write-Host '==================================================' -ForegroundColor Cyan
        Write-Host ("  GPU  : " + (Get-GpuNames))
        Write-Host ("  Jeu  : " + (Join-Path $script:Hub.gameDir $script:Hub.gameExeName))
        Write-Host ("  Hub  : " + $Root)
        Write-Host ''
        Write-Host '  Versions installees :'
        Show-List
        $legacy = @('D:\VIctory-Belobug-AMD', 'D:\victory-gta6') | Where-Object {
            (Test-Path -LiteralPath $_) -and -not (@($script:Hub.versions) | Where-Object { (FullPath $_.path) -eq (FullPath $_) })
        }
        if ($legacy) { Write-Host ("  (dossiers existants detectes, importables avec J : " + ($legacy -join ', ') + ")") -ForegroundColor DarkYellow }
        Write-Host ''
        Write-Host '  [Entree] ou [numero]  Lancer (defaut / cette version)'
        Write-Host '  I  Installer depuis un lien GitHub'
        Write-Host '  S  Pre-traduire les shaders d''une version (conseille)'
        Write-Host '  U  Mettre a jour une version'
        Write-Host '  A  Choisir la version par defaut'
        Write-Host '  D  Desinstaller une version'
        Write-Host '  X  Tout desinstaller'
        Write-Host '  V  Variables d''environnement d''une version'
        Write-Host '  J  Importer un dossier deja installe'
        Write-Host '  C  Changer le dossier du jeu'
        Write-Host '  Q  Quitter'
        Write-Host ''
        $c = (Read-Host 'Choix').Trim().ToUpper()

        try {
            if ($c -eq 'Q') { return }
            elseif ($c -eq '') {
                $vs = @($script:Hub.versions)
                if ($vs.Count -eq 0) { Install-Interactive }
                else {
                    $v = Get-Version $script:Hub.active
                    if (-not $v) { $v = $vs[0] }
                    Launch-Version $v
                }
            }
            elseif ($c -match '^\d+$') {
                $vs = @($script:Hub.versions)
                if ([int]$c -ge 1 -and [int]$c -le $vs.Count) { Launch-Version $vs[[int]$c - 1] }
                else { Fail 'Numero invalide.' }
            }
            elseif ($c -eq 'I') { Install-Interactive }
            elseif ($c -eq 'S') { $v = Pick-Version 'Version (numero)'; Translate-Shaders $v }
            elseif ($c -eq 'U') { $v = Pick-Version 'Version a mettre a jour (numero)'; Update-Version $v }
            elseif ($c -eq 'A') {
                $v = Pick-Version 'Version par defaut (numero)'
                $script:Hub.active = $v.name; Save-Hub; Ok "Version par defaut : $($v.name)"
            }
            elseif ($c -eq 'D') {
                $v = Pick-Version 'Version a desinstaller (numero)'
                $keep = $false
                $r = Read-Host 'Garder les sauvegardes du jeu ? (O/n)'
                if ($r -notmatch '^[nN]') { $keep = $true }
                Uninstall-Version $v $keep
            }
            elseif ($c -eq 'X') {
                $keep = $false
                $r = Read-Host 'Garder les sauvegardes du jeu ? (O/n)'
                if ($r -notmatch '^[nN]') { $keep = $true }
                $cc = $false
                $r2 = Read-Host 'Vider aussi le cache des bibliotheques Rust (~\.cargo) ? (o/N)'
                if ($r2 -match '^[oOyY]') { $cc = $true }
                Uninstall-All $keep $cc
            }
            elseif ($c -eq 'V') {
                $v = Pick-Version 'Version (numero)'
                Write-Host "  Variables actuelles : [$($v.env)]"
                Write-Host '  Format : NOM=valeur;NOM2=valeur2   (ex. VICTORY_RELAY=2)   - "-" pour vider'
                $n = Read-Host '  Nouvelles variables (Entree = inchanger)'
                if ($n -eq '-') { $v.env = '' ; Save-Hub; Ok 'Variables videes.' }
                elseif ($n) { $v.env = $n; Save-Hub; Ok 'Variables enregistrees.' }
            }
            elseif ($c -eq 'J') {
                $p = Read-Host 'Chemin du dossier deja installe (ex. D:\VIctory-Belobug-AMD)'
                Import-Version $p
            }
            elseif ($c -eq 'C') {
                $g = Read-Host "Dossier du jeu (Entree = $($script:Hub.gameDir))"
                if ($g) { $script:Hub.gameDir = $g }
                $e = Read-Host "Nom de l'exe (Entree = $($script:Hub.gameExeName))"
                if ($e) { $script:Hub.gameExeName = $e }
                Save-Hub; Ok 'Enregistre.'
            }
            else { Warn 'Choix inconnu.' }
        } catch {
            Write-Host "[ERR ] $($_.Exception.Message)" -ForegroundColor Red
        }
        Write-Host ''
        Read-Host 'Entree pour revenir au menu' | Out-Null
    }
}

# ---------------------------------------------------------------
# Point d'entree
# ---------------------------------------------------------------
$script:Hub = Load-Hub
$dirty = $false
if ($GameDir)     { $script:Hub.gameDir = $GameDir; $dirty = $true }
if ($GameExeName) { $script:Hub.gameExeName = $GameExeName; $dirty = $true }
if ($dirty) { Save-Hub }

try {
    switch ($Action) {
        'menu' { Show-Menu }
        'list' { Write-Host 'Versions installees :'; Show-List }
        'state' {
            $vswhere = Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer\vswhere.exe'
            $hasVc = $false
            if (Test-Path $vswhere) {
                $p = & $vswhere -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -latest -property installationPath 2>$null
                if ($p) { $hasVc = $true }
            }
            $cargoBin = Join-Path $env:USERPROFILE '.cargo\bin'
            if (-not (Has cargo) -and (Test-Path $cargoBin)) { $env:Path = "$cargoBin;$env:Path" }
            $out = [pscustomobject]@{
                hub     = $script:Hub
                gpu     = (Get-GpuNames)
                prereqs = [pscustomobject]@{ git = (Has git); cargo = (Has cargo); msvc = $hasVc }
                known   = $Known
            }
            ConvertTo-Json -InputObject $out -Depth 6
        }
        'install' {
            if (-not $Url) { Fail 'Option -Url requise (ex. -Url https://github.com/Zettrox/ztrx).' }
            $entry = Install-Version $Url $Name $Preset $ExtraEnv
            if ($entry -and -not $NoLaunch) { Launch-Version $entry }
        }
        'launch' {
            $v = $null
            if ($Name) { $v = Get-Version $Name; if (-not $v) { Fail "Version inconnue : $Name" } }
            else {
                $v = Get-Version $script:Hub.active
                if (-not $v) {
                    $vs = @($script:Hub.versions)
                    if ($vs.Count -eq 0) { Fail 'Aucune version installee. Utilise -Action install -Url ...' }
                    $v = $vs[0]
                }
            }
            Launch-Version $v
        }
        'update' {
            $v = Resolve-Version $Name 'Version a mettre a jour (numero)'
            Update-Version $v
        }
        'uninstall' {
            $v = Resolve-Version $Name 'Version a desinstaller (numero)'
            Uninstall-Version $v ([bool]$KeepSaves)
        }
        'shaders' {
            $v = Resolve-Version $Name 'Version (numero)'
            Translate-Shaders $v
        }
        'uninstall-all' { Uninstall-All ([bool]$KeepSaves) ([bool]$CleanCargoCache) }
        'import' {
            if (-not $Path) { Fail 'Option -Path requise.' }
            Import-Version $Path
        }
    }
} catch {
    Write-Host "[ERR ] $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
