import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error('Set MONGO_URI in .env or in the environment.');
  process.exit(1);
}

let client;

try {
  console.log('Connecting to MongoDB...');
  client = new MongoClient(uri);

  const collections = await client
    .db()
    .listCollections({}, { nameOnly: true })
    .toArray();

  console.log('Successfully connected to MongoDB');
  console.log('Database contains', collections.length, 'collections:');
  console.log(collections.map(({ name }) => name));
} catch (error) {
  console.error('MongoDB connection or collection listing failed:', error.name);
  process.exitCode = 1;
} finally {
  await client?.close();
}
