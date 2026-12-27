# Instala ASU-Investor en el escritorio de Windows.
# Ejecutar desde PowerShell en el equipo local.
$ErrorActionPreference = 'Stop'
$desktop = [Environment]::GetFolderPath('Desktop')
$destino = Join-Path $desktop 'ASU-Investor'
$repoUrl = 'https://huggingface.co/spaces/Stefii1a/asuncion-edificios-demo.git'

New-Item -ItemType Directory -Force -Path $destino | Out-Null

if (Get-Command git -ErrorAction SilentlyContinue) {
    git clone $repoUrl $destino
    Write-Host "Proyecto clonado en: $destino"
} else {
    Write-Host "Git no está instalado. Descarga el ZIP del repositorio desde Hugging Face y extráelo en: $destino"
    Write-Host "Si el repositorio es privado, autenticarte primero con Hugging Face CLI."
}
