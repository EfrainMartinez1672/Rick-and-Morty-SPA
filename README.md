# Rick and Morty SPA

A Single Page Application inspirada en la serie **Rick and Morty**, construida con **Vanilla JavaScript** y la API pública de Rick and Morty.

---

## 📊 Diagrama de Flujo (Mermaid)

```mermaid
flowchart TD
    A[Iniciar la SPA<br/>Cargar index.html] --> B[DOMContentLoaded]
    B --> C[loadNavbar()]

    C --> D[router()]
    D --> E{¿Ruta válida?}
    E -- Sí --> F{¿Es /?}
    F -- Sí --> G[renderHome()]
    G --> H[loadHTML(home.html)]
    H --> I[fetch API /character<br/>create cards<br/>localStorage<br/>events Edit/Delete]
    
    F -- No --> J[render página específica<br/>(Episodios / Locaciones / Contactos / About)]
    J --> K[loadHTML(archivo.html)]
    K --> L[API según ruta<br/>(ej. /episode, /location, etc.)]
    L --> M[create cards<br/>render en #content]

    D --> E
    E -- No --> N[render 404]

    %% Navegación SPA
    I --> O[addEventListener click data-link]
    O --> P[navigateTo(url)]
    P --> Q[history.pushState() + router()]

    %% Botones globales
    B --> R[btnfun() → eventos Edit/Remove + localStorage]
    R --> S[addCharacters() → formulario local + localStorage]

    %% Flujo adicional (opcional)
    T[popstate] --> U[router()]

    style A fill:#f9f,stroke:#333
    style D fill:#bbf,stroke:#333
    style E fill:#bbf,stroke:#333
```

---

## 🚀 Features

- Exploración de personajes
- Búsqueda de personajes por nombre
- Filtros dinámicos
- Sistema de paginación
- Información detallada de personajes
- Consumo de API REST
- Diseño responsivo
- Arquitectura modular de JavaScript

## 🛠️ Tecnologías Usadas

- HTML5
- CSS3
- Vanilla JavaScript
- Rick and Morty API

## 📦 Instalación

```bash
git clone https://github.com/EfrainMartinez1672/Rick-and-Morty-SPA.git
cd Rick-and-Morty-SPA
```

Abre el archivo `index.html` en tu navegador o usa una extensión como **Live Server**.

## 📁 Estructura del Proyecto

```
Rick-and-Morty-SPA/
├── assets/
├── css/
├── js/
├── index.html
├── README.md
└── .gitignore
```

## 🌐 API Utilizada

Esta aplicación usa la **Rick and Morty API** oficial:
- https://rickandmortyapi.com

Proporciona información sobre:
- Personajes
- Episodios
- Locaciones

## 🎯 Objetivo del Proyecto

Practicar:
- Manipulación del DOM
- Consumo de API
- Programación asíncrona con `fetch`
- Organización modular de código
- Manejo de eventos
- Desarrollo de Single Page Application (SPA)

## 👨‍💻 Autor

Desarrollado por **Efraín Martínez**.

- GitHub: [https://github.com/EfrainMartinez1672](https://github.com/EfrainMartinez1672)