// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.user.deleteMany();

  // Create admin user
  const adminPassword = 'admin123';
  const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);
  
  const adminUser = await prisma.user.create({
    data: {
      id: 'admin-1',
      password: hashedAdminPassword,
      role: 'A',
      name: 'Super Admin',
      image: 'https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/08/naruto-new-anime-2025-announcement.jpg?w=1600&h=900&fit=crop'
    }
  });

  // Create regular user
  const userPassword = 'user123';
  const hashedUserPassword = await bcrypt.hash(userPassword, 10);
  
  const regularUser = await prisma.user.create({
    data: {
      id: 'user-1',
      password: hashedUserPassword,
      role: 'P',
      name: 'Tanvir Ahmed',
      image: 'https://awsimages.detik.net.id/community/media/visual/2019/10/10/bb1bf3b6-6460-46dd-9de4-f7baea9c0afc_34.jpeg?w=1200'
    }
  });

  const regularUser2 = await prisma.user.create({
    data: {
      id: 'user-2',
      password: hashedUserPassword,
      role: 'P',
      name: 'Arifin Opu',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREMC1zgQRMFcF7ObKxY014jIauPiLaFuXrlQ&s'
    }
  });


  const regularUser3 = await prisma.user.create({
    data: { 
      id: 'user-3',
      password: hashedUserPassword,
      role: 'P',
      name: 'Neaz Morshed',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl1bmc-eBbeD4Qk7wSS6Qbr6aX7U7Cytt_2w&s'
    }
  });

  // Create another admin
  const admin2Password = 'admin456';
  const hashedAdmin2Password = await bcrypt.hash(admin2Password, 10);
  
  const adminUser2 = await prisma.user.create({
    data: {
      id: 'admin-2',
      password: hashedAdmin2Password,
      role: 'A',
      name: 'Second Admin',
      image: 'https://wallpapers-clan.com/wp-content/uploads/2024/07/naruto-uzumaki-epic-background-desktop-wallpaper-preview.jpg'
    }
  });

  console.log('✅ Created users:');
  console.log('Admin 1:', { userId: adminUser.id, role: adminUser.role, name: adminUser.name });
  console.log('Admin 2:', { userId: adminUser2.id, role: adminUser2.role, name: adminUser2.name });
  console.log('Student:', { userId: regularUser.id, role: regularUser.role, name: regularUser.name });
  
  console.log('\n📝 Login credentials:');
  console.log('Admin 1 - User ID: admin-1, Password: admin123');
  console.log('Admin 2 - User ID: admin-2, Password: admin456');
  console.log('Student - User ID: student-1, Password: user123');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });