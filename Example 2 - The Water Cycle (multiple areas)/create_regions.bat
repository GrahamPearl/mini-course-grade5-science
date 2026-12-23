@echo off
setlocal enabledelayedexpansion

set "BASE=regions"
set "REGIONS=orange okavango limpopo zambezi cuvelai"

for %%R in (%REGIONS%) do (
    mkdir "%BASE%\%%R\images" 2>nul
    type nul > "%BASE%\%%R\index.html"
    type nul > "%BASE%\%%R\theory.html"
    type nul > "%BASE%\%%R\glossary.html"
    type nul > "%BASE%\%%R\data.js"
    echo Created %BASE%\%%R\ with images\ subfolder and starter files.
)

echo.
echo Done! Current regions tree:
tree /F /A "%BASE%"
pause