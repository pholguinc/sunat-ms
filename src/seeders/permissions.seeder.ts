import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const modules = [
    {
        name: 'Seguridad',
        permissions: [
            { name: 'Crear Usuarios', slug: 'users.create' },
            { name: 'Editar Usuarios', slug: 'users.update' },
            { name: 'Ver Usuarios', slug: 'users.read' },
            { name: 'Eliminar Usuarios', slug: 'users.delete' },
            { name: 'Crear Roles', slug: 'roles.create' },
            { name: 'Editar Roles', slug: 'roles.update' },
            { name: 'Ver Roles', slug: 'roles.read' },
            { name: 'Eliminar Roles', slug: 'roles.delete' },
        ]
    },
    {
        name: 'Configuración',
        permissions: [
            { name: 'Ver Configuración', slug: 'system.config.read' },
            { name: 'Editar Configuración', slug: 'system.config.update' },
        ]
    },
    {
        name: 'Facturación',
        permissions: [
            { name: 'Crear Factura', slug: 'invoice.create' },
            { name: 'Enviar a SUNAT', slug: 'invoice.send' },
        ]
    }
];

async function main() {
    console.log('🌱 Seeding Permissions...');

    // 1. Create Modules and Permissions
    for (const mod of modules) {
        const moduleDb = await prisma.module.upsert({
            where: { name: mod.name },
            update: {},
            create: { name: mod.name }
        });

        for (const perm of mod.permissions) {
            await prisma.permission.upsert({
                where: { slug: perm.slug },
                update: {
                    name: perm.name,
                    moduleId: moduleDb.id
                },
                create: {
                    name: perm.name,
                    slug: perm.slug,
                    moduleId: moduleDb.id
                }
            });
        }
    }

    // 2. Assign ALL permissions to Admin Role (assuming we have one or create one)
    // For demo purposes, let's find a role named 'ADMIN' or create it attached to some branch if needed.
    // Ideally, roles are per branch, but let's see schema. Role has branchId.
    // So we might need a specific branch. For now, just listing permissions is enough.

    console.log('✅ Permissions seeded successfully!');
    console.log('To assign them, use the UI or a specific role seeder.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
