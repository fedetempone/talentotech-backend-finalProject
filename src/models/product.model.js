import { db } from '../config/firebase.config.js';

const COLLECTION = process.env.FIRESTORE_COLLECTION_PRODUCTS || 'products';

export const getAllProducts = async () => {
  const snapshot = await db.collection(COLLECTION).get();
  const products = [];
  snapshot.forEach(doc => products.push({ id: doc.id, ...doc.data() }));
  return products;
};

export const getProductById = async (id) => {
  const doc = await db.collection(COLLECTION).doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
};

export const createProduct = async (product) => {
  const ref = await db.collection(COLLECTION).add(product);
  const newDoc = await ref.get();
  return { id: ref.id, ...newDoc.data() };
};

export const deleteProduct = async (id) => {
  const docRef = db.collection(COLLECTION).doc(id);
  const doc = await docRef.get();
  if (!doc.exists) return false;
  await docRef.delete();
  return true;
};

export const updateProduct = async (id, changes) => {
  const docRef = db.collection(COLLECTION).doc(id);
  const doc = await docRef.get();
  if (!doc.exists) return null;
  await docRef.update(changes);
  const updated = await docRef.get();
  return { id: updated.id, ...updated.data() };
};
