# Downloads the 20 Unsplash photos the demo uses into public/images,
# so the site serves its own copies instead of linking to Unsplash.
# Run from the project folder:  npm run images
# Photos: Unsplash License (https://unsplash.com/license), original at https://unsplash.com/photos/<id>

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
$out = Join-Path $PSScriptRoot "..\public\images"
New-Item -ItemType Directory -Force -Path $out | Out-Null

$ids = @(
  "1447933601403-0c6688de566e",
  "1453614512568-c4024d13c247",
  "1461023058943-07fcbe16d735",
  "1484723091739-30a097e8f929",
  "1488477181946-6428a0291777",
  "1495474472287-4d71bcdd2085",
  "1501339847302-ac426a4a7cbb",
  "1509042239860-f550ce710b93",
  "1512621776951-a57141f2eefd",
  "1514432324607-a09d9b4aefdd",
  "1521017432531-fbd92d768814",
  "1525351484163-7529414344d8",
  "1541167760496-1628856ab772",
  "1546069901-ba9599a7e63c",
  "1554118811-1e0d58224f24",
  "1567620905732-2d1ec7ab7445",
  "1568901346375-23c9450c58cd",
  "1571877227200-a0d98ea607e9",
  "1578985545062-69928b1d9587",
  "1621996346565-e3dbc646d9a9"
)

$ok = 0
foreach ($id in $ids) {
  $file = Join-Path $out "photo-$id.jpg"
  if (Test-Path $file) { Write-Host "already there  $id"; $ok++; continue }
  $url = "https://images.unsplash.com/photo-$id" + "?fm=jpg&fit=max&w=1600&q=78"
  try {
    Invoke-WebRequest -Uri $url -OutFile $file -UseBasicParsing
    Write-Host "downloaded     $id"
    $ok++
  } catch {
    Write-Host "FAILED         $id  ($($_.Exception.Message))" -ForegroundColor Red
  }
}
Write-Host ""
Write-Host "$ok of $($ids.Count) photos are in public\images" -ForegroundColor Green
