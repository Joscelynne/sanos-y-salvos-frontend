# Sanos y Salvos - Frontend (Componente NPM)

Este repositorio contiene la implementación del frontend para el proyecto **Sanos y Salvos**, desarrollado como parte de la Evaluación Parcial N°2. El proyecto utiliza un enfoque modular basado en componentes para asegurar escalabilidad y mantenibilidad.

## 🚀 Instalación y Ejecución

Siga estos pasos para configurar el entorno de desarrollo:

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/Itsjoxes/sanos-y-salvos-frontend.git](https://github.com/Itsjoxes/sanos-y-salvos-frontend.git)
    cd sanos-y-salvos-frontend
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Ejecutar en modo desarrollo:**
    ```bash
    npm run dev
    ```
4.  **Construir para producción:**
    ```bash
    npm run build
    ```

---

## 🛠 Análisis de Arquitectura y Patrones

Para cumplir con los estándares de calidad y los requisitos de la evaluación, se han implementado los siguientes patrones y principios:

### 1. Patrones de Diseño (Mantenibilidad y Eficiencia)
* **Atomic Design:** El proyecto estructura la interfaz en Átomos, Moléculas y Organismos. Esto permite la reutilización de componentes básicos y facilita las pruebas unitarias aisladas.
* **Container/Presentational Pattern:** Separamos la lógica de obtención de datos (Hooks/Contenedores) de la lógica de renderizado (Componentes visuales), mejorando la legibilidad.
* **Observer (vía Context/State Management):** Se utiliza para gestionar el estado global de la aplicación, permitiendo que múltiples componentes reaccionen a cambios de datos de forma eficiente.

### 2. Buenas Prácticas y Calidad de Código
* **Principios SOLID:** Aplicados especialmente en la responsabilidad única de cada componente y la inversión de dependencias mediante hooks personalizados.
* **Código Limpio:** Uso de ESLint y Prettier para asegurar un estándar de escritura uniforme en todo el equipo.
* **Pruebas Unitarias:** Implementadas con **Jest** y **React Testing Library**. 
    * Para ejecutar las pruebas: `npm test`
    * Para ver la cobertura de código: `npm test -- --coverage`

---

## 🌿 Estrategia de Branching (GitFlow)

Para esta fase del proyecto, hemos adoptado una estrategia de ramificación organizada para facilitar la colaboración:

* **`main`:** Contiene el código productivo y estable.
* **`develop`:** Rama de integración donde se fusionan las nuevas funcionalidades antes de pasar a producción.
* **`feature/`:** Ramas temporales creadas para el desarrollo de componentes específicos (ej: `feature/login-component`).
* **Gestión de Conflictos:** Se establecieron Pull Requests (PR) obligatorios con revisión de pares. En caso de conflictos en los archivos `package-lock.json` o componentes compartidos, se resolvieron mediante rebase local antes de la integración final.

---

## 📦 Estructura del Proyecto

```text
src/
├── components/          # Implementación de Atomic Design
│   ├── atoms/
│   ├── molecules/
│   └── organisms/
├── hooks/               # Lógica de negocio reutilizable
├── services/            # Comunicación con el Backend For Frontend (BFF)
├── styles/              # Estilos globales y temas
└── tests/               # Pruebas unitarias de componentes
