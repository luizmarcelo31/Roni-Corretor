<#
  Otimiza fotos para o site (sem instalar nada: usa o System.Drawing do Windows).

  Como usar:
    1. Coloque a foto original (do celular, em tamanho cheio) em  originais\imoveis\
    2. Rode, na pasta do site:
         powershell -ExecutionPolicy Bypass -File ferramentas\otimizar-imagens.ps1
    3. A versão leve aparece em  public\images\imoveis\  com o mesmo nome (.jpg)

  Parâmetros opcionais:
    -Origem    pasta das fotos originais     (padrão: originais\imoveis)
    -Destino   pasta das fotos para o site   (padrão: public\images\imoveis)
    -MaxLado   maior lado da foto, em pixels (padrão: 1600)
    -Qualidade qualidade do JPG, 1 a 100     (padrão: 80)

  Exemplo para os bairros:
    powershell -ExecutionPolicy Bypass -File ferramentas\otimizar-imagens.ps1 -Origem originais\bairros -Destino public\images\bairros -MaxLado 1200
#>
param(
  [string]$Origem = 'originais\imoveis',
  [string]$Destino = 'public\images\imoveis',
  [int]$MaxLado = 1600,
  [int]$Qualidade = 80
)

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$raiz = Split-Path -Parent $PSScriptRoot
if (-not [IO.Path]::IsPathRooted($Origem)) { $Origem = Join-Path $raiz $Origem }
if (-not [IO.Path]::IsPathRooted($Destino)) { $Destino = Join-Path $raiz $Destino }
if (-not (Test-Path $Origem)) { throw "Pasta de origem não encontrada: $Origem" }
New-Item -ItemType Directory -Force $Destino | Out-Null

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters(1)
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$Qualidade)

# Orientação EXIF (fotos de celular) -> rotação real dos pixels
$rotacoes = @{
  2 = 'RotateNoneFlipX'; 3 = 'Rotate180FlipNone'; 4 = 'Rotate180FlipX'; 5 = 'Rotate90FlipX'
  6 = 'Rotate90FlipNone'; 7 = 'Rotate270FlipX'; 8 = 'Rotate270FlipNone'
}

$arquivos = Get-ChildItem $Origem -File | Where-Object { $_.Extension -match '^\.(jpe?g|png)$' }
if (-not $arquivos) { Write-Output "Nenhuma foto .jpg/.png em $Origem"; return }

foreach ($arq in $arquivos) {
  $saida = Join-Path $Destino ($arq.BaseName + '.jpg')
  try { $img = [System.Drawing.Image]::FromFile($arq.FullName) }
  catch {
    # Formato que o Windows nao le (ex.: WebP com extensao .jpg): copia sem mexer
    Copy-Item $arq.FullName (Join-Path $Destino $arq.Name) -Force
    Write-Output ("{0,-34} copiado sem otimizar (formato nao suportado pelo Windows)" -f $arq.Name)
    continue
  }
  try {
    if ($img.PropertyIdList -contains 0x0112) {
      $ori = [int]$img.GetPropertyItem(0x0112).Value[0]
      if ($rotacoes.ContainsKey($ori)) { $img.RotateFlip([System.Drawing.RotateFlipType]::($rotacoes[$ori])) }
    }
    $escala = [Math]::Min(1.0, $MaxLado / [Math]::Max($img.Width, $img.Height))
    $w = [int][Math]::Round($img.Width * $escala)
    $h = [int][Math]::Round($img.Height * $escala)

    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::White)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($img, 0, 0, $w, $h)

    $saida = Join-Path $Destino ($arq.BaseName + '.jpg')
    $bmp.Save($saida, $codec, $params)
    $g.Dispose(); $bmp.Dispose()

    # Se a foto ja era leve e a nova ficou maior, mantem a original
    if ($escala -eq 1.0 -and $arq.Extension -match '^\.jpe?g$' -and (Get-Item $saida).Length -ge $arq.Length) {
      $img.Dispose()
      Copy-Item $arq.FullName $saida -Force
    }

    $antes = [int]($arq.Length / 1KB)
    $depois = [int]((Get-Item $saida).Length / 1KB)
    Write-Output ("{0,-34} {1,6} KB -> {2,5} KB  ({3}x{4})" -f $arq.Name, $antes, $depois, $w, $h)
  }
  finally { $img.Dispose() }
}
