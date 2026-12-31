# Biblioteca 3D de ejercicios - Alex Training Lab

Contenido: 160 ejercicios en 3D (hombre y mujer), con nombres, músculos y errores frecuentes en español.

## Subir a GitHub Pages (una sola vez)
1. En GitHub, crea el repositorio `biblioteca-3d` en tu cuenta (público).
2. Sube TODO el contenido de la carpeta `web/` (no la carpeta en sí) con GitHub Desktop o con git:
   la web de GitHub solo admite 100 archivos por subida y esto son unos 800.
3. Settings > Pages > Source: "Deploy from a branch" > rama `main`, carpeta `/ (root)`.
4. En unos minutos estará en https://alextrainerep.github.io/biblioteca-3d/

## Subdominio propio (opcional)
En DonDominio crea un registro CNAME: `biblioteca` -> `alextrainerep.github.io`.
En GitHub, Settings > Pages > Custom domain: `biblioteca.alextraininglab.es`.

## Enlaces a un ejercicio
- Con lista lateral:  .../#dumbbell-goblet-squat/female
- Solo el ejercicio (mejor en móvil): .../?solo=1#dumbbell-goblet-squat/female
- Cuerpo: `male` (hombre) o `female` (mujer).
- Los IDs de cada ejercicio están en el Excel "Biblioteca_3D_traducida_Alex_Training_Lab.xlsx".

## Autoría (obligatorio mantenerlo)
Deja en la carpeta los archivos `CREDITOS_Y_LICENCIAS.txt` y `equipment/gym3d-LICENSE.txt`.
La página ya muestra el crédito al autor (Mustafa Cihat Aykaş, MIT) y a gym3d (devteamdrew, MIT).
No uses el nombre ni el logo de TalktoFit.

## Código fuente
La carpeta `codigo/` contiene el proyecto (Vite + three.js) por si quieres modificar textos o estilos.
Se compila con `npm install` y `npm run build`.
