/**
 * Formats a wedding date into a full readable format
 * @param {string|Date} date - The wedding date
 * @returns {string} - Formatted date (e.g., "Saturday, June 15, 2024")
 */
export const formatWeddingDate = (date) => {
  if (!date) return "Date TBD";
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/**
 * Formats a wedding time from a date object
 * @param {string|Date} date - The wedding date/time
 * @returns {string} - Formatted time (e.g., "03:30 PM")
 */
export const formatWeddingTime = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Calculates days until wedding
 * @param {string|Date} weddingDate - The wedding date
 * @returns {number|null} - Days until wedding (negative if past)
 */
export const getDaysUntilWedding = (weddingDate) => {
  if (!weddingDate) return null;
  const wedding = new Date(weddingDate);
  const today = new Date();
  const diffTime = wedding - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Finds the next upcoming timeline event
 * @param {Array} timelineEvents - Array of timeline event objects
 * @returns {Object|null} - Next event or null
 */
export const getNextTimelineEvent = (timelineEvents) => {
  if (!timelineEvents || timelineEvents.length === 0) return null;

  return timelineEvents.find((event) => {
    if (event.status === "completed") return false;
    return event.status === "scheduled" || event.status === "in_progress";
  });
};

/**
 * Loads recent photos with Firebase Storage URLs
 * @param {Array} photos - Array of photo objects
 * @param {Function} getDownloadURL - Firebase getDownloadURL function
 * @param {Function} ref - Firebase ref function
 * @param {Object} storage - Firebase storage instance
 * @param {number} limit - Number of photos to load (default 6)
 * @returns {Promise<Array>} - Photos with URLs
 */
export const loadRecentPhotosWithUrls = async (
  photos,
  getDownloadURL,
  ref,
  storage,
  limit = 6
) => {
  const recentPhotos = photos.slice(0, limit);
  const photosWithUrls = await Promise.all(
    recentPhotos.map(async (photo) => {
      if (photo.storagePath) {
        try {
          const url = await getDownloadURL(ref(storage, photo.storagePath));
          return { ...photo, url };
        } catch (error) {
          console.error("Error loading photo URL:", error);
          return photo;
        }
      }
      return photo;
    })
  );
  return photosWithUrls;
};

/**
 * Calculates unique photo contributors
 * @param {Array} photos - Array of photo objects
 * @returns {number} - Number of unique contributors
 */
export const getUniqueContributors = (photos) => {
  return new Set(photos.map((p) => p.uploadedBy).filter(Boolean)).size;
};
