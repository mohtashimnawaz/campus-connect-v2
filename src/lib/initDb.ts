import { getDatabase } from './mongodb';

export async function initializeDatabase() {
  try {
    const db = await getDatabase();
    
    console.log('🚀 Initializing Campus Connect database...');
    
    // Create indexes for pending_users collection
    await db.collection('pending_users').createIndex({ email: 1 }, { unique: true });
    await db.collection('pending_users').createIndex({ token: 1 }, { unique: true });
    await db.collection('pending_users').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index
    
    // Create indexes for verified_users collection
    await db.collection('verified_users').createIndex({ email: 1 }, { unique: true });
    await db.collection('verified_users').createIndex({ phone: 1 }, { unique: true });
    await db.collection('verified_users').createIndex({ id: 1 }, { unique: true });
    
    // Create indexes for future collections
    // Jobs collection indexes
    await db.collection('jobs').createIndex({ vendorId: 1 });
    await db.collection('jobs').createIndex({ location: 1 });
    await db.collection('jobs').createIndex({ createdAt: -1 });
    await db.collection('jobs').createIndex({ status: 1 });
    
    // Job applications indexes
    await db.collection('job_applications').createIndex({ jobId: 1 });
    await db.collection('job_applications').createIndex({ studentId: 1 });
    await db.collection('job_applications').createIndex({ vendorId: 1 });
    await db.collection('job_applications').createIndex({ status: 1 });
    
    // Vendors collection indexes
    await db.collection('vendors').createIndex({ email: 1 }, { unique: true });
    await db.collection('vendors').createIndex({ phone: 1 }, { unique: true });
    
    console.log('✅ Database indexes created successfully');
    console.log('📊 Collections ready:');
    console.log('   - pending_users (with TTL expiration)');
    console.log('   - verified_users (students)');
    console.log('   - vendors');
    console.log('   - jobs');
    console.log('   - job_applications');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
}

// Run this script to set up the database
if (require.main === module) {
  initializeDatabase()
    .then(() => {
      console.log('🎉 Database initialization complete!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Database initialization failed:', error);
      process.exit(1);
    });
}
