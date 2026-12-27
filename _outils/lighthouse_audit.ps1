param(
    [Parameter(Mandatory = $true)]
    [string]$Url
)

$edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
if (-not (Test-Path -LiteralPath $edge)) {
    throw "Microsoft Edge introuvable : $edge"
}

$env:CHROME_PATH = $edge
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$report = Join-Path $env:TEMP ("lcdm-lighthouse-$stamp-$([guid]::NewGuid().ToString('N')).html")

npx --yes --package=lighthouse@13.9.1 lighthouse $Url `
    --chrome-flags='--headless' `
    --preset=desktop `
    --only-categories=performance,accessibility,seo `
    --output=html `
    --output-path=$report `
    --quiet

if ($LASTEXITCODE -ne 0) {
    throw "Lighthouse a échoué avec le code $LASTEXITCODE."
}

Write-Output "Rapport Lighthouse : $report"
