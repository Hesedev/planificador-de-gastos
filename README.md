```
# 💰 Planificador de Gastos - Control de Presupuesto

Aplicación moderna desarrollada con **React 18** y **TypeScript** para la gestión inteligente de finanzas personales. Permite establecer un presupuesto, registrar gastos por categorías, filtrar y visualizar el saldo disponible en tiempo real mediante una interfaz fluida y responsiva.

## 🚀 Funcionalidades Principales

- **Gestión de Presupuesto**: Control total sobre el dinero disponible y el gasto acumulado.
- **CRUD de Gastos**: Crear, leer, actualizar y eliminar gastos de forma intuitiva.
- **Filtrado por Categorías**: Visualización segmentada de los consumos.
- **Swipe Actions**: Interfaz táctil para editar o borrar gastos deslizando (usando `react-swipeable-list`).
- **Persistencia Local**: Los datos se mantienen en el navegador mediante `localStorage`.
- **Diseño Responsivo**: Adaptado para dispositivos móviles y escritorio con **Tailwind CSS**.

## 🛠️ Arquitectura Técnica

- **Context API + useReducer**: Gestión de estado global centralizada para evitar el *prop drilling*.
- **Estado Derivado**: Cálculos de saldo (`availableBudget`) y totales (`spentBudget`) realizados dinámicamente mediante `useMemo` para garantizar sincronización total.
- **Tipado Estricto**: Uso integral de interfaces y tipos de TypeScript para un código robusto y mantenible.

---

## 📦 Guía de Despliegue en GitHub Pages

Debido a que GitHub Pages aloja los sitios en una subcarpeta (`/nombre-del-repo/`), se deben seguir estos pasos para evitar errores 404 en recursos y estilos:

### 1. Instalación
```bash
npm install gh-pages --save-dev
```

### 2. Configuración de `vite.config.ts`
Es **obligatorio** definir la base con el nombre de tu repositorio:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/nombre-de-tu-repositorio/', 
})
```

### 3. Configuración de `package.json`
Añade la URL del sitio y los comandos de despliegue:
```json
"homepage": "[https://tu-usuario.github.io/nombre-de-tu-repositorio/](https://tu-usuario.github.io/nombre-de-tu-repositorio/)",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist",
  ...
}
```

### 4. Referencia de Imágenes y Assets
Para que las imágenes carguen correctamente en producción, utiliza la variable de entorno de Vite:
```tsx
<img 
  src={`${import.meta.env.BASE_URL}icono_nombre.svg`} 
  alt="Icono" 
/>
```

### 5. Ejecutar Despliegue
```bash
npm run deploy
```

---

## 🛠️ Instalación Local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/tu-usuario/nombre-del-repo.git](https://github.com/tu-usuario/nombre-del-repo.git)
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar entorno de desarrollo:
   ```bash
   npm run dev
   ```