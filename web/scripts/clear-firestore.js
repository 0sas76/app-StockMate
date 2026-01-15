// Script to clear all Firestore data
// Run with: node scripts/clear-firestore.js

const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json'); // You need to download this from Firebase Console

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function deleteCollection(collectionPath, batchSize = 100) {
    const collectionRef = db.collection(collectionPath);
    const query = collectionRef.limit(batchSize);

    return new Promise((resolve, reject) => {
        deleteQueryBatch(query, resolve, reject);
    });
}

async function deleteQueryBatch(query, resolve, reject) {
    const snapshot = await query.get();

    const batchSize = snapshot.size;
    if (batchSize === 0) {
        resolve();
        return;
    }

    const batch = db.batch();
    snapshot.docs.forEach((doc) => {
        batch.delete(doc.ref);
    });
    await batch.commit();

    process.nextTick(() => {
        deleteQueryBatch(query, resolve, reject);
    });
}

async function clearAllData() {
    console.log('🗑️  Starting to clear all Firestore data...\n');

    const collections = ['products', 'categories', 'transactions', 'staff'];

    for (const collection of collections) {
        try {
            console.log(`Deleting collection: ${collection}...`);
            await deleteCollection(collection);
            console.log(`✅ ${collection} deleted successfully\n`);
        } catch (error) {
            console.error(`❌ Error deleting ${collection}:`, error);
        }
    }

    console.log('✅ All data cleared successfully!');
    process.exit(0);
}

clearAllData();
