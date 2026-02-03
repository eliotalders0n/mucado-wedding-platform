import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import { db } from "./config";

// Get all public planner profiles, sorted by averageRating desc
export const getPublicPlanners = async () => {
  try {
    // First try with orderBy (requires index and all docs to have averageRating)
    const q = query(
      collection(db, "plannerProfiles"),
      where("isPublic", "==", true),
      orderBy("averageRating", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching public planners with orderBy:", error);

    // Fallback: fetch without orderBy and sort client-side
    try {
      const fallbackQuery = query(
        collection(db, "plannerProfiles"),
        where("isPublic", "==", true)
      );
      const snapshot = await getDocs(fallbackQuery);
      const planners = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      // Sort by averageRating desc (treat missing as 0)
      return planners.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
    } catch (fallbackError) {
      console.error("Error fetching public planners (fallback):", fallbackError);
      return [];
    }
  }
};

// Get a single public planner profile and increment view count
export const getPublicPlannerProfile = async (userId) => {
  try {
    const profileRef = doc(db, "plannerProfiles", userId);
    const profileDoc = await getDoc(profileRef);

    if (!profileDoc.exists()) return null;

    const data = profileDoc.data();
    if (!data.isPublic) return null;

    // Increment profile views (fire and forget)
    updateDoc(profileRef, {
      "stats.profileViews": increment(1),
    }).catch(() => {});

    return { id: profileDoc.id, ...data };
  } catch (error) {
    console.error("Error fetching public planner profile:", error);
    return null;
  }
};

// Create an inquiry from a client to a planner
export const createInquiry = async (inquiryData) => {
  try {
    // Validate required fields
    if (!inquiryData.plannerId) {
      throw new Error("Planner ID is required");
    }
    if (!inquiryData.clientId) {
      throw new Error("Client ID is required");
    }

    const docRef = await addDoc(collection(db, "inquiries"), {
      ...inquiryData,
      status: "new",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    // Increment inquiry count on planner profile (fire and forget)
    const plannerRef = doc(db, "plannerProfiles", inquiryData.plannerId);
    updateDoc(plannerRef, {
      "stats.inquiries": increment(1),
    }).catch((err) => console.warn("Failed to increment inquiry count:", err));

    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error creating inquiry:", error);
    return { success: false, error: error.message || "Failed to create inquiry" };
  }
};

// Get all inquiries for a planner, sorted by newest first
export const getInquiriesForPlanner = async (plannerId) => {
  try {
    const q = query(
      collection(db, "inquiries"),
      where("plannerId", "==", plannerId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return [];
  }
};

// Update inquiry status
export const updateInquiryStatus = async (inquiryId, status) => {
  try {
    const inquiryRef = doc(db, "inquiries", inquiryId);
    await updateDoc(inquiryRef, {
      status,
      updatedAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating inquiry status:", error);
    return { success: false, error: error.message };
  }
};

// Recompute averageRating and totalReviews from testimonials
export const updatePlannerRatingStats = async (userId) => {
  try {
    const profileRef = doc(db, "plannerProfiles", userId);
    const profileDoc = await getDoc(profileRef);

    if (!profileDoc.exists()) return;

    const data = profileDoc.data();
    const testimonials = data.portfolio?.testimonials || [];
    const totalReviews = testimonials.length;
    const averageRating =
      totalReviews > 0
        ? testimonials.reduce((sum, t) => sum + (Number(t.rating) || 0), 0) /
          totalReviews
        : 0;

    await updateDoc(profileRef, {
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews,
    });
  } catch (error) {
    console.error("Error updating planner rating stats:", error);
  }
};
