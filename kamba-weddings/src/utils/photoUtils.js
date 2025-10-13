import { getStorage, ref, getDownloadURL } from "firebase/storage";

/**
 * Fetches the download URL for a photo from Firebase Storage
 * @param {string} storagePath - The storage path of the photo
 * @returns {Promise<string|null>} - The download URL or null if error
 */
export const getPhotoUrl = async (storagePath) => {
  try {
    const storage = getStorage();
    const url = await getDownloadURL(ref(storage, storagePath));
    return url;
  } catch (error) {
    console.error("Error getting download URL:", error);
    return null;
  }
};

/**
 * Formats a timestamp into a readable date string
 * @param {*} timestamp - Firebase timestamp or Date object
 * @returns {string} - Formatted date string
 */
export const formatDate = (timestamp) => {
  if (!timestamp) return "";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Formats seconds into MM:SS format for video duration
 * @param {number} seconds - Duration in seconds
 * @returns {string} - Formatted time string (e.g., "3:45")
 */
export const formatTime = (seconds) => {
  if (isNaN(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

/**
 * Returns an emoji for a given photo category
 * @param {string} category - The photo category
 * @returns {string} - Category emoji
 */
export const getCategoryEmoji = (category) => {
  const categoryMap = {
    engagement: "💍",
    chilanga_mulilo: "🔥",
    reception: "🎉",
    final_day: "👰",
    other: "✨",
  };
  return categoryMap[category] || "✨";
};

/**
 * Returns a human-readable label for a given photo category
 * @param {string} category - The photo category
 * @returns {string} - Category label
 */
export const getCategoryLabel = (category) => {
  const categoryMap = {
    engagement: "Engagement",
    chilanga_mulilo: "Chilanga Mulilo",
    reception: "Reception",
    final_day: "Final Day",
    other: "Other Moments",
  };
  return categoryMap[category] || "Other Moments";
};

/**
 * Category configuration for gallery tabs
 */
export const GALLERY_CATEGORIES = [
  { key: "all", label: "✨ All Memories", emoji: "✨" },
  { key: "engagement", label: "💍 Engagement", emoji: "💍" },
  { key: "chilanga_mulilo", label: "🔥 Chilanga Mulilo", emoji: "🔥" },
  { key: "reception", label: "🎉 Reception", emoji: "🎉" },
  { key: "final_day", label: "👰 Final Day", emoji: "👰" },
  { key: "other", label: "✨ Other Moments", emoji: "✨" },
];
