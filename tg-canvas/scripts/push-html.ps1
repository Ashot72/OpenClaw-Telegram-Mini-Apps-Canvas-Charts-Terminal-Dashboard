# Push HTML to canvas
# npm run push:html                                    → uses push-content.html
# npm run push:html -- file.html                       → uses file.html
# '<img src="..." width="300">' | npm run push:html   → uses piped HTML (avoids shell mangling)
$RootDir = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $RootDir

$pipedHtml = @($input) | Out-String
$pipedHtml = $pipedHtml.Trim()

if ($pipedHtml) {
    $tmpFile = [System.IO.Path]::GetTempFileName() + ".html"
    $pipedHtml | Set-Content $tmpFile -Encoding utf8 -NoNewline
    try {
        & node -r dotenv/config bin/tg-canvas.js push --format html --content "@$tmpFile"
    } finally {
        Remove-Item $tmpFile -ErrorAction SilentlyContinue
    }
} else {
    $file = if ($args.Count -gt 0) { $args[0] } else { "push-content.html" }
    if (-not (Test-Path $file)) {
        Write-Host "File not found: $file"
        Write-Host "Usage: npm run push:html [-- file.html]"
        Write-Host "   or: '<img src=...>' | npm run push:html"
        exit 1
    }
    & node -r dotenv/config bin/tg-canvas.js push --format html --content "@$file"
}
