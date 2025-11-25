# Examen Programación de Componentes - React + Firebase

Proyecto desarrollado para el examen de la asignatura **Programación de Componentes**.

Incluye:

- Ejercicio 1: Lista de productos (componente padre) + componente hijo con botón, uso de `map()`, `props` y comunicación padre-hijo.
- Ejercicio 2: Formulario con validaciones usando **simple-react-validator** y guardado en **Firebase Firestore**, con subida opcional de imagen a **Firebase Storage**.
- Estilos con **Bootstrap 5**.
- Estructura lista para integrar Firebase Auth y exportación a APK usando Capacitor / Cordova y Android Studio.

## 1. Requisitos

- Node.js 18+
- npm

## 2. Instalación

```bash
npm install
```

## 3. Configurar Firebase

1. Ve a `src/firebase.js`.


```js
const firebaseConfig = {
  apiKey: 'TU_API_KEY',
  authDomain: 'TU_AUTH_DOMAIN',
  projectId: 'TU_PROJECT_ID',
  storageBucket: 'TU_STORAGE_BUCKET',
  messagingSenderId: 'TU_MESSAGING_SENDER_ID',
  appId: 'TU_APP_ID',
}
```



## 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

Abre el enlace que salga en la consola (por defecto http://localhost:5173).

## 5. Build de producción (para Netlify)

```bash
npm run build
```

La carpeta generada será `dist/`.

En Netlify:

- **Build command**: `npm run build`
- **Publish directory**: `dist`

## 6. Estructura principal

- `src/App.jsx`: enrutamiento, navbar y gestión del carrito.
- `src/components/ProductList.jsx`: componente de clase que lista productos.
- `src/components/ProductItem.jsx`: componente hijo que recibe props y comunica eventos al padre.
- `src/components/Cart.jsx`: muestra cantidad de productos y total.
- `src/pages/FormPage.jsx`: formulario con validación y guardado en Firestore + Storage.
- `src/firebase.js`: configuración de Firebase.

## 7. Exportar a APK (Guía rápida con Capacitor)

> Desde este proyecto React puedes generar un APK integrando Capacitor.

1. Instalar Capacitor:

```bash
npm install @capacitor/core @capacitor/cli
npx cap init examen-angel-anes com.angelanes.examen
```

2. Build de la app web:

```bash
npm run build
```

3. Añadir la plataforma Android:

```bash
npx cap add android
npx cap copy
```

4. Abrir en Android Studio:

```bash
npx cap open android
```

5. Desde Android Studio:
   - Configura la firma (keystore).
   - Genera el APK o App Bundle para pruebas en tu dispositivo.

Esta guía cumple con el objetivo del examen de obtener desplegables para web (Netlify) y mobile (APK a través de Android Studio).

