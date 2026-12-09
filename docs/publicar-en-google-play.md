# Publicar en Google Play

El repositorio ya está listo para compilar una versión **release firmada**: un APK para instalar directamente y un AAB, que es el formato que pide Google Play. Solo falta la **llave de firma**, que debes crear y guardar tú. Nunca va en el repositorio ni se la pases a nadie.

> **Importante:** si pierdes la llave o su contraseña, no podrás publicar actualizaciones de la app con el mismo nombre en Google Play. Guarda el archivo `.jks` y las contraseñas en dos lugares seguros, por ejemplo un gestor de contraseñas y una memoria USB.

## 1 · Crear la llave (una sola vez)

En tu computador, con Java instalado (JDK 17), abre una terminal y ejecuta:

```bash
keytool -genkeypair -v \
  -keystore closet-wada.jks \
  -alias closetwada \
  -keyalg RSA -keysize 2048 -validity 10000
```

Te pedirá una contraseña para el almacén y tus datos (nombre, ciudad, país `CO`). Cuando pregunte por la contraseña de la clave, puedes usar la misma.

## 2 · Subir la llave a GitHub como secretos

En el repositorio, ve a **Settings › Secrets and variables › Actions › New repository secret** y crea estos cuatro:

| Secreto | Valor |
| --- | --- |
| `CW_KEYSTORE_BASE64` | El archivo `.jks` convertido a texto (ver abajo) |
| `CW_KEYSTORE_PASSWORD` | La contraseña del almacén |
| `CW_KEY_ALIAS` | `closetwada` (o el alias que usaste) |
| `CW_KEY_PASSWORD` | La contraseña de la clave |

Para convertir el archivo a texto:

```bash
# macOS
base64 -i closet-wada.jks | pbcopy        # queda copiado; pégalo en el secreto
# Linux
base64 -w0 closet-wada.jks
# Windows (PowerShell)
[Convert]::ToBase64String([IO.File]::ReadAllBytes("closet-wada.jks")) | Set-Clipboard
```

Con la CLI de GitHub también se puede:

```bash
base64 -w0 closet-wada.jks | gh secret set CW_KEYSTORE_BASE64 -R Estelarmaster/closet-wada
gh secret set CW_KEYSTORE_PASSWORD -R Estelarmaster/closet-wada
gh secret set CW_KEY_ALIAS -R Estelarmaster/closet-wada --body closetwada
gh secret set CW_KEY_PASSWORD -R Estelarmaster/closet-wada
```

## 3 · Compilar

Con los secretos creados, cada `push` a `main` corre el trabajo **Versión firmada (release)** de GitHub Actions. También lo puedes correr a mano desde **Actions › Compilar APK › Run workflow**.

El resultado se descarga en **Artifacts**, con el nombre `closet-wada-release-<número>`, y trae:

- `app-release.apk`: para instalar directamente o compartir;
- `app-release.aab`: para subir a Google Play.

Mientras no existan los secretos, ese trabajo solo deja un aviso y no falla. El APK de pruebas (`debug`) se sigue compilando en todas las ramas.

El número de versión (`versionCode`) sube solo con cada ejecución, como exige Google Play. El nombre visible de la versión (`versionName`) está en `android/app/build.gradle`: súbelo a mano en cada lanzamiento.

## 4 · Lo que pide Google Play además del archivo

- [ ] Cuenta de desarrollador de Google Play (pago único de inscripción).
- [ ] Ícono de 512 × 512 y gráfico destacado de 1024 × 500. La app todavía usa el ícono por defecto de Capacitor: hay que diseñar uno propio.
- [ ] Al menos 2 capturas de pantalla del celular.
- [ ] Descripción corta (80 caracteres) y completa.
- [ ] **Política de privacidad** publicada en una URL. Debe decir que la app usa la cámara y guarda fotos y datos solo en el teléfono, y que no los envía a ningún servidor.
- [ ] Formulario de **Seguridad de los datos** de Play Console, con la misma información.
- [ ] Clasificación de contenido (cuestionario).
- [ ] Antes de producción: una **prueba cerrada** con testers, que Google exige a las cuentas personales nuevas durante un periodo mínimo.

Estos requisitos cambian con el tiempo. Revisa la ayuda de Play Console al momento de publicar.
