Aplicación desarrollada con NestJS en formato monorepositorio, que incluye tres aplicaciones mínimas:

    Gateway: expone la API al cliente.

    Authors: microservicio TCP para gestión de autores.

    Posts: microservicio TCP para gestión de publicaciones.

La comunicación entre las aplicaciones se realiza mediante TCP

INSTALACIÓN

    Clonar el repositorio
    git clone <url-del-repositorio>
    cd contenido-monorepo

    Instalar dependencias
    npm install


EJECUCIÓN DE LAS APLICACIONES

Cada aplicación se levanta de manera independiente:

    Authors microservicio
    npm run start authors
    Escucha en tcp://127.0.0.1:4001

    Posts microservicio
    npm run start posts
    Escucha en tcp://127.0.0.1:4002

    Gateway
    npm run start gateway
    Escucha en http://localhost:3000 y se conecta a los microservicios vía TCP

ESTRUCTURA DEL PROYECTO

apps/
├── gateway/   # API pública
├── authors/   # microservicio TCP de autores
└── posts/     # microservicio TCP de publicaciones


    Una app Gateway que expone la API al cliente.

    Dos microservicios adicionales (authors y posts).

    Comunicación entre ellas mediante TCP.