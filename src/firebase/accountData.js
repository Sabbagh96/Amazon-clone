import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "./config";

const accountCollection = (uid, name) => collection(db, "users", uid, name);

export function subscribeToAccount(uid, onCart, onFavorites) {
  if (!db || !uid) return () => {};
  const stopCart = onSnapshot(accountCollection(uid, "cart"), (snapshot) =>
    onCart(snapshot.docs.map((item) => item.data()))
  );
  const stopFavorites = onSnapshot(
    accountCollection(uid, "favorites"),
    (snapshot) => onFavorites(snapshot.docs.map((item) => item.data()))
  );
  return () => {
    stopCart();
    stopFavorites();
  };
}

export const saveCartItem = (uid, item) =>
  setDoc(doc(db, "users", uid, "cart", String(item.id)), item);

export const removeCartItem = (uid, id) =>
  deleteDoc(doc(db, "users", uid, "cart", String(id)));

export async function clearCart(uid) {
  const snapshot = await getDocs(accountCollection(uid, "cart"));
  const batch = writeBatch(db);
  snapshot.forEach((item) => batch.delete(item.ref));
  await batch.commit();
}

export const saveFavorite = (uid, item) =>
  setDoc(doc(db, "users", uid, "favorites", String(item.id)), item);

export const removeFavorite = (uid, id) =>
  deleteDoc(doc(db, "users", uid, "favorites", String(id)));
