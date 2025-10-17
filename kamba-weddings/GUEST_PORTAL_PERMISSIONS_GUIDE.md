# Guest Portal Permissions Guide

## Overview

The Kamba Weddings guest portal uses a **dual permission system** for maximum security and flexibility. Features are only accessible when **BOTH** permission systems allow access.

## Two Permission Systems

### 1. RBAC System (Role-Based Access Control)
- **Location**: Admin → Role Management
- **Scope**: System-wide, affects ALL weddings
- **Controlled by**: Super Admin
- **Purpose**: Define what guests can do across the entire platform

### 2. Portal Settings
- **Location**: Planning → Portal Settings
- **Scope**: Wedding-specific
- **Controlled by**: Couple/Wedding Owner
- **Purpose**: Enable/disable features for their specific wedding

## How It Works

A feature is **ONLY accessible** when:
- ✅ Guest role has the required RBAC permission
- ✅ Wedding has the feature enabled in Portal Settings

If either check fails, access is denied.

## Permission Mappings

| Feature | RBAC Permission | Portal Setting | Navigation |
|---------|----------------|----------------|------------|
| **Timeline** | `timeline.read` | `allowTimelineViewing` | Timeline tab/button |
| **Gallery** | `photos.view` | `allowPhotoViewing` | Gallery tab/button |
| **Photo Uploads** | `photos.upload` | `allowPhotoUploads` | Upload tab/button |
| **Guest Experience** | Always shown | Always shown | Always accessible |

## Examples

### Example 1: Disable Timeline for All Guests

**Super Admin wants to disable timeline for ALL weddings system-wide:**

1. Go to **Admin → Role Management**
2. Find **Guest** role
3. Uncheck `timeline.read` permission
4. Click **Save Role**

**Result**: Timeline is hidden from ALL guest portals, regardless of individual wedding settings.

### Example 2: Couple Disables Timeline for Their Wedding

**Couple wants to disable timeline for their specific wedding only:**

1. Go to **Planning → Portal Settings**
2. Toggle **Allow Timeline Viewing** to OFF
3. Click **Save Portal Settings**

**Result**: Timeline is hidden from their wedding portal only. Other weddings still have timeline if enabled.

### Example 3: Both Enabled

**For timeline to be visible:**

1. Super Admin has `timeline.read` enabled for Guest role ✅
2. Couple has `allowTimelineViewing` enabled ✅

**Result**: Timeline is visible and accessible

### Example 4: Permission Conflict

**Scenario:**
- Super Admin: `timeline.read` is **DISABLED** ❌
- Couple: `allowTimelineViewing` is **ENABLED** ✅

**Result**: Timeline is **HIDDEN** because RBAC permission is disabled (both checks must pass)

## Where Permissions Are Enforced

### 1. Navigation (PortalSidebar.js, PortalBottomNav.js)
Navigation items are filtered based on both permission checks. If either fails, the navigation item is hidden.

```javascript
// Example: Timeline navigation item
{
  name: "Timeline",
  requiresSetting: "allowTimelineViewing",  // Portal Settings check
  requiredPermission: "timeline.read",       // RBAC check
}
```

### 2. Routes (Portal/index.js)
Routes are protected by GuestProtectedRoute component which checks both systems.

```javascript
<Route
  path="timeline"
  element={
    <GuestProtectedRoute
      requiredSetting="allowTimelineViewing"
      requiredPermission="timeline.read"
    >
      <Timeline />
    </GuestProtectedRoute>
  }
/>
```

### 3. Direct URL Access
Even if a guest knows the direct URL (e.g., `/portal/123/timeline`), they cannot bypass the checks. The route protection blocks access.

## Error Messages

When access is denied, the error message explains which check failed:

### RBAC Permission Denied
```
Access Restricted

Guest role does not have permission to access Timeline Viewing.
The system administrator has restricted this feature in Role Management.

Why am I seeing this?
The system administrator has disabled this feature for all guests
through Role Management settings.
```

### Portal Setting Disabled
```
Access Restricted

Timeline Viewing has been disabled for this wedding portal.
The couple has chosen to restrict access to this feature.

Why am I seeing this?
The couple has disabled this feature for their wedding portal
through Portal Settings.
```

## Testing the Dual Permission System

### Test 1: Disable RBAC Permission
1. As Super Admin, go to **Admin → Role Management**
2. Edit **Guest** role
3. Uncheck `timeline.read`
4. Save
5. Refresh guest portal
6. **Expected**: Timeline navigation hidden, route blocked

### Test 2: Disable Portal Setting
1. As Couple, go to **Planning → Portal Settings**
2. Toggle **Allow Timeline Viewing** OFF
3. Save
4. Refresh guest portal
5. **Expected**: Timeline navigation hidden, route blocked

### Test 3: Enable Both
1. Super Admin enables `timeline.read` in Role Management
2. Couple enables `allowTimelineViewing` in Portal Settings
3. Refresh guest portal
4. **Expected**: Timeline navigation visible, route accessible

### Test 4: Direct URL Access
1. Disable timeline using either method
2. Try accessing `/portal/{weddingId}/timeline` directly
3. **Expected**: Error page shown, access denied

## Real-Time Updates

Both permission systems use **real-time Firestore listeners**:

- **RBAC Changes**: Take effect in 2-3 seconds across all active sessions
- **Portal Settings Changes**: Take effect immediately when saved

Guests don't need to log out/in or refresh the page - changes propagate automatically.

## Technical Implementation

### useGuestRolePermissions Hook
```javascript
const { hasPermission, loading } = useGuestRolePermissions();

// Check if guest has permission
if (hasPermission('timeline.read')) {
  // Show timeline
}
```

### Permission Check Logic
```javascript
// In navigation filtering
if (item.requiredPermission && !hasPermission(item.requiredPermission)) {
  return false; // Hide navigation item
}

if (item.requiresSetting) {
  const settingValue = weddingSettings[item.requiresSetting];
  if (settingValue !== true) {
    return false; // Hide navigation item
  }
}
```

## Permission Types

### Wildcard Permissions
- `*` - Full access to everything
- `timeline.*` - All timeline permissions (read, write, delete, publish)

### Specific Permissions
- `timeline.read` - View timeline
- `photos.view` - View gallery
- `photos.upload` - Upload photos
- `guests.read` - View guest list

## Best Practices

### For Super Admins
1. Use RBAC to set **platform-wide policies**
2. Remove dangerous permissions (like `photos.moderate`, `photos.delete`) from guest role
3. Keep guest role locked to essential permissions
4. Test changes on a test wedding before applying to production

### For Couples
1. Use Portal Settings to control **your wedding's features**
2. Disable features temporarily (e.g., timeline before event, uploads after event)
3. Check preview before sharing portal URL with guests

### For Developers
1. Always specify BOTH `requiredPermission` and `requiresSetting` for new features
2. Use `GuestProtectedRoute` for all protected routes
3. Test with various permission combinations
4. Provide clear error messages explaining denial reason

## Troubleshooting

### Problem: Timeline not showing in portal

**Check:**
1. Admin → Role Management → Guest role → Timeline Management → `timeline.read` is checked ✅
2. Planning → Portal Settings → **Allow Timeline Viewing** is ON ✅
3. Refresh guest portal (Ctrl+Shift+R)

### Problem: Changes not taking effect

**Solutions:**
1. Wait 2-3 seconds for real-time updates to propagate
2. Hard refresh (Ctrl+Shift+R) to clear cache
3. Check browser console for errors
4. Verify Firestore rules allow read access

### Problem: Error "Missing or insufficient permissions"

**Causes:**
1. Firestore rules blocking access
2. RBAC permissions not yet loaded
3. Wedding document missing required settings

**Solutions:**
1. Check Firestore rules for public read access to systemRoles
2. Ensure wedding document has portal settings fields
3. Initialize missing settings with defaults

## Migration Notes

### Upgrading from Old System

Old guest portals only checked Portal Settings. After upgrading:

1. **All existing wedding portal settings are preserved**
2. **Guest role RBAC permissions default to:**
   - `portal.access`
   - `photos.view`
   - `photos.upload`
   - `timeline.read`
   - `guests.read`
3. **No breaking changes** - features remain accessible by default
4. **Super admins can now restrict** features system-wide if needed

## Security Benefits

### Defense in Depth
Multiple layers of security:
1. RBAC permission check
2. Portal setting check
3. Navigation filtering
4. Route protection
5. Firestore security rules

### Principle of Least Privilege
- Default guest permissions are minimal
- Couples can further restrict for their wedding
- System admin can enforce platform-wide policies

### Auditability
- RBAC changes are logged in Firestore
- Portal settings are versioned with wedding document
- Clear separation between system-wide and wedding-specific controls

---

**Last Updated**: 2025-10-16
**Version**: 1.0.0
