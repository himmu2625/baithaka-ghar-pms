# Phase 11: Main Website Cleanup Plan

## Overview
This document outlines the cleanup process for removing PMS-specific code from the main Baithaka Ghar website after successful migration to the standalone PMS application.

---

## Files to Remove from Main Website

### 1. PMS Pages Directory
**Location:** `app/os/`
**Action:** DELETE entire directory

**Contains:**
- 56+ page files
- All PMS-specific routes
- Dashboard, bookings, inventory, F&B, events pages

### 2. PMS Components
**Location:** `components/os/`
**Action:** DELETE entire directory

**Contains:**
- Dashboard components
- Booking management components
- F&B components
- Events components
- Housekeeping components
- Analytics components

### 3. PMS-Specific Models
**Location:** `models/`
**Action:** DELETE PMS-specific models only

**Files to Remove:**
- PropertyLogin.ts
- PropertyPermission.ts
- OTAConfiguration.ts
- Staff models (if PMS-only)
- Housekeeping models
- Maintenance models
- F&B models (Menu, Orders, Inventory, etc.)
- Events models (EventBooking, Venue, etc.)

**Files to KEEP:**
- Property.ts (shared with customer booking)
- Booking.ts (customer bookings)
- User.ts (customer users)
- Review.ts
- Payment.ts (customer payments)

### 4. PMS API Routes
**Location:** `app/api/os/`
**Action:** DELETE if exists

**Routes to Remove:**
- /api/os/* (all PMS-specific endpoints)

### 5. PMS Hooks
**Location:** `hooks/`
**Action:** DELETE PMS-specific hooks

**Files to Remove:**
- use-os-auth.ts
- Any PMS-specific data fetching hooks

**Files to KEEP:**
- useAuth.ts (customer auth)
- useBooking.ts (customer bookings)
- Any customer-facing hooks

### 6. PMS Providers
**Location:** `provider/`
**Action:** DELETE PMS-specific providers

**Files to Remove:**
- OSProperty-provider.tsx

### 7. PMS Utilities
**Action:** Review and remove PMS-only utilities

### 8. PMS Documentation
**Action:** Move to PMS repository or archive

---

## Files to KEEP (Shared Resources)

### 1. Shared Models
- Property.ts (used by both customer and PMS)
- Booking.ts (customer bookings)
- Room.ts (room information)
- User.ts (customer users)
- Review.ts (customer reviews)
- Payment.ts (customer payments)

### 2. Customer-Facing Components
- All components in `components/` (except `components/os/`)
- Property listing components
- Booking flow components
- Search and filter components
- Review components

### 3. Customer API Routes
- /api/properties
- /api/bookings (customer bookings)
- /api/auth (customer authentication)
- /api/payments
- /api/reviews

### 4. Customer Pages
- Home page
- Property listing pages
- Property detail pages
- Customer booking pages
- User profile pages
- Search pages

### 5. Shared Utilities
- Database connection (lib/mongodb.ts)
- Utility functions (lib/utils.ts)
- Shared types

---

## Cleanup Process

### Step 1: Backup
```bash
# Create backup of main website
cd "c:\Users\Lenovo\Desktop\Baithaka GHAR website"
git add .
git commit -m "Backup before PMS cleanup"
git branch backup-before-pms-cleanup
```

### Step 2: Remove PMS Pages
```bash
# Remove entire /os directory
rm -rf "my-app/app/os"
```

### Step 3: Remove PMS Components
```bash
# Remove PMS components directory
rm -rf "my-app/components/os"
```

### Step 4: Remove PMS Models
Manually review and delete PMS-specific models:
- Review each model file
- Delete if PMS-only
- Keep if shared with customer booking system

### Step 5: Remove PMS API Routes
```bash
# Remove PMS API routes if they exist in separate directory
rm -rf "my-app/app/api/os"
```

### Step 6: Remove PMS Hooks and Providers
- Delete use-os-auth.ts
- Delete OSProperty-provider.tsx
- Delete any other PMS-specific hooks

### Step 7: Clean Up Dependencies
Review package.json and remove any PMS-only dependencies

### Step 8: Update Routing
- Remove any navigation links to /os routes
- Update any redirects

### Step 9: Test Main Website
- Run build: `npm run build`
- Test customer booking flow
- Test property listing
- Test authentication
- Test search functionality

### Step 10: Documentation
- Update README to reflect PMS separation
- Document that PMS is now standalone
- Update architecture diagrams

---

## Verification Checklist

### Pre-Cleanup
- [ ] Backup created
- [ ] Git branch created for safety
- [ ] PMS application verified working
- [ ] List of files to remove documented

### During Cleanup
- [ ] /app/os directory removed
- [ ] /components/os directory removed
- [ ] PMS-specific models removed
- [ ] PMS API routes removed
- [ ] PMS hooks removed
- [ ] PMS providers removed

### Post-Cleanup
- [ ] Main website builds successfully
- [ ] No broken imports or references
- [ ] Customer booking flow works
- [ ] Property listing works
- [ ] Authentication works
- [ ] No PMS routes accessible
- [ ] All tests pass (if any)

---

## Risk Mitigation

### 1. Accidental Deletion of Shared Code
**Risk:** Deleting models or components used by both systems
**Mitigation:**
- Review each file before deletion
- Keep backup branch
- Test thoroughly after cleanup

### 2. Broken Customer Functionality
**Risk:** Customer booking system breaks after PMS removal
**Mitigation:**
- Test all customer-facing features
- Keep backup for quick rollback
- Deploy cautiously

### 3. Lost Data or Configuration
**Risk:** Removing important configuration
**Mitigation:**
- Document all changes
- Preserve .env variables
- Keep database intact

---

## Estimated Impact

### Files to Remove
- **Pages:** ~56 files (app/os/)
- **Components:** ~90 files (components/os/)
- **Models:** ~30 files (PMS-specific)
- **API Routes:** ~77 endpoints
- **Hooks:** ~5 files
- **Providers:** ~2 files
- **Total:** ~260-290 files

### Files to Keep
- **Customer pages:** ~40 files
- **Customer components:** ~80 files
- **Shared models:** ~20 files
- **Customer API routes:** ~30 endpoints
- **Total:** ~170 files

### Size Reduction
- Estimated reduction: 40-50% of codebase
- Cleaner separation of concerns
- Easier maintenance for both applications

---

## Post-Cleanup Benefits

1. **Clear Separation**: Customer website and PMS are completely separate
2. **Easier Maintenance**: Each application has its own codebase
3. **Independent Deployment**: Deploy customer site and PMS independently
4. **Better Performance**: Smaller bundle sizes for customer-facing site
5. **Scalability**: Scale each application based on its needs
6. **Security**: PMS logic not exposed to customer site
7. **Team Organization**: Different teams can work on each application

---

## Timeline

**Estimated Time:** 8-16 hours

- Backup and preparation: 1 hour
- File removal: 2-3 hours
- Testing: 3-4 hours
- Bug fixes: 2-4 hours
- Documentation: 2-3 hours
- Final verification: 1-2 hours

---

## Important Notes

1. **DO NOT** delete the main website - only remove PMS-specific code
2. **KEEP** all customer-facing functionality intact
3. **TEST** thoroughly before deploying to production
4. **BACKUP** everything before starting
5. **COMMUNICATE** with team about the changes
6. **DOCUMENT** all modifications made

---

## Success Criteria

✅ Main website builds without errors
✅ Customer booking flow works completely
✅ Property listings display correctly
✅ Search and filters functional
✅ Customer authentication works
✅ Reviews and ratings functional
✅ No PMS routes accessible from main site
✅ No broken links or 404 errors
✅ All shared resources still available
✅ Database queries work correctly

---

## Next Steps After Cleanup

1. Deploy standalone PMS application
2. Deploy cleaned-up main website
3. Set up separate domains/subdomains
4. Configure separate databases (if needed)
5. Set up monitoring for both applications
6. Train staff on new PMS application
7. Monitor for any issues
8. Celebrate successful migration! 🎉
