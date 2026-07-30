# Archivos de entorno

Archivos que guardan variables o informacion que cambian cuando cambia el entorno

Entorno de desarrollo -> la pc del dev /pruebas del dev
Entorno de QA -> para pruebas y analisis de seguridad
Entorno de testing -> para pruebas
Entrono de produccion -> lo que usan los usuarios

        frontend       -> backend
DEV     localhost:5050 -> localhost:3000    -> STRING_DB= "mysql://root:1234@localhost:3306/autos_2025_c2"
QA      192.481.984.21 -> 189.1020.200.009  -> STRING_DB= "mysql://QA:QA@1QA:3307/autos_2025_c2"
PROD    192.485.684.21 -> 189.1026.500.609  -> STRING_DB= "mysql://PROD:PROD@PROD:3306/autos_2025_c2"
