import { doc, getDoc, increment, setDoc } from "firebase/firestore";
import { db } from "./database";

const APPRECIATION_COLLECTION = "Project";
const DEFAULT_POST_ID = "Likes";

async function getCurrentCount(postId = DEFAULT_POST_ID) {
  try {
    const postRef = doc(db, APPRECIATION_COLLECTION, postId);
    const snapshot = await getDoc(postRef);

    if (!snapshot.exists()) {
      return 0;
    }

    return snapshot.data()?.likes ?? 0;
  } catch (error) {
    console.error("Error fetching appreciation count:", error);
    return 0;
  }
}

async function syncPendingAppreciations(clicks, postId = DEFAULT_POST_ID) {
  if (clicks <= 0) {
    return true;
  }

  try {
    const postRef = doc(db, APPRECIATION_COLLECTION, postId);

    // Merge + increment lets the doc/field be created if missing.
    await setDoc(
      postRef,
      {
        likes: increment(clicks),
      },
      { merge: true }
    );

    return true;
  } catch (error) {
    console.error("Error syncing appreciation count:", error);
    return false;
  }
}

export { getCurrentCount, syncPendingAppreciations };