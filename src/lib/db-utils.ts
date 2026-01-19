import { prisma } from './prisma';

// Database health check
export async function checkDatabaseHealth() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { healthy: true };
  } catch (error) {
    console.error('Database health check failed:', error);
    return { healthy: false, error };
  }
}

// Optimized query helpers
export async function getUserWithGoals(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      incomeAmount: true,
      incomeType: true,
      workHoursPerDay: true,
      savingReason: true,
      goals: {
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 10, // Limit to recent goals
        select: {
          id: true,
          itemName: true,
          itemCost: true,
          hoursRequired: true,
          daysRequired: true,
          createdAt: true,
        }
      }
    }
  });
}

export async function getRecentTransactions(userId: string, limit = 20) {
  return prisma.transaction.findMany({
    where: { userId },
    orderBy: { date: 'desc' },
    take: limit,
    select: {
      id: true,
      amount: true,
      type: true,
      category: true,
      description: true,
      date: true,
    }
  });
}

// Connection cleanup for serverless
export async function cleanupConnections() {
  try {
    await prisma.$disconnect();
  } catch (error) {
    console.error('Error disconnecting from database:', error);
  }
}