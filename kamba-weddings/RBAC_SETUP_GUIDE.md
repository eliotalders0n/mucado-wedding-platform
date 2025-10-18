# RBAC System Setup Guide - Kamba Weddings

## Overview
Successfully implemented a comprehensive Role-Based Access Control (RBAC) system for the Kamba Weddings platform. This replaces complex Firebase security rules with centralized application-level permission management.

---

## What Was Implemented

### 1. Firebase Security Rules Reset ✅
Both Firestore and Storage rules have been simplified and deployed:

#### Firestore Rules (`firestore.rules`)
- **Authentication-based access**: All collections require authentication
- **Admin role checks**: Helper functions verify admin/superadmin roles
- **User data protection**: Users can only access their own data
- **Wedding data**: Authenticated users can manage weddings, admins have full control
- **Role collection**: Super admins can manage roles

#### Storage Rules (`storage.rules`)
- **Authenticated-only access**: All file operations require authentication
- **Admin override**: Admins can access/manage all files
- **Size limits**: 10MB for images, 20MB for other files
- **User-specific storage**: Users control their own files

### 2. RBAC Context System ✅
Created `/src/contexts/RBACContext.js` with:

#### **5 System Roles:**
1. **Super Admin** - Full system access (all permissions)
2. **Admin** - Manage users, weddings, content (limited permissions)
3. **Couple** - Manage own weddings
4. **Vendor** - Manage assigned weddings and bookings
5. **Guest** - Portal access only

#### **Permission Categories:**
- User Management (`users.read`, `users.write`, `users.delete`)
- Wedding Management (`weddings.read`, `weddings.write`, `weddings.delete`)
- Photo Management (`photos.read`, `photos.write`, `photos.delete`)
- Guest Management (`guests.read`, `guests.write`, `guests.delete`)
- Budget Management (`budget.read`, `budget.write`, `budget.delete`)
- Task Management (`tasks.read`, `tasks.write`, `tasks.delete`)
- System Settings (`settings.read`, `settings.write`)
- Role Management (`roles.manage`)
- Reports & Analytics (`reports.read`, `reports.generate`)

#### **Helper Functions:**
- `hasPermission(permission)` - Check single permission
- `hasAnyPermission([permissions])` - Check if user has any of the listed permissions
- `hasAllPermissions([permissions])` - Check if user has all listed permissions
- `hasRole(role)` - Check specific role
- `hasAnyRole([roles])` - Check if user has any of the listed roles
- `isAdmin()` - Quick admin check
- `isSuperAdmin()` - Quick super admin check

### 3. Admin Panel Integration ✅

#### **AdminProtectedRoute Component**
- Created `/src/components/AdminProtectedRoute.js`
- Blocks non-admin users with friendly error messages
- Supports permission-based and role-based access control
- Provides alternative navigation suggestions

#### **Updated AdminLayout**
- Integrated with RBACContext
- Dynamic menu filtering based on permissions
- Shows user role badges
- Permission-aware navigation items
- "SA" badge for super admin-only features

#### **Role Management Page**
- Created `/src/pages/Admin/RoleManagement.js`
- Visual role overview with permission counts
- Comprehensive permission matrix showing role capabilities
- Detailed role information display
- Interactive accordion for permission categories
- Color-coded badges for easy role identification

### 4. Authentication System Updates ✅

#### **AuthContext Enhancements**
- User documents created automatically on signup with default `couple` role
- Login timestamps tracked for activity monitoring
- User document structure:
  ```javascript
  {
    email: string,
    role: 'couple', // Default
    displayName: string,
    firstName: string,
    lastName: string,
    phone: string,
    createdAt: timestamp,
    updatedAt: timestamp,
    lastLoginAt: timestamp,
    status: 'active'
  }
  ```

### 5. Role Management Utilities ✅
Created `/src/firebase/roleManagement.js` with functions:

- `updateUserRole(userId, newRole)` - Update user's role
- `getUserRole(userId)` - Get user's current role
- `userHasRole(userId, role)` - Check if user has specific role
- `getUsersByRole(role)` - Get all users with a role
- `initializeUserWithRole(userId, email, data)` - Initialize new user
- `bulkUpdateUserRoles(updates)` - Bulk role updates
- `getRoleStatistics()` - Get role distribution stats
- `isValidRole(role)` - Validate role name

### 6. App Integration ✅
- Wrapped app with `RBACProvider` in correct context hierarchy
- Admin routes protected with `AdminProtectedRoute`
- All admin pages have access to RBAC functions

---

## System Architecture

```
App
├── AuthProvider (Firebase authentication)
│   └── RBACProvider (Role & permission management)
│       └── WeddingProvider (Wedding data)
│           └── GuestAuthProvider (Guest portal access)
│               └── Router (Application routing)
```

---

## How to Use the RBAC System

### In Components:
```javascript
import { useRBAC } from '../contexts/RBACContext';

function MyComponent() {
  const { hasPermission, isAdmin, userRole } = useRBAC();

  if (!hasPermission('users.write')) {
    return <div>Access denied</div>;
  }

  if (isAdmin()) {
    // Show admin features
  }

  return <div>Role: {userRole}</div>;
}
```

### Protecting Routes:
```javascript
<Route
  path="/admin/*"
  element={
    <AdminProtectedRoute>
      <AdminRoutes />
    </AdminProtectedRoute>
  }
/>
```

### Conditional Rendering:
```javascript
{hasPermission('users.delete') && (
  <Button onClick={deleteUser}>Delete User</Button>
)}
```

### Managing User Roles (Admin):
```javascript
import { updateUserRole } from '../firebase/roleManagement';

// Promote user to admin
await updateUserRole(userId, 'admin');

// Get users by role
const admins = await getUsersByRole('admin');
```

---

## Next Steps

### 1. **Create Your First Super Admin**
You need to manually create a super admin user in Firebase Console:

1. Go to Firebase Console → Firestore Database
2. Find the `users` collection
3. Select your user document
4. Edit and add/update the `role` field to `"superadmin"`
5. Save changes

### 2. **Access Admin Panel**
- Navigate to `/admin` after logging in as super admin
- You'll see all admin features including Role Management

### 3. **Assign Roles to Users**
- Use the User Management page (`/admin/users`) to view all users
- Use Role Management page (`/admin/roles`) to understand permissions
- Use the provided Firebase functions to assign roles programmatically

### 4. **Customize Permissions (Optional)**
Edit `/src/contexts/RBACContext.js` to:
- Add new roles
- Modify permission lists
- Add new permission categories

### 5. **Extend Admin Features**
The existing admin pages can now use RBAC:
- Update `UserManagement.js` to add role assignment UI
- Add permission checks to other admin pages
- Create role-specific dashboards

---

## Testing the System

### Test User Roles:
1. **Create test users** with different roles in Firestore
2. **Login as each role** to verify access controls
3. **Try accessing admin routes** as non-admin users
4. **Verify permission-based features** show/hide correctly

### Test Permissions:
```javascript
// In browser console (logged in as admin)
const { useRBAC } = await import('./contexts/RBACContext');
// Check permissions
hasPermission('users.read'); // Should return true for admin
hasPermission('roles.manage'); // Should return false for regular admin
```

---

## Security Best Practices

1. **Never bypass RBAC checks** - Always verify permissions before operations
2. **Use Firebase rules as backup** - The rules are your last line of defense
3. **Audit role changes** - Log all role modifications
4. **Regular permission reviews** - Review and update permissions quarterly
5. **Limit super admin accounts** - Only 2-3 trusted individuals should have this role

---

## Role Permission Matrix

| Permission | Super Admin | Admin | Couple | Vendor | Guest |
|------------|------------|-------|--------|--------|-------|
| All Access | ✅ | ❌ | ❌ | ❌ | ❌ |
| User Management | ✅ | ✅ | ❌ | ❌ | ❌ |
| Role Management | ✅ | ❌ | ❌ | ❌ | ❌ |
| Wedding Management | ✅ | ✅ | Own Only | Assigned | ❌ |
| Photo Management | ✅ | ✅ | Own Only | ❌ | View Only |
| Guest Management | ✅ | ✅ | Own Only | ❌ | ❌ |
| Settings | ✅ | ✅ | ❌ | ❌ | ❌ |
| Reports | ✅ | ✅ | ❌ | ❌ | ❌ |
| Portal Access | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## Files Created/Modified

### New Files:
- `/src/contexts/RBACContext.js` - Main RBAC context and logic
- `/src/components/AdminProtectedRoute.js` - Admin route protection
- `/src/pages/Admin/RoleManagement.js` - Role management UI
- `/src/firebase/roleManagement.js` - Firebase role utilities
- `/RBAC_SETUP_GUIDE.md` - This documentation

### Modified Files:
- `/firestore.rules` - Simplified with role-based checks
- `/storage.rules` - Simplified with admin checks
- `/src/App.js` - Added RBACProvider and AdminProtectedRoute
- `/src/contexts/AuthContext.js` - Added role initialization on signup
- `/src/pages/Admin/index.js` - Added RoleManagement route
- `/src/pages/Admin/AdminLayout.js` - Integrated RBAC system

---

## Troubleshooting

### "Access Denied" in Admin Panel
- Check if your user document has the `role` field set to `admin` or `superadmin`
- Verify you're logged in with the correct account

### Permissions Not Working
- Clear browser cache and reload
- Check that RBACProvider is wrapping your components
- Verify Firebase rules are deployed

### Role Not Updating
- Check Firestore console to confirm the role field is updated
- Logout and login again to refresh the role

---

## Support & Development

For additional features or modifications:
1. Reference the CLAUDE.md file for project structure
2. Use the role management utilities in `/src/firebase/roleManagement.js`
3. Extend permissions in RBACContext.js as needed

**System Status**: ✅ Deployed and Ready for Use

**Firebase Rules**: ✅ Firestore and Storage rules deployed successfully

**Admin Access**: Navigate to `/admin` after creating your first super admin
