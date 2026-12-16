const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const targets = [
  'CLUB RIVAGE',
  'CLUB RIVAGE (BAR)',
  'STATION SPORT BAR (BAR)',
  'STATION SPORT BAR (BẾP)',
  'STATION SPORT BAR (NV)',
  'WAIKIKI',
  'WAIKIKI (BAR)',
  'WAIKIKI (BẾP)',
  'WAIKIKI MŨI NÉ',
  'KHẾ VIỆT',
  'KHẾ VIỆT (NV)',
  'BIA THỦ CÔNG BRAUHOF SAIGON',
  'BIA THỦ CÔNG BRAUHOF SAIGON (BAR)'
];

async function main() {
  const allMatched = await prisma.khachhang.findMany({
    where: {
      OR: [
        { name: { contains: 'RIVAGE', mode: 'insensitive' } },
        { name: { contains: 'STATION', mode: 'insensitive' } },
        { name: { contains: 'WAIKIKI', mode: 'insensitive' } },
        { name: { contains: 'KHẾ', mode: 'insensitive' } },
        { name: { contains: 'KHE', mode: 'insensitive' } },
        { name: { contains: 'BRAUHOF', mode: 'insensitive' } },
        { subtitle: { contains: 'RIVAGE', mode: 'insensitive' } },
        { subtitle: { contains: 'STATION', mode: 'insensitive' } },
        { subtitle: { contains: 'WAIKIKI', mode: 'insensitive' } },
        { subtitle: { contains: 'KHẾ', mode: 'insensitive' } },
        { subtitle: { contains: 'BRAUHOF', mode: 'insensitive' } }
      ]
    },
    select: {
      id: true,
      makh: true,
      name: true,
      subtitle: true,
      isPhieugiao2: true,
      isActive: true,
      updatedAt: true,
      createdAt: true
    },
    orderBy: {
      name: 'asc'
    }
  });

  console.log('Total found in DB:', allMatched.length);
  console.log(JSON.stringify(allMatched, null, 2));

  // Also check AuditLog if any changes to isPhieugiao2 happened around 15/10
  const logs = await prisma.auditLog.findMany({
    where: {
      entityName: 'Khachhang',
      changedFields: {
        has: 'isPhieugiao2'
      }
    },
    take: 50,
    orderBy: {
      createdAt: 'desc'
    }
  });
  console.log('\n--- Audit Logs for isPhieugiao2 ---');
  console.log(JSON.stringify(logs, null, 2));

  // Also check orders from 15/10 onwards for these customers
  const customerIds = allMatched.map(c => c.id);
  const recentOrders = await prisma.donhang.findMany({
    where: {
      khachhangId: { in: customerIds },
      ngaygiao: {
        gte: new Date('2026-10-14T00:00:00Z')
      }
    },
    select: {
      madonhang: true,
      ngaygiao: true,
      status: true,
      khachhangId: true,
      khachhang: {
        select: {
          name: true,
          isPhieugiao2: true
        }
      }
    },
    orderBy: {
      ngaygiao: 'desc'
    },
    take: 30
  });

  console.log('\n--- Recent Orders around/after 15/10 ---');
  console.log(JSON.stringify(recentOrders, null, 2));
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
