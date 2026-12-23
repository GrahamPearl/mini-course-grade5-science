@echo off
setlocal enabledelayedexpansion
echo ==========================================================
echo  Generating Grade 5 CAPS "The Surface of the Earth" Site
echo ==========================================================

set "ROOT=surface_of_the_earth_site"
if not exist "%ROOT%" mkdir "%ROOT%"
if not exist "%ROOT%\js" mkdir "%ROOT%\js"
if not exist "%ROOT%\css" mkdir "%ROOT%\css"

rem Create shared blank shell pages and data/script files
type nul > "%ROOT%\index.html"
type nul > "%ROOT%\glossary.html"
type nul > "%ROOT%\quiz.html"
type nul > "%ROOT%\glossary.json"
type nul > "%ROOT%\quiz.json"
type nul > "%ROOT%\js\nav.js"
type nul > "%ROOT%\js\glossary.js"
type nul > "%ROOT%\js\quiz.js"
type nul > "%ROOT%\css\style.css"

rem Create all 4-level topic folders and blank index.html, data.json, image.jpg placeholders
mkdir "%ROOT%\topics\01_earth_surface_systems" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\clayey_soil" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\clayey_soil\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\clayey_soil\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\clayey_soil\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\compaction_cementation" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\compaction_cementation\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\compaction_cementation\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\compaction_cementation\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\trace_fossils" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\trace_fossils\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\trace_fossils\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\trace_fossils\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\grain_size_drainage" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\grain_size_drainage\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\grain_size_drainage\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\sandy_soil\grain_size_drainage\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\root_anchoring_nutrients" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\root_anchoring_nutrients\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\root_anchoring_nutrients\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\soil_profiles_and_types\loamy_soil\root_anchoring_nutrients\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\layer_order_principle" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\layer_order_principle\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\layer_order_principle\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\sedimentary_rocks\deposition_process\layer_order_principle\image.jpg"

mkdir "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\preservation_conditions" 2>nul
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\preservation_conditions\index.html"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\preservation_conditions\data.json"
type nul > "%ROOT%\topics\01_earth_surface_systems\fossils_and_deep_time\body_fossils\preservation_conditions\image.jpg"

echo Copy surface_of_the_earth_topic_tree.json into %ROOT% if present
if exist "surface_of_the_earth_topic_tree.json" copy /Y "surface_of_the_earth_topic_tree.json" "%ROOT%\topic_tree.json" >nul

echo.
echo Done! Created folder tree inside "%ROOT%\".
echo Next steps:
echo  1. Populate glossary.json and quiz.json in "%ROOT%\".
echo  2. Populate each folder's data.json and replace image.jpg with your ultra-realistic renders.
echo  3. Wire js\nav.js, js\glossary.js, and js\quiz.js to load cards dynamically.
pause