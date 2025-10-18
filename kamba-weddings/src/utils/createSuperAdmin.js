/**
 * Utility Script: Create Super Admin User
 *
 * This script helps you create your first super admin user.
 *
 * USAGE:
 * 1. Replace the email and password below with your desired credentials
 * 2. Run this function from the browser console while logged into the app
 * 3. Or integrate it into a temporary admin setup page
 *
 * NOTE: This is a one-time setup utility. Remove or secure it after creating your super admin.
 */

import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase/config';

export const createSuperAdminUser = async (email, password, userData = {}) => {
  try {
    // Create Firebase Auth user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const userId = userCredential.user.uid;

    console.log('✅ Firebase Auth user created:', userId);

    // Create Firestore document with super admin role
    await setDoc(doc(db, 'users', userId), {
      email: email,
      role: 'superadmin', // Super admin role
      displayName: userData.displayName || 'Super Admin',
      firstName: userData.firstName || 'Super',
      lastName: userData.lastName || 'Admin',
      phone: userData.phone || null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      status: 'active',
      ...userData
    });

    console.log('✅ Firestore user document created with super admin role');

    return {
      success: true,
      userId: userId,
      message: 'Super admin user created successfully!'
    };
  } catch (error) {
    console.error('❌ Error creating super admin:', error);

    if (error.code === 'auth/email-already-in-use') {
      throw new Error('Email already in use. Use the upgrade script instead.');
    }

    throw error;
  }
};

/**
 * Upgrade existing user to super admin
 * Use this if you already have a user account and want to make it super admin
 */
export const upgradeToSuperAdmin = async (userId) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      role: 'superadmin',
      updatedAt: serverTimestamp()
    }, { merge: true });

    console.log('✅ User upgraded to super admin');

    return {
      success: true,
      message: 'User upgraded to super admin successfully!'
    };
  } catch (error) {
    console.error('❌ Error upgrading user:', error);
    throw error;
  }
};

/**
 * Quick setup function to run in browser console
 *
 * USAGE IN BROWSER CONSOLE:
 *
 * 1. Import the function:
 *    const { quickSetupSuperAdmin } = await import('./utils/createSuperAdmin.js');
 *
 * 2. Run with your credentials:
 *    await quickSetupSuperAdmin('your@email.com', 'YourStrongPassword123', 'Your Name');
 */
export const quickSetupSuperAdmin = async (email, password, fullName) => {
  const [firstName, ...lastNameParts] = fullName.split(' ');
  const lastName = lastNameParts.join(' ');

  return await createSuperAdminUser(email, password, {
    displayName: fullName,
    firstName: firstName,
    lastName: lastName || 'Admin'
  });
};

// For debugging - check if users collection exists and what users we have
export const listAllUsers = async () => {
  try {
    const { collection, getDocs } = await import('firebase/firestore');
    const { db } = await import('../firebase/config');

    const usersRef = collection(db, 'users');
    const snapshot = await getDocs(usersRef);

    console.log(`📊 Total users in database: ${snapshot.size}`);

    const users = [];
    snapshot.forEach((doc) => {
      const userData = doc.data();
      users.push({
        id: doc.id,
        email: userData.email,
        role: userData.role,
        displayName: userData.displayName,
        status: userData.status
      });

      console.log(`👤 ${userData.email} - Role: ${userData.role}`);
    });

    return users;
  } catch (error) {
    console.error('❌ Error listing users:', error);
    throw error;
  }
};

export default {
  createSuperAdminUser,
  upgradeToSuperAdmin,
  quickSetupSuperAdmin,
  listAllUsers
};
