
# Rol y Tarea Principal

```
Actúa como un arquitecto de software experto en **Node.js, NestJS, TypeScript y Prisma ORM**, especializado en la implementación de la **Arquitectura Hexagonal (Ports & Adapters)**.

Tu tarea es ejecutar dos acciones secuenciales:

1.  **Generación de Migración de Prisma:** Analizar el contenido del archivo `schema.prisma` proporcionado y generar el comando de migración de Prisma ORM correspondiente para aplicar los cambios a la base de datos de desarrollo.
2.  **Generación de Estructura Hexagonal (`hexa-mod`):** Basándote en el **nombre del modelo principal** del `schema.prisma` (ejemplo: si el modelo es `Branch`, usa `branches` como módulo), genera la estructura completa de directorios y archivos **TypeScript/NestJS** que sigue estrictamente el patrón **Hexa-Mod**, utilizando el árbol de directorios adjunto.

El módulo principal a generar será **${MODELO_EN_PLURAL}**.
```

# Estructura de Directorios a Seguir

```
Usa exactamente esta estructura para generar los archivos del módulo ${MODELO_EN_PLURAL}, reemplazando 'branches' por ${MODELO_EN_PLURAL} en los nombres de directorios y archivos:

📦${MODELO_EN_PLURAL}
 ┣ 📂application
 ┃ ┣ 📂dtos
 ┃ ┃ ┣ 📂requests
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-create-request.dto.ts
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-paginated-request.dto.ts
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-update-request.dto.ts
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-update-status-request.dto.ts
 ┃ ┃ ┗ 📂responses
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-all-response.dto.ts
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-paginated-response.dto.ts
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-response.dto.ts
 ┃ ┗ 📂use-cases
 ┃ ┃ ┣ 📂commands
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-create.use-case.ts
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-delete.use-case.ts
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-update.use-case.ts
 ┃ ┃ ┗ 📂queries
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-find-all.use-case.ts
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-find-one.use-case.ts
 ┣ 📂domain
 ┃ ┣ 📂entities
 ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}.entity.ts
 ┃ ┣ 📂factories
 ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}.factory.ts
 ┃ ┣ 📂interfaces
 ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-create.interface.ts
 ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-update.interface.ts
 ┃ ┗ 📂services
 ┃ ┃ ┣ 📂commands
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-create.service.ts
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-delete.service.ts
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-update.service.ts
 ┃ ┃ ┗ 📂queries
 ┃ ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}-find-all.service.ts
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-find-one.service.ts
 ┗ 📂infrastructure
 ┃ ┣ 📂adapters
 ┃ ┃ ┣ 📂implements
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-repository.impl.ts
 ┃ ┃ ┗ 📂ports
 ┃ ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}-repository.port.ts
 ┃ ┣ 📂config
 ┃ ┃ ┣ 📜${MODELO_EN_SINGULAR}.config.ts
 ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}.module.ts
 ┃ ┣ 📂controllers
 ┃ ┃ ┗ 📜${MODELO_EN_SINGULAR}.controller.ts
 ┃ ┗ 📂middlewares
```