# Generates the raster assets that cannot be SVG:
#   public/apple-touch-icon.png  (180x180)
#   public/icon-192.png          (192x192)
#   public/icon-512.png          (512x512)
#   public/og.png                (1200x630 social preview)
#
# Run from the project root:  powershell -ExecutionPolicy Bypass -File scripts/generate-assets.ps1
# Requires Windows with System.Drawing (built in). No network access needed.

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$public = Join-Path $root 'public'

$sky = [System.Drawing.ColorTranslator]::FromHtml('#1e90d6')
$leaf = [System.Drawing.ColorTranslator]::FromHtml('#2db47a')
$navy = [System.Drawing.ColorTranslator]::FromHtml('#0a2135')
$muted = [System.Drawing.ColorTranslator]::FromHtml('#52697c')
$paper = [System.Drawing.ColorTranslator]::FromHtml('#f7fbfa')
$dot = [string][char]0x00B7

function New-GradientPen {
  param(
    [System.Drawing.Rectangle]$rect,
    [single]$width
  )
  $brush = [System.Drawing.Drawing2D.LinearGradientBrush]::new($rect, $sky, $leaf, [single]45)
  $pen = [System.Drawing.Pen]::new($brush, $width)
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  return $pen
}

function New-AppIcon {
  param([int]$size, [string]$file)

  $bmp = [System.Drawing.Bitmap]::new($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

  $rect = [System.Drawing.Rectangle]::new(0, 0, $size, $size)
  $bg = [System.Drawing.Drawing2D.LinearGradientBrush]::new($rect, $sky, $leaf, [single]40)
  $g.FillRectangle($bg, $rect)

  $font = [System.Drawing.Font]::new('Georgia', [single]($size * 0.38), [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $format = [System.Drawing.StringFormat]::new()
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $textRect = [System.Drawing.RectangleF]::new(0, [single](-$size * 0.02), $size, $size)
  $g.DrawString('IA', $font, [System.Drawing.Brushes]::White, $textRect, $format)

  $bmp.Save((Join-Path $public $file), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
  Write-Host "wrote $file"
}

function New-SocialImage {
  $w = 1200
  $h = 630
  $bmp = [System.Drawing.Bitmap]::new($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear($paper)

  # Soft colour fields
  $skyWash = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(26, 30, 144, 214))
  $leafWash = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(30, 45, 180, 122))
  $g.FillEllipse($leafWash, 760, -180, 620, 620)
  $g.FillEllipse($skyWash, 940, 250, 520, 520)
  $g.FillEllipse($skyWash, -120, 430, 420, 420)

  # Orbit illustration
  $cx = 930
  $cy = 320
  $guide = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(38, 10, 33, 53), [single]1.4)
  $g.DrawEllipse($guide, $cx - 215, $cy - 215, 430, 430)
  $g.DrawEllipse($guide, $cx - 152, $cy - 152, 304, 304)
  $g.DrawEllipse($guide, $cx - 96, $cy - 96, 192, 192)

  $arcRect = [System.Drawing.Rectangle]::new(($cx - 215), ($cy - 215), 430, 430)
  $arcPen = New-GradientPen -rect $arcRect -width 3.2
  $g.DrawArc($arcPen, $cx - 215, $cy - 215, 430, 430, 200, 96)

  $state = $g.Save()
  $g.TranslateTransform($cx, $cy)
  $g.RotateTransform(-28)
  $orbitRect = [System.Drawing.Rectangle]::new(-205, -78, 410, 156)
  $orbitPen = New-GradientPen -rect $orbitRect -width 1.6
  $g.DrawEllipse($orbitPen, -205, -78, 410, 156)
  $g.Restore($state)

  $state = $g.Save()
  $g.TranslateTransform($cx, $cy)
  $g.RotateTransform(34)
  $orbitPen2 = New-GradientPen -rect $orbitRect -width 1.4
  $g.DrawEllipse($orbitPen2, -205, -78, 410, 156)
  $g.Restore($state)

  # Nucleus
  $kFormat = [System.Drawing.StringFormat]::new()
  $kFormat.Alignment = [System.Drawing.StringAlignment]::Center
  $kFormat.LineAlignment = [System.Drawing.StringAlignment]::Center

  $white = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(235, 255, 255, 255))
  $g.FillEllipse($white, $cx - 66, $cy - 66, 132, 132)
  $nucleusPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(30, 10, 33, 53), [single]1.4)
  $g.DrawEllipse($nucleusPen, $cx - 66, $cy - 66, 132, 132)
  $kFont = [System.Drawing.Font]::new('Georgia', [single]42, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $navyBrush = [System.Drawing.SolidBrush]::new($navy)
  $g.DrawString('IA', $kFont, $navyBrush, [System.Drawing.RectangleF]::new(($cx - 66), ($cy - 70), 132, 132), $kFormat)

  # Particles
  $skyDot = [System.Drawing.SolidBrush]::new($sky)
  $leafDot = [System.Drawing.SolidBrush]::new($leaf)
  $g.FillEllipse($skyDot, $cx - 5, $cy - 219, 10, 10)
  $g.FillEllipse($leafDot, $cx + 198, $cy - 5, 10, 10)

  # Brand mark
  $markRect = [System.Drawing.Rectangle]::new(80, 70, 44, 44)
  $markBrush = [System.Drawing.Drawing2D.LinearGradientBrush]::new($markRect, $sky, $leaf, [single]40)
  $g.FillRectangle($markBrush, $markRect)
  $markFont = [System.Drawing.Font]::new('Georgia', [single]19, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString('IA', $markFont, [System.Drawing.Brushes]::White, [System.Drawing.RectangleF]::new(80, 72, 44, 44), $kFormat)

  $mono = [System.Drawing.Font]::new('Consolas', [single]17, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString("Ibrahim Ahmad Rufa'i", $mono, $navyBrush, 138, 80)

  # Eyebrow
  $eyebrowFont = [System.Drawing.Font]::new('Consolas', [single]15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $eyebrowBrush = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#125f93'))
  $g.DrawString("AI DATA  $dot  LANGUAGES  $dot  PHYSICS", $eyebrowFont, $eyebrowBrush, 82, 176)
  $lineRect = [System.Drawing.Rectangle]::new(80, 205, 320, 2)
  $linePen = New-GradientPen -rect $lineRect -width 2.4
  $g.DrawLine($linePen, 80, 206, 300, 206)

  # Headline
  $headFont = [System.Drawing.Font]::new('Georgia', [single]64, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $headBrush = [System.Drawing.SolidBrush]::new($navy)
  $g.DrawString('AI data, languages', $headFont, $headBrush, 76, 240)
  $g.DrawString('and careful physics.', $headFont, $headBrush, 76, 314)
  $g.DrawString('Built on evidence.', $headFont, $headBrush, 76, 388)

  # Sub line
  $subFont = [System.Drawing.Font]::new('Segoe UI', [single]21, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $subBrush = [System.Drawing.SolidBrush]::new($muted)
  $g.DrawString('Native Hausa · Professional English · Arabic', $subFont, $subBrush, 80, 492)

  # Footer
  $footPen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(30, 10, 33, 53), [single]1)
  $g.DrawLine($footPen, 80, 552, 1120, 552)
  $footFont = [System.Drawing.Font]::new('Consolas', [single]16, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $footBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(150, 82, 105, 124))
  $g.DrawString('khaleelu9.github.io', $footFont, $footBrush, 80, 570)
  $g.DrawString("Jabir Social Research  $dot  in development", $footFont, $footBrush, 800, 570)

  $bmp.Save((Join-Path $public 'og.png'), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
  Write-Host 'wrote og.png'
}

New-AppIcon -size 180 -file 'apple-touch-icon.png'
New-AppIcon -size 192 -file 'icon-192.png'
New-AppIcon -size 512 -file 'icon-512.png'
New-SocialImage
