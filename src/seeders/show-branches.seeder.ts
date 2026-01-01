import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🏢 Buscando sucursales (branches) disponibles...\n');

    const branches = await prisma.branch.findMany({
        include: {
            company: true,
            series: true,
        }
    });

    if (branches.length === 0) {
        console.log('❌ No hay sucursales creadas. Necesitas crear una sucursal primero.');
        return;
    }

    console.log(`✅ Encontradas ${branches.length} sucursales:\n`);

    for (const branch of branches) {
        console.log(`📍 Sucursal: ${branch.name}`);
        console.log(`   ID: ${branch.id}`);
        console.log(`   Company: ${branch.company.razonSocial}`);
        console.log(`   Activa: ${branch.isActive ? '✅' : '❌'}`);
        console.log(`   Series: ${branch.series.length}`);
        console.log('');
    }

    console.log('\n💡 Para crear una serie, usa:');
    console.log('POST /series/create');
    console.log(JSON.stringify({
        branchId: branches[0]?.id || 'branch-id-aqui',
        receiptTypeId: '8501c471-a1f2-4caf-8800-2cf3fcf64ca5', // Factura
        serie: 'F001',
        correlativo: 0
    }, null, 2));
}

main()
    .catch((e) => {
        console.error('❌ Error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
