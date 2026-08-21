# Portafolio Web Personal - Ingeniero de Software

Un portafolio web personal minimalista, sofisticado y basado en datos, diseñado para destacar trayectoria profesional, filosofía de trabajo y casos de estudio mediante un lenguaje narrativo claro en lugar de listas rígidas.

![Tecnologías](https://img.shields.io/badge/Stack-Vite%20%7C%20React%20%7C%20TypeScript%20%7C%20TailwindCSS-indigo)
![Gestor de Paquetes](https://img.shields.io/badge/Package%20Manager-pnpm-emerald)

---

## 🌟 Características Principales

* **Minimalismo Pulido & Tipografía Premium:** Enfoque en jerarquía visual, espaciado generoso y tipografías `Plus Jakarta Sans` e `Inter`.
* **Transición Suave de Tema (Dark/Light):** Modo oscuro por defecto con conmutador accesible. Cambio progresivo y elegante de colores con duración de 0.3s a 0.5s (`transition-colors duration-500`).
* **Lenguaje Narrativo:** Descripciones en primera persona que explican el valor de las soluciones técnicas sin tecnicismos innecesarios.
* **Historias de Proyectos (Casos de Estudio):** Grid interactivo donde cada proyecto relata **"El Reto"**, **"Cómo lo Solucioné"** e **"Impacto Logrado"**, con modal expandible.
* **100% Data-Driven:** Todo el contenido está desacoplado de la interfaz y centralizado en `src/data/portfolioData.ts`.
* **Micro-interacciones y Animaciones:** Potenciado por **Framer Motion** para transiciones al scroll, hover de tarjetas y modales.
* **Despliegue Automatizado (CI/CD):** Incluye `.github/workflows/deploy.yml` para desplegar automáticamente con cada *push* a la rama `main`.

---

## 🚀 Inicio Rápido (Desarrollo Local)

Asegúrate de tener instalado **Node.js (v18+)** y **pnpm**.

### 1. Clonar e Instalar Dependencias

```bash
# Entrar al directorio del proyecto
cd software-engineer-portfolio

# Instalar dependencias con pnpm
pnpm install
```

### 2. Ejecutar el Servidor de Desarrollo

```bash
pnpm dev
```

Abre tu navegador en `http://localhost:5173` para interactuar con el sitio en tiempo real.

### 3. Compilar para Producción

```bash
pnpm build
```

Este comando verifica el tipado de TypeScript y genera los archivos optimizados en la carpeta `dist/`.

---

## ✏️ Cómo Personalizar Tu Contenido (Data-Driven)

Para actualizar tu información, fotos, proyectos o enlaces, **no necesitas modificar el código de los componentes UI**. Solo edita el archivo:

👉 **`src/data/portfolioData.ts`**

### Estructura del Archivo de Datos:

```typescript
export const portfolioData: PortfolioData = {
  hero: {
    name: 'Tu Nombre',
    role: 'Ingeniero de Software Senior',
    narrativeIntro: 'Tu frase o declaración de impacto...',
    availabilityStatus: 'Disponible para nuevos retos',
    ctaPrimary: 'Explorar mi trabajo',
    ctaSecondary: 'Iniciar conversación',
  },
  about: {
    title: 'Mi Enfoque y Filosofía',
    narrativeParagraphs: [
      'Párrafo 1 contante tu filosofía...',
      'Párrafo 2 sobre tu forma de resolver problemas...'
    ],
    metrics: [...],
    philosophyPoints: [...]
  },
  projects: [
    {
      id: 'mi-proyecto',
      title: 'Nombre del Proyecto',
      subtitle: 'Resumen en una línea',
      category: 'Distributed Systems', // O 'Fullstack Platform', 'Developer Experience', 'Cloud Infrastructure'
      featured: true,
      storyChallenge: 'Describe el problema real aquí...',
      storySolution: 'Explica cómo lo resolviste...',
      impact: 'Resultados cuantitativos o cualitativos...',
      techStack: ['React', 'TypeScript', 'Node.js'],
      githubUrl: 'https://github.com/tu-usuario/repo',
      liveUrl: 'https://demo.com'
    }
  ],
  skills: [...],
  contact: {
    email: 'tu.email@dominio.com',
    location: 'Tu ubicación / Trabajo remoto',
    socialLinks: [...]
  }
};
```

---

## 🛠️ Despliegue en Producción

### Opción A: GitHub Pages (Automatizado con GitHub Actions)

El proyecto incluye `.github/workflows/deploy.yml`.

1. Sube tu código a un repositorio de GitHub en la rama `main`.
2. En GitHub, ve a **Settings > Pages**.
3. En **Source**, selecciona **GitHub Actions**.
4. ¡Listo! Cada vez que hagas `git push origin main`, se compilará e instalará automáticamente en tu sitio de GitHub Pages.

### Opción B: Vercel

```bash
# Con la CLI de Vercel
pnpm dlx vercel
```
O simplemente conecta tu repositorio de GitHub en el panel de [Vercel](https://vercel.com). Vercel detectará Vite y compilará la carpeta `dist/` automáticamente.

### Opción C: Netlify

Conecta tu repositorio en [Netlify](https://netlify.com) con la siguiente configuración:
* **Build Command:** `pnpm build`
* **Publish Directory:** `dist`

---

## 🎨 Arquitectura del Proyecto

```text
src/
├── components/          # Componentes React modulares (Navbar, Hero, About, Projects, Skills, Contact, Footer)
├── context/             # Proveedor de estado de tema Dark/Light con localStorage
├── data/                # Datos centralizados del portafolio (portfolioData.ts)
├── types/               # Tipos TypeScript estStrictos (portfolio.ts)
├── App.tsx              # Componente raíz
├── index.css            # Importación de Tailwind CSS v4 y animaciones de transición
└── main.tsx             # Punto de entrada
```

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia MIT. ¡Siéntete libre de adaptarlo para tu marca personal!
