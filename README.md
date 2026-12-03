Arquitectura de Microservicios (PA3)

Nombre: Diego Zegarra
Curso: Desarrollo de Aplicaciones Web

## Descripción del Proyecto

Solución backend basada en arquitectura de microservicios para la gestión académica de estudiantes y cursos de la Universidad Tecnológica XYZ. Cada microservicio es independiente, expone servicios RESTful y gestiona su propia base de datos PostgreSQL, centralizando su acceso a través de un API Gateway.

## Stack Tecnológico

- **Runtime & Framework:** Node.js + Express.js
- **Bases de Datos:** PostgreSQL 16 (contenedores independientes vía Docker Compose)
- **API Gateway:** http-proxy-middleware (puerto 3000)
- **Testing:** Jest + Supertest

## Estructura del Repositorio

```text
pa3-microservicios-xyz/
├── docker-compose.yml       # Bases de datos aisladas (pg_estudiantes y pg_cursos)
├── api-gateway/             # Punto de entrada único (Puerto 3000)
├── ms-estudiantes/          # Microservicio de Estudiantes (Puerto 3001)
└── ms-cursos/               # Microservicio de Cursos (Puerto 3002)
```

Nota:
sobre variables de entorno (.env): Con fines exclusivamente académicos y para facilitar la ejecución directa del proyecto tras clonarlo, se incluyen los archivos .env de los microservicios y del API Gateway con las credenciales y puertos locales configurados.

Instrucciones de Ejecución:

1. Levantar las Bases de Datos (Docker)
   docker compose up -d
2. Iniciar Microservicio de Estudiantes
   cd ms-estudiantes
   npm install
   npm start
3. Iniciar Microservicio de Cursos
   cd ms-cursos
   npm install
   npm start
4. Iniciar API Gateway
   cd api-gateway
   npm install
   npm start
5. Ejecutar Pruebas Automatizadas en cada carpeta (ms-estudiantes y ms-cursos)
   npm test

Instrucciones guia de pruebas manuales (Thunder Client / Postman):
Con ambos microservicios y el API Gateway iniciados (`npm start`), se pueden validar los endpoints CRUD enviando las siguientes peticiones (directamente a cada microservicio o centralizadas mediante el puerto 3000 del API Gateway):

1. Microservicio de Estudiantes (`http://localhost:3001` o vía Gateway `http://localhost:3000`)
   A. Registrar Estudiante (`POST`)
   URL: `http://localhost:3000/api/estudiantes`
   Body (JSON):

```json
{
  "codigo": "20261001",
  "nombres": "Diego",
  "apellidos": "Zegarra",
  "correo": "diego.zegarra@xyz.edu.pe",
  "carrera": "Ingeniería de Sistemas"
}
```

B. Listar Estudiantes (GET)
URL: http://localhost:3000/api/estudiantes

C. Consultar Estudiante por ID (GET)
URL: http://localhost:3000/api/estudiantes/1

D. Actualizar Estudiante (PUT)
URL: http://localhost:3000/api/estudiantes/1

Body (JSON):

```json
{
  "codigo": "20261001",
  "nombres": "Diego Alonso",
  "apellidos": "Zegarra",
  "correo": "diego.zegarra@xyz.edu.pe",
  "carrera": "Ingeniería de Software"
}
```

E. Eliminar Estudiante (DELETE)
URL: http://localhost:3000/api/estudiantes/1

2. Microservicio de Cursos (`http://localhost:3002` o vía Gateway `http://localhost:3000`)
   A. Registrar Curso (POST)
   URL: http://localhost:3000/api/cursos

Body (JSON):

```json
{
  "codigo": "12345",
  "nombre": "Desarrollo de Aplicaciones Web",
  "creditos": 4,
  "docente": "Christian Vega"
}
```

B. Listar Cursos (GET)
URL: http://localhost:3000/api/cursos

C. Consultar Curso por ID (GET)
URL: http://localhost:3000/api/cursos/1

D. Actualizar Curso (PUT)
URL: http://localhost:3000/api/cursos/1

Body (JSON):

```json
{
  "codigo": "0293193",
  "nombre": "base de datos",
  "creditos": 3,
  "docente": "del carpio"
}
```

E. Eliminar Curso (DELETE)
URL: http://localhost:3000/api/cursos/1
