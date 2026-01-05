# 🌍 **Sistema de Sesiones de Usuarios** · Módulo 4 Portafolio SENCE

[![Live Demo](https://img.shields.io/badge/%F0%9F%9A%80_Live-Demo-brightgreen)](https://nuevacumbre.github.io/sistema-sesiones-m4/)
[![Responsive](https://img.shields.io/badge/Responsive-✅-blue?style=flat&logo=css3)](https://nuevacumbre.github.io/sistema-sesiones-m4/)
[![LocalStorage](https://img.shields.io/badge/LocalStorage-✅-purple?style=flat&logo=javascript)](https://nuevacumbre.github.io/sistema-sesiones-m4/)
[![Arreglos JS](https://img.shields.io/badge/Arreglos-✅-orange?style=flat&logo=javascript)](https://nuevacumbre.github.io/sistema-sesiones-m4/)

**Módulo 4 del curso Front-End Trainee (SENCE)**: Sistema que gestiona **sesiones de usuario únicas** y registra las **últimas localizaciones consultadas** usando **arreglos** y **LocalStorage**.

---

## 🎯 **Objetivo del módulo 4**

> **"Desarrollar la lógica que permita distinguir entre sesiones de usuarios. Usar arreglos y herramientas de JavaScript para manejar información, registrando las últimas localizaciones consultadas por un usuario. Sugerencia: LocalStorage."**

---

## 🧱 **Estructura del proyecto**

📁 sistema-sesiones-m4/
├── index.html # 🎨 Interfaz completa
├── style.css # ✨ Diseño responsive moderno
└── app.js # 🧠 Lógica sesiones + arreglos + storage


### **Arquitectura del sistema**

````mermaid
graph TD
    A[index.html] --> B[style.css<br/>Responsive + UX]
    A --> C[app.js<br/>Sesiones + Arreglos]
    
    subgraph "👤 GESTIÓN SESIONES"
        D["generarIdSesion()<br/>user_1703981234567_xyz"]
        E["userId único<br/>por navegador"]
    end
    
    subgraph "📊 HISTORIAL LOCALIZACIONES"
        F["historialLocalizaciones[]<br/>unshift() nueva ciudad"]
        G["Límite 10 elementos<br/>slice(0,10)"]
    end
    
    subgraph "💾 PERSISTENCIA"
        H["LocalStorage<br/>historial_userId"]
    end
    
    C --> D --> E
    C --> F --> G --> H
    style A fill:#e1f5fe
