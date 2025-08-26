# Contador React

Aplicación de contador interactivo desarrollada con React, Vite y Bootstrap. Permite incrementar, decrementar y reiniciar el contador, cambiando el color de fondo al interactuar con los botones.

## Tabla de Contenidos

- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Scripts Disponibles](#scripts-disponibles)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Licencia](#licencia)

## Características

- Incrementa y decrementa el contador.
- Reinicia el contador a cero.
- Cambia el color de fondo al pasar el mouse sobre los botones.
- Interfaz moderna y responsiva con Bootstrap.

## Requisitos Previos

- [Node.js](https://nodejs.org/) (v16 o superior)
- [npm](https://www.npmjs.com/) (v8 o superior)

## Instalación

1. Clona el repositorio:
   ```sh
   git clone <URL-del-repositorio>
   cd clasereact

2. Instala las dependencias

npm install

USO

Para iniciar la aplicacion en modo desarrollo:

npm run dev

Luego abre http://localhost:5173 en tu navegador.

ESTRUCTURA DEL PROYECTO

clasereact/
├── public/
├── src/
│   ├── [App.jsx](http://_vscodecontentref_/0)
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── [package.json](http://_vscodecontentref_/1)
├── [vite.config.js](http://_vscodecontentref_/2)
└── ...

SCRIPS DISPONIBLES

* npm run dev — Inicia el servidor de desarrollo.
* npm run build — Genera la versión de producción.
* npm run preview — Sirve la versión de producción localmente.
* npm run lint — Ejecuta el análisis de código.

TECNOLOGIAS UTILIZADAS

* React
* Vite
* Bootstrap

CODIGO PRINCIPAL

import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [bgColor, setBgColor] = useState("white");

  return (
    <div className={`app-container ${bgColor}`}>
      <h1>COUNT</h1>

      <div>
        <button
          className="btn btn-success m-2"
          onClick={() => setCount((count) => count + 1)}
          onMouseEnter={() => setBgColor("bg-green")}
          onMouseLeave={() => setBgColor("white")}
        >
          SUMANDO
        </button>

        <button
          className="btn btn-danger m-2"
          onClick={() => setCount((count) => count - 1)}
          onMouseEnter={() => setBgColor("bg-red")}
          onMouseLeave={() => setBgColor("white")}
        >
          RESTANDO
        </button>
      </div>

      <div>
        <h3>EL CONTADOR ESTÁ: {count}</h3>
      </div>

      <div>
        <button
          className="btn btn-warning m-2"
          onClick={() => setCount(0)}
          onMouseEnter={() => setBgColor("bg-yellow")}
          onMouseLeave={() => setBgColor("white")}
        >
          REINICIAR
        </button>
      </div>
    </div>
  );
}

export default App;

LICENCIA

Este proyecto es de uso educativo y libre. Puedes modificarlo y adaptarlo según tus necesidades.

Desarrollado por [RUBEN DARIO GASPAR BEDOYA]