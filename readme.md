🛠️ Proyecto Full Stack con Express, Sequelize y React

Este proyecto es una aplicación web full stack que utiliza:

Backend: Node.js + Express + Sequelize (ORM)

Frontend: React

Base de datos: PostgreSQL (puede adaptarse a MySQL u otro motor compatible con Sequelize)

🚀 Instalación y puesta en marcha

1. Clonar el repositorio

git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo

2. Instalar dependencias

npm install

3. Configurar la base de datos

Editá el archivo config/config.json o .env (según tu setup) con tu usuario, contraseña, host y nombre de base de datos:

{
  "development": {
    "username": "TU_USUARIO",
    "password": "TU_CONTRASEÑA",
    "database": "nombre_db",
    "host": "127.0.0.1",
    "dialect": "postgres"
  }
}

🧱 Inicialización de la base de datos

Tenés dos opciones para preparar la base de datos:

✅ Opción 1: Ejecutar el script desde la carpeta extra

Abrí tu gestor de base de datos (ej: DBeaver, pgAdmin)

Ejecutá el script SQL que se encuentra en la carpeta /extra para crear la base de datos y sus tablas

✅ Opción 2: Usar Sequelize CLI

npx sequelize-cli db:create
npx sequelize-cli db:migrate

4. Cargar datos iniciales (seeders)

npx sequelize-cli db:seed:all

▶️ Ejecutar el proyecto

npm run dev

Esto levantará tanto el servidor backend como el frontend en modo desarrollo.


📌 Notas

Si usás .env, recordá instalar dotenv y cargar las variables al inicio del proyecto.

El proyecto está preparado para escalar con autenticación, relaciones entre modelos y consumo de APIs REST desde React.