# User Signup & Authentication Setup Guide

## ✅ What Was Updated

### 1. **AuthContext Enhanced** (`src/contexts/AuthContext.js`)
The authentication context now properly creates Firestore user documents automatically:

#### On Signup:
- Creates Firebase Auth user
- **Automatically creates Firestore document** in `users` collection with:
  - Email
  - Default role: `couple`
  - Display name
  - First name & last name
  - Phone (optional)
  - Timestamps (createdAt, updatedAt, lastLoginAt)
  - Status: `active`

#### On Login:
- Updates `lastLoginAt` timestamp
- Updates `updatedAt` timestamp
- Tracks user activity

### 2. **Register Component Updated** (`src/pages/Auth/Register.js`)

#### New Features:
- ✅ Passes user data to AuthContext for Firestore document creation
- ✅ Added phone number field (optional)
- ✅ Enhanced validation (name required, password min 6 chars)
- ✅ Better error handling with specific Firebase error messages
- ✅ Success toast notification
- ✅ Form data properly trimmed and validated

#### User Document Structure:
```javascript
{
  email: "user@example.com",
  role: "couple",              // Default role
  displayName: "John Doe",
  firstName: "John",
  lastName: "Doe",
  phone: "+260 XXX XXX XXX",  // Optional
  createdAt: Timestamp,
  updatedAt: Timestamp,
  lastLoginAt: Timestamp,
  status: "active"
}
```

### 3. **Login Component Updated** (`src/pages/Auth/Login.js`)

#### Improvements:
- ✅ Better error messages for specific Firebase errors
- ✅ Success toast on login
- ✅ Form validation
- ✅ Tracks last login time in Firestore

### 4. **Super Admin Setup Tools**

#### Option A: SuperAdminSetup Page (Recommended for first setup)
Located at: `src/pages/Auth/SuperAdminSetup.js`

**Temporary one-time use page** to create your first super admin through the UI.

#### Option B: Utility Functions
Located at: `src/utils/createSuperAdmin.js`

Functions for programmatic admin creation and user management.

---

## 🚀 Testing the Signup Process

### Test 1: Regular User Signup

1. **Navigate to Registration**
   ```
   http://localhost:3000/register
   ```

2. **Fill in the form:**
   - First Name: Test
   - Last Name: User
   - Email: testuser@example.com
   - Phone: +260 123 456 789 (optional)
   - Password: TestPass123
   - Confirm Password: TestPass123

3. **Submit the form**

4. **Verify Success:**
   - Success toast should appear
   - Redirected to `/planning`
   - User should be logged in

5. **Check Firebase Console:**
   - Go to Firebase Console → Firestore Database
   - Check `users` collection
   - You should see a new document with your user data
   - Role should be `couple`

### Test 2: Error Handling

Try these scenarios:

**Password Mismatch:**
- Password: Test123
- Confirm: Test456
- Should show: "Passwords do not match"

**Duplicate Email:**
- Register with same email twice
- Should show: "This email is already registered. Please sign in instead."

**Weak Password:**
- Password: 12345
- Should show: "Password must be at least 6 characters"

**Missing Fields:**
- Leave first name empty
- Should show: "Please provide both first and last name"

### Test 3: Login Process

1. **After registering, logout**

2. **Navigate to Login**
   ```
   http://localhost:3000/login
   ```

3. **Login with credentials:**
   - Email: testuser@example.com
   - Password: TestPass123

4. **Verify:**
   - Success toast appears
   - Redirected to `/planning`
   - User is logged in

5. **Check Firestore:**
   - User document should have updated `lastLoginAt` timestamp

---

## 👑 Creating Your First Super Admin

You have **3 options** to create your first super admin:

### Option 1: SuperAdminSetup Page (Easiest)

1. **Add the route temporarily to App.js:**

   Open `src/App.js` and add this import:
   ```javascript
   import SuperAdminSetup from "./pages/Auth/SuperAdminSetup";
   ```

   Add this route inside the `<Routes>` component:
   ```javascript
   <Route path="/setup-super-admin" element={<SuperAdminSetup />} />
   ```

2. **Navigate to the setup page:**
   ```
   http://localhost:3000/setup-super-admin
   ```

3. **Fill in super admin details:**
   - First Name: Your Name
   - Last Name: Your Last Name
   - Email: admin@yourdomain.com
   - Password: (strong password, min 8 chars)

4. **Submit and verify:**
   - Check Firebase Console → Firestore → `users` collection
   - Your user document should have `role: "superadmin"`

5. **Remove the setup page (IMPORTANT):**
   - Delete `/src/pages/Auth/SuperAdminSetup.js`
   - Remove the route from `App.js`
   - Remove the import from `App.js`

### Option 2: Browser Console Method

1. **Register a normal account first**

2. **Open browser console (F12)**

3. **Run these commands:**
   ```javascript
   // Import Firestore functions
   import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
   import { db } from './firebase/config';

   // Get your user ID from Firebase Auth (check console or Auth tab)
   const userId = "YOUR_USER_ID_HERE";

   // Upgrade to super admin
   await setDoc(doc(db, 'users', userId), {
     role: 'superadmin',
     updatedAt: serverTimestamp()
   }, { merge: true });

   console.log('✅ Upgraded to super admin!');
   ```

4. **Logout and login again** to refresh your role

### Option 3: Firebase Console Method (Manual)

1. **Register a normal account through the UI**

2. **Go to Firebase Console:**
   - Navigate to your project
   - Click on Firestore Database
   - Open the `users` collection
   - Find your user document

3. **Edit the document:**
   - Click on your user document
   - Find the `role` field (or add it if missing)
   - Change value to: `superadmin`
   - Click Save

4. **Logout and login again** to refresh your role

5. **Access admin panel:**
   ```
   http://localhost:3000/admin
   ```

---

## 🔍 Verifying Everything Works

### Check 1: Users Collection Exists
1. Go to Firebase Console → Firestore Database
2. You should see a `users` collection
3. Each user should have complete data

### Check 2: Roles Are Working
1. Login as super admin
2. Navigate to `/admin`
3. Should see admin panel (not blocked)
4. Navigate to `/admin/roles`
5. Should see role management page

### Check 3: Permission System
1. Try accessing admin panel with regular user (role: couple)
2. Should see "Access Denied" message
3. Login as super admin
4. Should have full access

### Check 4: User Data Completeness
Example user document should look like:
```javascript
{
  createdAt: Timestamp,
  displayName: "John Doe",
  email: "john@example.com",
  firstName: "John",
  lastLoginAt: Timestamp,
  lastName: "Doe",
  phone: "+260 123 456 789",
  role: "couple",
  status: "active",
  updatedAt: Timestamp
}
```

---

## 📊 User Document Fields Explained

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `email` | string | User's email address | Yes |
| `role` | string | User role (couple, admin, superadmin, vendor, guest) | Yes |
| `displayName` | string | Full name display | Yes |
| `firstName` | string | First name | Yes |
| `lastName` | string | Last name | Yes |
| `phone` | string | Phone number | No |
| `createdAt` | Timestamp | Account creation time | Yes |
| `updatedAt` | Timestamp | Last update time | Yes |
| `lastLoginAt` | Timestamp | Last login time | Yes |
| `status` | string | Account status (active, suspended, etc.) | Yes |

---

## 🛠️ Troubleshooting

### Problem: Users collection not created
**Solution:**
- Check Firebase Console → Firestore Database
- Ensure Firestore is initialized in your project
- Check browser console for errors during signup
- Verify `db` is properly imported from `firebase/config`

### Problem: User document missing fields
**Solution:**
- Check AuthContext.js signup function
- Ensure additionalData is being passed correctly
- Verify Register.js is passing firstName, lastName, etc.

### Problem: Role not working
**Solution:**
- Logout and login again after role change
- Clear browser cache
- Check RBACContext is loading properly
- Verify role is exactly `superadmin` (lowercase, no spaces)

### Problem: Can't access admin panel
**Solution:**
1. Verify your role in Firestore (should be `admin` or `superadmin`)
2. Logout and login to refresh session
3. Check browser console for errors
4. Ensure RBACProvider is wrapping your app

### Problem: Firebase rules blocking requests
**Solution:**
- Ensure you deployed the new rules: `firebase deploy --only firestore:rules`
- Check Firebase Console → Firestore → Rules tab
- Verify rules include the admin helper functions

---

## 🎯 Next Steps After Setup

1. **Create your first super admin** (use any method above)

2. **Test the system:**
   - Regular user signup
   - Super admin login
   - Access admin panel
   - View role management

3. **Remove temporary setup files:**
   - Delete `SuperAdminSetup.js` (if used)
   - Remove setup route from App.js

4. **Create additional admins:**
   - Use User Management in admin panel
   - Or use role management utilities

5. **Start using the platform:**
   - Regular users can create weddings
   - Admins can manage system
   - Super admins can assign roles

---

## 📝 Quick Reference Commands

### Check all users (Browser console):
```javascript
const { collection, getDocs } = await import('firebase/firestore');
const { db } = await import('./firebase/config');
const snapshot = await getDocs(collection(db, 'users'));
snapshot.forEach(doc => console.log(doc.id, doc.data()));
```

### Update user role (Browser console):
```javascript
const { doc, updateDoc } = await import('firebase/firestore');
const { db } = await import('./firebase/config');
await updateDoc(doc(db, 'users', 'USER_ID'), { role: 'admin' });
```

### Count users by role (Browser console):
```javascript
const { getRoleStatistics } = await import('./firebase/roleManagement');
const stats = await getRoleStatistics();
console.log(stats);
```

---

## ✅ Checklist

- [ ] Users collection automatically created on signup
- [ ] User documents have all required fields
- [ ] Login updates lastLoginAt timestamp
- [ ] Super admin created and verified
- [ ] Super admin can access /admin
- [ ] Regular users blocked from /admin
- [ ] Role management page working
- [ ] Temporary setup files removed
- [ ] Firebase rules deployed
- [ ] System ready for production use

---

## 🔒 Security Notes

1. **Remove SuperAdminSetup page** after creating your first admin
2. **Never commit** super admin credentials to version control
3. **Use strong passwords** for admin accounts
4. **Limit super admin accounts** to 2-3 trusted people
5. **Regular security audits** of user roles
6. **Monitor admin activity** through Firebase logs

---

## 📚 Related Documentation

- Main RBAC Setup Guide: `/RBAC_SETUP_GUIDE.md`
- Firebase Config: `/src/firebase/config.js`
- Auth Context: `/src/contexts/AuthContext.js`
- RBAC Context: `/src/contexts/RBACContext.js`
- Role Management Utils: `/src/firebase/roleManagement.js`

---

**System Status:** ✅ Ready for testing and production use

**Last Updated:** Created with RBAC system implementation
