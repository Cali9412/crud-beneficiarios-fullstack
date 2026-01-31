# CRUD de Beneficiarios

Aplicación web full stack para la gestión de beneficiarios, desarrollada con **.NET Web API**, **SQL Server** y **React + TypeScript**.  
Permite crear, listar, editar y eliminar beneficiarios, utilizando una base de datos relacional y procedimientos almacenados.

---

## Arquitectura del proyecto
- **Backend:** .NET Web API  
- **Frontend:** React + TypeScript  
- **Base de datos:** SQL Server  
- **Estilos:** Tailwind CSS  
Arquitectura separada frontend / backend, con comunicación mediante API REST.

---

## Requisitos previos
Antes de ejecutar el proyecto asegúrese de tener instalado:

- Node.js (v18 o superior recomendado)
- .NET SDK (6 o superior)
- SQL Server
- SQL Server Management Studio (SSMS)
- Git

***Extensiones recomendadas (VS Code)***
Para una mejor experiencia de desarrollo se recomienda usar Visual Studio Code con las siguientes extensiones:

    -Backend (.NET): C# (Microsoft)
    -Frontend: ES7+ React/Redux Snippets, Tailwind CSS IntelliSense
    -Otros: Prettier - Code formatter, GitLens (opcional)


## Instalacion del proyecto
### 1.- Clonar el repositorio
git clone https://github.com/tu_usuario/crud-beneficiarios-react.git
cd crud-beneficiarios-react

### 2.- Configurar la base de datos
    1. Abrir SQL Server Management Studio
    2. Crear la base de datos con el sgte. comando:
        CREATE DATABASE BeneficiariosDB;
        GO
    3. Ejecutar los scripts SQL incluidos en la carpeta database/scripts:   create_tables, seed_documentos, stored_procedures.
    Estos scripts crean:
    -Tablas beneficiario y documentoidentidad
    -Relación entre ambas
    -Stored procedures para operaciones CRUD

### 3.- Configurar el Backend(.NET Web API)
1. Abrir el proyecto backend en Visual Studio
2. Configurar la cadena de conexión en ***appsettings.json*** (modificar TU_SERVIDOR con el nombre de servidor correspondiente):

    "ConnectionStrings": {
    "DefaultConnection": "Server=TU_SERVIDOR;Database=BeneficiariosDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
3. Ejecutar el backend: dotnet run
4. Verificar el url que figura en la terminal luego de ejecutar el backend

### 4. Configurar el Frontend (React)
1. Desde la carpeta de frontend: npm install
2. Modificar el archivo beneficiariosApi.ts con el numero de puerto proporcionado por la url del backend:
    const API_URL = "http://localhost:***agregar numero de puerto(5173 por ejem.)***/api/beneficiarios";
3. Modificar el archivo documentosApi.ts con el numero de puerto proporcionado por la url del backend:
    const API_URL = "http://localhost:***agregar numero de puerto(5173 por ejem.)***/api/documentos";

4. Ejecutar elproyecto: npm run dev
5. Abrir en el navegador copiando el URL proporcionado 

## Funcionalidades
    -Crear beneficiarios
    -Listar beneficiarios
    -Editar información
    -Eliminar registros
    -Validaciones básicas en frontend
    -Comunicación con API REST
    -Persistencia de datos en SQL Server

## Autor
Carlos Zamora 
Ingeniero Electronico| Desarrollado Web