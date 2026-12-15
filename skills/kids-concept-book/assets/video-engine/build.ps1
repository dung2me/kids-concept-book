param([Parameter(Mandatory)][string]$BookDir, [Parameter(Mandatory)][string]$Out)
# 책 폴더: 00_book.js (BOOK 설정, LESSONS=[], SCENES={}) + L01.js ... (LESSONS[n]=..., SCENES.x=...)
# 00_book.js 첫 줄: // META {"TITLE":"...","DESC":"...","H1":"...","LV":"...","BG":"#..","STAGEBG":"#..","ACCENT":"#..","ACCENT2":"#..","LVC":"#.."}
$eng = $PSScriptRoot
$head = [IO.File]::ReadAllText("$eng\head.html")
$files = Get-ChildItem $BookDir -Filter *.js | Sort-Object Name
$first = [IO.File]::ReadAllLines($files[0].FullName)[0]
$meta = ($first -replace '^// META ', '') | ConvertFrom-Json
foreach ($p in $meta.PSObject.Properties) { $head = $head.Replace("{{$($p.Name)}}", [string]$p.Value) }
$sb = [Text.StringBuilder]::new()
[void]$sb.Append($head).Append("<script>`n")
[void]$sb.Append([IO.File]::ReadAllText("$eng\three.js")).Append("`n")
[void]$sb.Append([IO.File]::ReadAllText("$eng\helpers.js")).Append("`n")
foreach ($f in $files) { [void]$sb.Append("// ── $($f.Name) ──`n").Append([IO.File]::ReadAllText($f.FullName)).Append("`n") }
[void]$sb.Append("for (let i = LESSONS.length - 1; i >= 0; i--) if (!LESSONS[i]) LESSONS.splice(i, 1);`n")
[void]$sb.Append([IO.File]::ReadAllText("$eng\ui.js")).Append("`n</script>`n")
# button sound effects (scene / next buttons), shared with template-book.html
[void]$sb.Append([IO.File]::ReadAllText("$eng\..\sfx.html")).Append("</body>`n</html>`n")
[IO.File]::WriteAllText($Out, $sb.ToString(), [Text.UTF8Encoding]::new($false))
"built $Out $((Get-Item $Out).Length) bytes, $($files.Count) js files"
