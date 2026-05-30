export function getMongoUri(): string {
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    throw new Error('MONGODB_URI no esta configurada. Use una URI DNS de MongoDB Atlas (mongodb+srv://...).');
  }

  if (mongoUri.startsWith('mongodb+srv://') && !mongoUri.includes('?')) {
    return `${mongoUri}?retryWrites=true&w=majority`;
  }

  return mongoUri;
}