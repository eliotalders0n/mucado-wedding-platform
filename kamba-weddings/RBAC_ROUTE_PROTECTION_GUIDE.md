# RBAC Route Protection Guide

## Overview

The Kamba Weddings platform now includes comprehensive Role-Based Access Control (RBAC) for route protection. This system ensures that users can only access pages they have permission to view, with professional error pages for unauthorized access.

---

## Components

### 1. Error Pages

Located in `src/pages/Error/`

#### Unauthorized (401)
**Path**: `/unauthorized`
**When shown**: User is not logged in
**Features**:
- Clear authentication requirement message
- Login button with redirect to original destination
- Link to home page
- Go back button
- Support contact information

#### Forbidden (403)
**Path**: `/forbidden`
**When shown**: User is logged in but lacks required permissions/role
**Features**:
- Displays current user role with badge
- Shows required permission or role
- Contextual help text
- Dynamic redirect (admin → admin dashboard, others → planning)
- Administrator contact information
- Permission request guidance

#### NotFound (404)
**Path**: `*` (catch-all)
**When shown**: Route doesn't exist
**Features**:
- Prominent 404 display with search icon
- Possible reasons for error
- Quick links to common pages (adapts based on login status)
- Context-aware navigation
- Support contact information

---

## 2. Route Protection Components

### ProtectedRoute (Basic Authentication)

**File**: `src/components/ProtectedRoute.js`

**Use Case**: Simple authentication check

```javascript
<Route
  path="/planning/*"
  element={
    <ProtectedRoute>
      <Planning />
    </ProtectedRoute>
  }
/>
```

**Behavior**:
- ✅ Logged in → Allow access
- ❌ Not logged in → Redirect to `/login`

---

### AdminProtectedRoute (Admin Access)

**File**: `src/components/AdminProtectedRoute.js`

**Use Case**: Admin/SuperAdmin only pages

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

**Props**:
- `requiredPermission` (optional): Specific permission string
- `requiredRole` (optional): Specific role string

**Behavior**:
- ✅ Logged in + Admin/SuperAdmin → Allow access
- ❌ Not logged in → Redirect to `/login`
- ❌ Logged in but not admin → Show "Access Denied" page
- ❌ Logged in but lacks permission → Show "Insufficient Permissions" page

**Example with Permission**:
```javascript
<AdminProtectedRoute requiredPermission="users.write">
  <UserManagement />
</AdminProtectedRoute>
```

---

### PermissionProtectedRoute (Flexible RBAC)

**File**: `src/components/PermissionProtectedRoute.js`

**Use Case**: Granular permission-based access control

#### Basic Usage

1. **Authentication Only**
```javascript
<PermissionProtectedRoute>
  <YourComponent />
</PermissionProtectedRoute>
```

2. **Specific Permission**
```javascript
<PermissionProtectedRoute requiredPermission="users.write">
  <UserManagement />
</PermissionProtectedRoute>
```

3. **Specific Role**
```javascript
<PermissionProtectedRoute requiredRole="admin">
  <AdminPanel />
</PermissionProtectedRoute>
```

4. **Any of Multiple Permissions**
```javascript
<PermissionProtectedRoute
  requiredPermissions={["users.read", "users.write"]}
>
  <UserList />
</PermissionProtectedRoute>
```

5. **All Permissions Required**
```javascript
<PermissionProtectedRoute
  requiredPermissions={["users.read", "users.write"]}
  requireAllPermissions={true}
>
  <UserEditor />
</PermissionProtectedRoute>
```

6. **Multiple Roles (Any)**
```javascript
<PermissionProtectedRoute
  requiredRoles={["admin", "superadmin"]}
>
  <AdminSettings />
</PermissionProtectedRoute>
```

7. **Custom Redirect**
```javascript
<PermissionProtectedRoute
  requiredPermission="admin.access"
  redirectTo="/dashboard"
>
  <AdminSettings />
</PermissionProtectedRoute>
```

8. **Custom Message**
```javascript
<PermissionProtectedRoute
  requiredPermission="finance.manage"
  customMessage="This page requires finance management permissions. Contact your administrator."
>
  <FinanceManagement />
</PermissionProtectedRoute>
```

9. **Custom Fallback Component**
```javascript
<PermissionProtectedRoute
  requiredPermission="analytics.view"
  fallback={<CustomAccessDenied />}
>
  <Analytics />
</PermissionProtectedRoute>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | - | Components to render if access granted |
| `requiredPermission` | string | null | Single permission required |
| `requiredPermissions` | string[] | null | Multiple permissions (any or all) |
| `requireAllPermissions` | boolean | false | Require all listed permissions |
| `requiredRole` | string | null | Single role required |
| `requiredRoles` | string[] | null | Multiple roles (any matches) |
| `redirectTo` | string | null | Custom redirect path |
| `customMessage` | string | null | Custom error message |
| `fallback` | ReactNode | null | Custom component for denied access |

---

## 3. App.js Route Structure

### Current Routes

```javascript
// Public Routes (no authentication)
/                          → Home
/login                     → Login
/register                  → Register
/terms                     → Terms & Conditions
/privacy                   → Privacy Policy
/invitation/:id            → Public Invitation
/projection                → Business Projection Tool
/projection-guide          → Projection Guide

// Protected Routes (authentication required)
/planning/*                → Planning Dashboard (ProtectedRoute)

// Admin Routes (admin role required)
/admin/*                   → Admin Panel (AdminProtectedRoute)

// Guest Portal (public with optional auth)
/portal/:weddingId/*       → Guest Portal

// Error Pages
/unauthorized              → 401 Error Page
/forbidden                 → 403 Error Page
*                          → 404 Error Page (catch-all)
```

---

## Permission Categories

### Available Permissions

The RBAC system includes 18 permission categories:

1. **Dashboard Access** - `dashboard.*`
2. **User Management** - `users.*`
3. **Wedding Management** - `weddings.*`
4. **Photo Management** - `photos.*`
5. **Guest Management** - `guests.*`
6. **Invitation Management** - `invitations.*`
7. **Timeline Management** - `timeline.*`
8. **Budget Management** - `budget.*`
9. **Task Management** - `tasks.*`
10. **Vendor Management** - `vendors.*`
11. **Finance Management** - `finance.*`
12. **Content Review** - `content.*`
13. **QR Code Management** - `qr.*`
14. **Guest Portal Management** - `portal.*`
15. **Analytics & Insights** - `analytics.*`
16. **System Settings** - `settings.*`
17. **Role Management** - `roles.manage`
18. **Reports & Analytics** - `reports.*`

### Permission Syntax

- **Wildcard**: `*` (all permissions)
- **Category Wildcard**: `users.*` (all user permissions)
- **Specific**: `users.read`, `users.write`, `users.delete`
- **Own Resources**: `weddings.read.own`, `budget.write.own`

---

## Role Definitions

### Super Admin
- **Permissions**: `*` (all)
- **Description**: Full system access
- **Can Modify**: No (locked)

### Admin
- **Permissions**: Explicit list of 90+ permissions
- **Description**: Manage users, weddings, content
- **Can Modify**: Yes

### Couple
- **Permissions**: `*.own` pattern for own resources
- **Description**: Manage own wedding(s)
- **Can Modify**: Yes

### Guest
- **Permissions**: Portal access, photo view/upload, timeline read
- **Description**: Guest portal features only
- **Can Modify**: Yes

### Vendor
- **Permissions**: `*.assigned` pattern for assigned weddings
- **Description**: Access assigned weddings and bookings
- **Can Modify**: Yes

---

## Usage Examples

### Example 1: Planning Route with Multiple Protection

```javascript
// In Planning/index.js
import PermissionProtectedRoute from '../../components/PermissionProtectedRoute';

const Planning Routes = () => (
  <Routes>
    <Route path="dashboard" element={<Dashboard />} />

    <Route
      path="budget"
      element={
        <PermissionProtectedRoute requiredPermission="budget.read.own">
          <Budget />
        </PermissionProtectedRoute>
      }
    />

    <Route
      path="vendors"
      element={
        <PermissionProtectedRoute requiredPermission="vendors.read">
          <Vendors />
        </PermissionProtectedRoute>
      }
    />
  </Routes>
);
```

### Example 2: Admin Route with Specific Permission

```javascript
// In Admin/index.js
<Route
  path="users"
  element={
    <PermissionProtectedRoute
      requiredPermissions={["users.read", "users.write"]}
      customMessage="You need user management permissions to access this page."
    >
      <UserManagement />
    </PermissionProtectedRoute>
  }
/>
```

### Example 3: Super Admin Only Route

```javascript
<Route
  path="roles"
  element={
    <PermissionProtectedRoute
      requiredRole="superadmin"
      customMessage="Only Super Admins can manage system roles."
      redirectTo="/admin"
    >
      <RoleManagement />
    </PermissionProtectedRoute>
  }
/>
```

---

## Error Handling Flow

### Flow Diagram

```
User accesses route
        ↓
Is user authenticated?
    ↓ No → Show Unauthorized (401)
    ↓ Yes
Does user have required role?
    ↓ No → Show Forbidden (403) with role requirement
    ↓ Yes
Does user have required permission?
    ↓ No → Show Forbidden (403) with permission requirement
    ↓ Yes
Grant access to route
```

---

## Testing Checklist

### Authentication Tests
- [ ] Unauthenticated user trying to access `/planning` → Redirects to login
- [ ] Unauthenticated user trying to access `/admin` → Redirects to login
- [ ] Logged-in user accessing `/planning` → Success

### Permission Tests
- [ ] Non-admin accessing `/admin` → Shows "Access Denied"
- [ ] Admin without specific permission → Shows "Insufficient Permissions"
- [ ] Couple accessing admin-only features → Shows "Forbidden"
- [ ] Super admin accessing all pages → Success

### Error Page Tests
- [ ] Access non-existent route → Shows 404
- [ ] 404 page shows correct quick links based on user role
- [ ] Forbidden page displays current role and required permission
- [ ] Unauthorized page has working login button

### Real-Time Updates
- [ ] Super admin changes user permissions → Access updates immediately
- [ ] User logs out → Redirected appropriately
- [ ] Role change propagates to all open sessions

---

## Best Practices

### 1. Choose the Right Protection Component

- **ProtectedRoute**: Simple authentication check
- **AdminProtectedRoute**: Admin/SuperAdmin access
- **PermissionProtectedRoute**: Granular permission control

### 2. Be Specific with Permissions

```javascript
// ❌ Too broad
<PermissionProtectedRoute requiredPermission="users.*">

// ✅ Specific
<PermissionProtectedRoute requiredPermission="users.write">
```

### 3. Provide Helpful Error Messages

```javascript
<PermissionProtectedRoute
  requiredPermission="finance.manage"
  customMessage="Finance management requires admin approval. Contact support@kambaweddings.com"
>
```

### 4. Use Redirects for Better UX

```javascript
<PermissionProtectedRoute
  requiredRole="admin"
  redirectTo="/planning"  // Redirect non-admins to planning
>
```

### 5. Combine Multiple Checks

```javascript
<PermissionProtectedRoute
  requiredPermissions={["analytics.view", "reports.export"]}
  requireAllPermissions={true}
  customMessage="This page requires both analytics viewing and report export permissions."
>
```

---

## Migration Guide

### Upgrading Existing Routes

**Before**:
```javascript
<Route path="/admin" element={<AdminPanel />} />
```

**After**:
```javascript
<Route
  path="/admin"
  element={
    <AdminProtectedRoute>
      <AdminPanel />
    </AdminProtectedRoute>
  }
/>
```

### Adding Permission Checks to Existing Protected Routes

**Before**:
```javascript
<ProtectedRoute>
  <BudgetEditor />
</ProtectedRoute>
```

**After**:
```javascript
<PermissionProtectedRoute requiredPermission="budget.write.own">
  <BudgetEditor />
</PermissionProtectedRoute>
```

---

## Troubleshooting

### Issue: Permission check always fails

**Solution**: Ensure roles are initialized in Firestore:
1. Go to `/admin/roles`
2. Click "Initialize Roles" (super admin only)
3. Check user has correct role in Firestore `users` collection

### Issue: Infinite loading spinner

**Solution**: Check console for RBAC loading errors
- Verify Firestore rules allow reading `systemRoles` collection
- Verify Firestore rules allow reading user document

### Issue: Real-time updates not working

**Solution**: Verify Firestore listeners are active
- Check browser console for errors
- Verify internet connection
- Check if user document exists in Firestore

---

## Support

For issues with RBAC route protection:
1. Check browser console for errors
2. Verify user role in Firestore
3. Check permission definitions in `RBACContext.js`
4. Review Firestore security rules
5. Contact: support@kambaweddings.com

---

**Last Updated**: 2025-10-16
**Version**: 1.0.0
