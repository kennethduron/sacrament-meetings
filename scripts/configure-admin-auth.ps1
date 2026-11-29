param(
    [switch]$TestOnly
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$email = "kennethduron.paz@gmail.com"
$password = [string]::Empty
$hash = [string]::Empty
$secret = [string]::Empty

function Invoke-NodePasswordHash {
    param([Parameter(Mandatory)][string] $PasswordBase64)
    $process = New-Object System.Diagnostics.Process
    $process.StartInfo.FileName = "node.exe"
    $process.StartInfo.Arguments = ".\scripts\hash-admin-password.mjs"
    $process.StartInfo.WorkingDirectory = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
    $process.StartInfo.UseShellExecute = $false
    $process.StartInfo.RedirectStandardInput = $true
    $process.StartInfo.RedirectStandardOutput = $true
    $process.StartInfo.RedirectStandardError = $true
    $process.StartInfo.CreateNoWindow = $true
    [void]$process.Start()
    $process.StandardInput.Write($PasswordBase64)
    $process.StandardInput.Close()
    $output = $process.StandardOutput.ReadToEnd()
    $process.StandardError.ReadToEnd() | Out-Null
    $process.WaitForExit()
    if ($process.ExitCode -ne 0) {
        throw "Password hashing failed."
    }
    return $output.Trim()
}

function Invoke-VercelAdd {
    param(
        [Parameter(Mandatory)][string] $Name,
        [Parameter(Mandatory)][string] $Value,
        [Parameter(Mandatory)][string] $EnvironmentName
    )

    $arguments = "env add `"$Name`" $EnvironmentName --force --yes"
    if ($EnvironmentName -ne "development") {
        $arguments += " --sensitive"
    }

    $vercelCommand = (Get-Command vercel.cmd -ErrorAction Stop).Source
    $process = New-Object System.Diagnostics.Process
    $process.StartInfo.FileName = "cmd.exe"
    $process.StartInfo.Arguments = "/d /c `"`"$vercelCommand`" $arguments`""
    $process.StartInfo.WorkingDirectory = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
    $process.StartInfo.UseShellExecute = $false
    $process.StartInfo.RedirectStandardInput = $true
    $process.StartInfo.RedirectStandardOutput = $true
    $process.StartInfo.RedirectStandardError = $true
    $process.StartInfo.CreateNoWindow = $true
    [void]$process.Start()
    $process.StandardInput.Write($Value)
    $process.StandardInput.WriteLine()
    $process.StandardInput.Close()
    $process.StandardOutput.ReadToEnd() | Out-Null
    $process.StandardError.ReadToEnd() | Out-Null
    $process.WaitForExit()

    if ($process.ExitCode -ne 0) {
        throw "Vercel rejected $Name for $EnvironmentName."
    }
}

try {
    if ($TestOnly) {
        $password = "Fictitious-Only-Password"
    } else {
        $securePassword = Read-Host "Enter a new administrator password" -AsSecureString
        $password = [System.Net.NetworkCredential]::new("", $securePassword).Password
        $securePassword.Dispose()
    }

    if ([string]::IsNullOrEmpty($password) -or $password.Length -lt 12) {
        throw "A strong password of at least 12 characters is required."
    }

    $passwordBase64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($password))
    $hash = Invoke-NodePasswordHash -PasswordBase64 $passwordBase64
    if ($hash -notmatch '^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$') {
        throw "Password hash validation failed."
    }

    $secret = node .\scripts\generate-admin-secret.mjs
    $secret = $secret.ToString().Trim()
    if ($secret -notmatch '^[A-Fa-f0-9]{64}$') {
        throw "Session secret validation failed."
    }

    if ($TestOnly) {
        Write-Host "Fictitious password hash and secret tests passed."
        exit 0
    }

    foreach ($environmentName in @("production", "preview", "development")) {
        Invoke-VercelAdd -Name "AUTH_ADMIN_PASSWORD_HASH" -Value $hash -EnvironmentName $environmentName
        Invoke-VercelAdd -Name "AUTH_SECRET" -Value $secret -EnvironmentName $environmentName
        Invoke-VercelAdd -Name "AUTH_ADMIN_EMAIL" -Value $email -EnvironmentName $environmentName
    }

    $envPath = Join-Path $PSScriptRoot "..\.env.local"
    $lines = if (Test-Path $envPath) { Get-Content $envPath } else { @() }
    $kept = $lines | Where-Object {
        $_ -notmatch "^AUTH_ADMIN_PASSWORD_HASH=" -and
        $_ -notmatch "^AUTH_SECRET=" -and
        $_ -notmatch "^AUTH_ADMIN_EMAIL="
    }
    $kept + "AUTH_ADMIN_EMAIL=$email" + "AUTH_ADMIN_PASSWORD_HASH=$hash" + "AUTH_SECRET=$secret" |
        Set-Content -Encoding UTF8 $envPath

    Write-Host "Authentication values updated successfully."
} catch {
    Write-Error $_.Exception.Message
    exit 1
} finally {
    $password = [string]::Empty
    $hash = [string]::Empty
    $secret = [string]::Empty
}
