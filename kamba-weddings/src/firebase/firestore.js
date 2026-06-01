import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  writeBatch
} from 'firebase/firestore';
import { db } from './config';
import { normalizeEventData, normalizeEventPatch } from '../data/eventTypes';

// Wedding Management
export const createWedding = async (userId, weddingData) => {
  const eventData = normalizeEventData(weddingData, userId);
  const weddingRef = await addDoc(collection(db, 'weddings'), {
    ...eventData,
    owners: [userId],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return weddingRef.id;
};

export const getWedding = async (weddingId) => {
  const weddingDoc = await getDoc(doc(db, 'weddings', weddingId));
  return weddingDoc.exists()
    ? { id: weddingDoc.id, ...normalizeEventData(weddingDoc.data()) }
    : null;
};

export const getUserWeddings = async (userId) => {
  const q = query(
    collection(db, 'weddings'),
    where('owners', 'array-contains', userId)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...normalizeEventData(doc.data(), userId)
  }));
};

export const updateWedding = async (weddingId, updates) => {
  await updateDoc(doc(db, 'weddings', weddingId), {
    ...normalizeEventPatch(updates),
    updatedAt: serverTimestamp()
  });
};

// Task/Checklist Management
export const addTask = async (weddingId, taskData) => {
  const taskRef = await addDoc(collection(db, 'weddings', weddingId, 'tasks'), {
    ...taskData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return taskRef.id;
};

export const getTasks = async (weddingId) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'tasks'),
    orderBy('category'),
    orderBy('dueDate')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateTask = async (weddingId, taskId, updates) => {
  await updateDoc(doc(db, 'weddings', weddingId, 'tasks', taskId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

export const deleteTask = async (weddingId, taskId) => {
  await deleteDoc(doc(db, 'weddings', weddingId, 'tasks', taskId));
};

// Real-time task updates
export const subscribeToTasks = (weddingId, callback, onError) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'tasks'),
    orderBy('category'),
    orderBy('dueDate')
  );
  return onSnapshot(
    q,
    (querySnapshot) => {
      const tasks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(tasks);
    },
    (error) => {
      console.error('Error subscribing to tasks:', error);
      if (onError) {
        onError(error);
      } else {
        // Default: return empty array to prevent UI issues
        callback([]);
      }
    }
  );
};

// Budget Management
export const addBudgetItem = async (weddingId, budgetData) => {
  const budgetRef = await addDoc(collection(db, 'weddings', weddingId, 'budget'), {
    ...budgetData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return budgetRef.id;
};

export const getBudgetItems = async (weddingId) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'budget'),
    orderBy('category'),
    orderBy('budgeted', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateBudgetItem = async (weddingId, budgetId, updates) => {
  await updateDoc(doc(db, 'weddings', weddingId, 'budget', budgetId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

export const deleteBudgetItem = async (weddingId, budgetId) => {
  await deleteDoc(doc(db, 'weddings', weddingId, 'budget', budgetId));
};

// Guest Management
export const addGuest = async (weddingId, guestData) => {
  // Create references for the new documents
  const guestRef = doc(collection(db, 'weddings', weddingId, 'guests'));
  const invitationRef = doc(collection(db, 'weddings', weddingId, 'invitations'));

  // Generate invitation code
  const invitationCode = Math.random().toString(36).substring(2, 10).toUpperCase();

  // Use batch write for atomic operation
  const batch = writeBatch(db);

  // Add guest document
  batch.set(guestRef, {
    ...guestData,
    invitationId: invitationRef.id,
    invitationStatus: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  // Add invitation document
  batch.set(invitationRef, {
    guestId: guestRef.id,
    invitationCode,
    status: 'pending',
    sentDate: null,
    deliveredDate: null,
    openedDate: null,
    rsvpResponse: 'pending',
    rsvpDate: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  // Commit the batch
  await batch.commit();

  return guestRef.id;
};

export const getGuests = async (weddingId) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'guests'),
    orderBy('name')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateGuest = async (weddingId, guestId, updates) => {
  await updateDoc(doc(db, 'weddings', weddingId, 'guests', guestId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

export const deleteGuest = async (weddingId, guestId) => {
  await deleteDoc(doc(db, 'weddings', weddingId, 'guests', guestId));
};

// Public RSVP update (for guest-facing RSVP pages)
export const updateGuestRSVP = async (weddingId, guestId, rsvpData) => {
  await updateDoc(doc(db, 'weddings', weddingId, 'guests', guestId), {
    rsvpStatus: rsvpData.rsvpStatus,
    rsvpDate: serverTimestamp(),
    dietaryRestrictions: rsvpData.dietaryRestrictions || '',
    notes: rsvpData.notes || '',
    updatedAt: serverTimestamp()
  });
};

// Wedding Album Management
export const createAlbum = async (weddingId, albumData) => {
  const albumRef = await addDoc(collection(db, 'weddings', weddingId, 'albums'), {
    ...albumData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return albumRef.id;
};

export const getAlbums = async (weddingId) => {
  const querySnapshot = await getDocs(collection(db, 'weddings', weddingId, 'albums'));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// User Profile Management
export const createUserProfile = async (userId, userData) => {
  await updateDoc(doc(db, 'users', userId), {
    ...userData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
};

export const getUserProfile = async (userId) => {
  const userDoc = await getDoc(doc(db, 'users', userId));
  return userDoc.exists() ? { id: userDoc.id, ...userDoc.data() } : null;
};

export const updateUserProfile = async (userId, updates) => {
  await updateDoc(doc(db, 'users', userId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

// Delete wedding (admin function)
export const deleteWedding = async (weddingId) => {
  // Note: This is a simplified deletion. In production, you'd want to:
  // 1. Delete all subcollections (tasks, budget, guests, photos, etc.)
  // 2. Handle file storage cleanup
  // 3. Log the deletion for audit purposes
  await deleteDoc(doc(db, 'weddings', weddingId));
};

// Photo Management
export const addPhoto = async (weddingId, photoData) => {
  const photoRef = await addDoc(collection(db, 'weddings', weddingId, 'photos'), {
    ...photoData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return photoRef.id;
};

export const getPhotos = async (weddingId, category = null) => {
  let q;
  if (category) {
    q = query(
      collection(db, 'weddings', weddingId, 'photos'),
      where('category', '==', category),
      orderBy('createdAt', 'desc')
    );
  } else {
    q = query(
      collection(db, 'weddings', weddingId, 'photos'),
      orderBy('createdAt', 'desc')
    );
  }
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updatePhoto = async (weddingId, photoId, updates) => {
  await updateDoc(doc(db, 'weddings', weddingId, 'photos', photoId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

export const deletePhoto = async (weddingId, photoId) => {
  await deleteDoc(doc(db, 'weddings', weddingId, 'photos', photoId));
};

// Timeline Events Management
export const addTimelineEvent = async (weddingId, eventData) => {
  const eventRef = await addDoc(collection(db, 'weddings', weddingId, 'timeline'), {
    ...eventData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return eventRef.id;
};

export const getTimelineEvents = async (weddingId) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'timeline'),
    orderBy('time')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateTimelineEvent = async (weddingId, eventId, updates) => {
  await updateDoc(doc(db, 'weddings', weddingId, 'timeline', eventId), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

export const deleteTimelineEvent = async (weddingId, eventId) => {
  await deleteDoc(doc(db, 'weddings', weddingId, 'timeline', eventId));
};

// Real-time timeline updates
export const subscribeToTimelineEvents = (weddingId, callback, onError) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'timeline'),
    orderBy('time')
  );
  return onSnapshot(
    q,
    (querySnapshot) => {
      const events = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(events);
    },
    (error) => {
      console.error('Error subscribing to timeline events:', error);
      if (onError) {
        onError(error);
      } else {
        // Default: return empty array to prevent UI issues
        callback([]);
      }
    }
  );
};

// Guest Portal Access
export const getGuestByAccessCode = async (weddingId, accessCode) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'guests'),
    where('accessCode', '==', accessCode)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.empty ? null : { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };
};

// Invitation Management
export const createInvitation = async (weddingId, guestId, invitationData = {}) => {
  // Generate unique 8-character invitation code
  const invitationCode = Math.random().toString(36).substring(2, 10).toUpperCase();

  const invitationRef = await addDoc(collection(db, 'weddings', weddingId, 'invitations'), {
    guestId,
    invitationCode,
    status: 'pending',
    sentDate: null,
    deliveredDate: null,
    openedDate: null,
    rsvpResponse: 'pending',
    rsvpDate: null,
    ...invitationData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  // Update guest with invitation reference
  await updateDoc(doc(db, 'weddings', weddingId, 'guests', guestId), {
    invitationId: invitationRef.id,
    invitationStatus: 'pending',
    updatedAt: serverTimestamp()
  });

  return invitationRef.id;
};

export const getInvitation = async (weddingId, invitationId) => {
  const invitationDoc = await getDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId));
  return invitationDoc.exists() ? { id: invitationDoc.id, ...invitationDoc.data() } : null;
};

export const getInvitationByCode = async (weddingId, invitationCode) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'invitations'),
    where('invitationCode', '==', invitationCode.toUpperCase())
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.empty ? null : { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };
};

export const getWeddingInvitations = async (weddingId) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'invitations'),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateInvitationStatus = async (weddingId, invitationId, status, additionalData = {}) => {
  const updates = {
    status,
    updatedAt: serverTimestamp(),
    ...additionalData
  };

  // Add timestamp for specific status changes
  if (status === 'sent') updates.sentDate = serverTimestamp();
  if (status === 'delivered') updates.deliveredDate = serverTimestamp();
  if (status === 'opened') updates.openedDate = serverTimestamp();

  await updateDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId), updates);
};

export const updateInvitationRSVP = async (weddingId, invitationId, rsvpResponse, additionalData = {}) => {
  const updates = {
    rsvpResponse,
    rsvpDate: serverTimestamp(),
    status: 'responded',
    updatedAt: serverTimestamp(),
    ...additionalData
  };

  await updateDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId), updates);

  // Also update the guest's RSVP status
  const invitation = await getDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId));
  if (invitation.exists()) {
    const { guestId } = invitation.data();
    await updateDoc(doc(db, 'weddings', weddingId, 'guests', guestId), {
      rsvpStatus: rsvpResponse,
      rsvpDate: serverTimestamp(),
      invitationStatus: 'responded',
      updatedAt: serverTimestamp()
    });
  }
};

export const deleteInvitation = async (weddingId, invitationId) => {
  // Get invitation to find associated guest
  const invitation = await getDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId));
  if (invitation.exists()) {
    const { guestId } = invitation.data();

    // Remove invitation reference from guest
    await updateDoc(doc(db, 'weddings', weddingId, 'guests', guestId), {
      invitationId: null,
      invitationStatus: 'pending',
      updatedAt: serverTimestamp()
    });
  }

  await deleteDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId));
};

// Get invitation with guest details for public view
export const getInvitationWithGuest = async (invitationId) => {
  try {
    // First, find which wedding collection contains this invitation
    const weddingsSnapshot = await getDocs(collection(db, 'weddings'));

    for (const weddingDoc of weddingsSnapshot.docs) {
      const weddingId = weddingDoc.id;
      const invitationDoc = await getDoc(doc(db, 'weddings', weddingId, 'invitations', invitationId));

      if (invitationDoc.exists()) {
        const invitationData = { id: invitationDoc.id, ...invitationDoc.data() };
        const weddingData = { id: weddingDoc.id, ...normalizeEventData(weddingDoc.data()) };

        // Get guest details with error handling
        let guestData = null;
        if (invitationData.guestId) {
          try {
            const guestDoc = await getDoc(doc(db, 'weddings', weddingId, 'guests', invitationData.guestId));
            if (guestDoc.exists()) {
              guestData = { id: guestDoc.id, ...guestDoc.data() };
            } else {
              console.warn(`Guest not found for invitation ${invitationId}, guestId: ${invitationData.guestId}`);
            }
          } catch (guestError) {
            console.error(`Error fetching guest for invitation ${invitationId}:`, guestError);
          }
        }

        return {
          invitation: invitationData,
          wedding: weddingData,
          guest: guestData
        };
      }
    }

    return null;
  } catch (error) {
    console.error('Error in getInvitationWithGuest:', error);
    throw error;
  }
};

// Thank You Notes Management
export const addThankYouNote = async (weddingId, noteData) => {
  const noteRef = await addDoc(collection(db, 'weddings', weddingId, 'thankYouNotes'), {
    ...noteData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return noteRef.id;
};

export const getThankYouNotes = async (weddingId) => {
  const q = query(
    collection(db, 'weddings', weddingId, 'thankYouNotes'),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Vendor Management
export const getVendors = async () => {
  const q = query(
    collection(db, 'vendors'),
    where('status', '==', 'active')
  );
  const querySnapshot = await getDocs(q);
  const vendors = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  // Sort by business name in memory to avoid composite index requirement
  return vendors.sort((a, b) => (a.businessName || '').localeCompare(b.businessName || ''));
};

export const getVendorsByService = async (service) => {
  const q = query(
    collection(db, 'vendors'),
    where('status', '==', 'active'),
    where('services', 'array-contains', service)
  );
  const querySnapshot = await getDocs(q);
  const vendors = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  // Sort by business name in memory to avoid composite index requirement
  return vendors.sort((a, b) => (a.businessName || '').localeCompare(b.businessName || ''));
};
