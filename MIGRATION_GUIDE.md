# PMS Migration Guide - Step-by-Step Instructions

## Overview
This guide provides detailed, step-by-step instructions for migrating the PMS system from the main Baithaka Ghar website to this standalone application.

## Current Status

### ✅ Completed Steps
1. ✅ Project initialization (Next.js 15 with TypeScript)
2. ✅ Core dependencies installed
3. ✅ Project structure created
4. ✅ Database connection utility created
5. ✅ Common utility functions created
6. ✅ TypeScript types defined
7. ✅ Configuration files set up

### 🔄 Next Steps - Migration Phases

---

## Phase 1: Models Migration (CURRENT PHASE)

### Step 1.1: Create Models Directory Structure
```bash
mkdir -p src/models/{core,operations,financial,fb,events}
```

### Step 1.2: Copy PMS-Specific Models
Copy these models from main website to PMS project:

**Core Models** (`src/models/core/`):
- PropertyLogin.ts
- PropertyPermission.ts
- PropertyManagement.ts
- UserRole.ts
- UserSession.ts
- UserPermission.ts
- SecurityEvent.ts
- LoginAttempt.ts
- AccessLog.ts
- TwoFactorAuth.ts

**Room & Inventory Models** (`src/models/core/`):
- EnhancedRoom.ts
- RoomMaintenance.ts
- RoomAsset.ts
- RoomInventoryItem.ts

**Booking Models** (`src/models/core/`):
- EnhancedBooking.ts
- BookingRoom.ts
- BookingStatus.ts
- GuestMessage.ts

**Staff Models** (`src/models/operations/`):
- Staff.ts
- StaffMember.ts
- StaffAttendance.ts
- StaffRole.ts
- Department.ts
- Task.ts
- HousekeepingTask.ts
- MaintenanceRequest.ts

**F&B Models** (`src/models/fb/`):
- FBOrder.ts
- FBOrderItem.ts
- FBInventory.ts
- Kitchen.ts
- MenuItem.ts
- MenuCategory.ts
- MenuModifier.ts
- Order.ts
- Recipe.ts
- Reservation.ts
- Table.ts

**Events Models** (`src/models/events/`):
- EventBooking.ts
- EventVenue.ts
- EventPackage.ts
- EventMenu.ts
- EventService.ts
- EventEquipment.ts
- EventStaff.ts
- EventType.ts
- EventInvoice.ts
- EventQuote.ts
- EventContract.ts
- EventLead.ts
- EventAutomation.ts
- EventTimeline.ts
- EventCheckin.ts
- EventFeedback.ts

**Financial Models** (`src/models/financial/`):
- EnhancedPayment.ts
- Commission.ts
- GeneratedReport.ts
- ReportTemplate.ts
- ReportSchedule.ts

**OTA Models** (`src/models/core/`):
- OTAChannelConfig.ts
- OTAPropertyConfig.ts

### Step 1.3: Update Model Imports
After copying each model:
1. Update import paths to use `@/` alias
2. Update database connection imports to use new `@/lib/mongodb`
3. Test compilation: `npm run build`

---

## Phase 2: Authentication System Migration

### Step 2.1: Create Auth Directory
```bash
mkdir -p src/lib/auth
```

### Step 2.2: Create JWT Utilities
Create `src/lib/auth/jwt.ts` with:
- Token generation
- Token verification
- Refresh token logic

### Step 2.3: Create Auth Middleware
Create `src/middleware.ts` for:
- Route protection
- Session validation
- Role-based access control

### Step 2.4: Create Auth API Routes
Create authentication endpoints:
- `/api/auth/login` - Login endpoint
- `/api/auth/logout` - Logout endpoint
- `/api/auth/verify` - Token verification
- `/api/auth/refresh` - Refresh token
- `/api/auth/me` - Current user info

### Step 2.5: Create Auth Context/Hook
Create `src/hooks/use-auth.ts` for:
- Authentication state management
- Login/logout functions
- User session management

---

## Phase 3: API Routes Migration

### Step 3.1: Create API Directory Structure
```bash
mkdir -p src/app/api/{dashboard,bookings,rooms,guests,staff,financial,analytics,fb,events,ota}
```

### Step 3.2: Migrate API Routes
Copy and update API routes from main website (`/api/os/*`):

**Priority Order:**
1. Dashboard APIs (`/api/dashboard/*`)
2. Property APIs (`/api/properties/*`)
3. Booking APIs (`/api/bookings/*`)
4. Room APIs (`/api/rooms/*`)
5. Guest APIs (`/api/guests/*`)
6. Staff APIs (`/api/staff/*`)
7. Financial APIs (`/api/financial/*`)
8. Analytics APIs (`/api/analytics/*`)
9. F&B APIs (`/api/fb/*`)
10. Events APIs (`/api/events/*`)
11. OTA APIs (`/api/ota/*`)
12. Other operational APIs

### Step 3.3: Update API Route Paths
For each migrated API route:
1. Remove `/os` prefix from URLs
2. Update imports to use `@/` alias
3. Update database connection usage
4. Update authentication checks
5. Test endpoint functionality

---

## Phase 4: Hooks Migration

### Step 4.1: Create Hooks Directory
Structure already created: `src/hooks/`

### Step 4.2: Copy PMS-Specific Hooks
- use-os-dashboard.ts → use-dashboard.ts
- use-os-auth.ts → use-auth.ts
- use-auth-rbac.ts
- useMobileCheckIn.ts
- useAccessibility.ts
- use-websocket.ts
- use-optimized-fetch.ts
- use-network-status.ts

### Step 4.3: Update Hook Dependencies
Update imports and dependencies for each hook.

---

## Phase 5: Components Migration

### Step 5.1: Create Component Directory Structure
```bash
mkdir -p src/components/{ui,layout,dashboard,bookings,rooms,guests,staff,financial,fb,events,common}
```

### Step 5.2: Copy Shared UI Components
From main website `components/ui/`:
- button.tsx
- input.tsx
- card.tsx
- dialog.tsx
- dropdown-menu.tsx
- select.tsx
- tabs.tsx
- toast.tsx
- table.tsx
- badge.tsx
- etc.

### Step 5.3: Copy PMS-Specific Components
Copy all components from main website `components/os/`:
- Theme components
- Layout components
- Dashboard components
- F&B components
- Events components
- All other PMS-specific components

### Step 5.4: Update Component Imports
Update all import paths in components.

---

## Phase 6: Pages Migration

### Step 6.1: Create Page Structure
```bash
mkdir -p src/app/{login,dashboard,bookings,rooms,inventory,guests,staff,financial,analytics,fb,events,ota,settings}
```

### Step 6.2: Migrate Pages
Copy all pages from main website `app/os/` to PMS root:
- `/os/login` → `/login`
- `/os/dashboard/[id]` → `/dashboard/[id]`
- `/os/bookings/[propertyId]` → `/bookings/[propertyId]`
- etc.

### Step 6.3: Update Page Routes
Remove `/os` prefix from all internal navigation and links.

---

## Phase 7: Layout & Navigation

### Step 7.1: Update Root Layout
Modify `src/app/layout.tsx` with PMS-specific:
- Metadata
- Providers
- Global styles

### Step 7.2: Create PMS Layout
Create authenticated layout for PMS pages with:
- Sidebar navigation
- Header
- User menu
- Logout functionality

### Step 7.3: Update Navigation Links
Update all navigation to use new route structure (without `/os`).

---

## Phase 8: Environment Configuration

### Step 8.1: Create Environment File
Copy `.env.example` to `.env.local` and configure:
- MongoDB URI (separate PMS database)
- JWT secrets
- API keys (Razorpay, Cloudinary, etc.)
- OTA credentials

### Step 8.2: Update Environment Variables
Ensure all environment variables are PMS-specific.

---

## Phase 9: Testing

### Step 9.1: Test Authentication
- [ ] Login functionality
- [ ] Logout functionality
- [ ] Token refresh
- [ ] Role-based access
- [ ] Session management

### Step 9.2: Test Core Features
- [ ] Dashboard loads correctly
- [ ] Property selection works
- [ ] Booking management
- [ ] Room management
- [ ] Guest management
- [ ] Staff management

### Step 9.3: Test Modules
- [ ] F&B module
- [ ] Events module
- [ ] OTA integration
- [ ] Financial reports
- [ ] Analytics

### Step 9.4: Test Data Flow
- [ ] Database connections
- [ ] API endpoints
- [ ] Real-time updates (WebSocket)
- [ ] File uploads (Cloudinary)
- [ ] Payment processing

---

## Phase 10: Main Website Cleanup

### Step 10.1: Document Current State
Before deletion, ensure PMS system is fully functional.

### Step 10.2: Remove PMS Code from Website
Delete from main website:
- `/app/os/*` directory
- `/app/api/os/*` directory
- `/components/os/*` directory
- PMS-specific models (see list in documentation)
- PMS-specific hooks
- PMS-specific utilities

### Step 10.3: Update Middleware
Remove PMS route protection from main website middleware.

### Step 10.4: Update Dependencies
Remove PMS-specific dependencies from main website `package.json`.

### Step 10.5: Test Website
- [ ] Website builds without errors
- [ ] All website features work
- [ ] No broken links
- [ ] No console errors

---

## Migration Checklist

### Models
- [ ] All 50+ PMS models copied
- [ ] Model imports updated
- [ ] Database connections working

### Authentication
- [ ] JWT utilities created
- [ ] Auth middleware created
- [ ] Auth API routes created
- [ ] Auth hooks created
- [ ] Login/logout working

### API Routes
- [ ] 80+ API routes migrated
- [ ] All endpoints tested
- [ ] Authentication working
- [ ] Database operations working

### Hooks
- [ ] 8+ hooks migrated
- [ ] Dependencies updated
- [ ] Functionality tested

### Components
- [ ] Shared UI components copied
- [ ] 90+ PMS components migrated
- [ ] Imports updated
- [ ] Styling correct

### Pages
- [ ] 60+ pages migrated
- [ ] Routes updated (no `/os` prefix)
- [ ] Navigation working
- [ ] Layouts correct

### Configuration
- [ ] Environment variables set
- [ ] Database configured
- [ ] External APIs configured
- [ ] Build configuration complete

### Testing
- [ ] Authentication tested
- [ ] All features tested
- [ ] Performance acceptable
- [ ] Security verified

### Cleanup
- [ ] PMS code removed from website
- [ ] Website tested
- [ ] Website builds cleanly
- [ ] Dependencies optimized

---

## Post-Migration Tasks

### 1. Documentation
- [ ] Update API documentation
- [ ] Create user guides
- [ ] Document deployment process
- [ ] Document architecture

### 2. Deployment
- [ ] Set up production database
- [ ] Configure production environment
- [ ] Set up CI/CD pipeline
- [ ] Deploy to production

### 3. Monitoring
- [ ] Set up error tracking
- [ ] Set up performance monitoring
- [ ] Set up logging
- [ ] Set up alerts

---

## Troubleshooting

### Common Issues

**Issue: Module not found errors**
- Solution: Update import paths to use `@/` alias
- Check tsconfig.json paths configuration

**Issue: Database connection fails**
- Solution: Verify MONGODB_URI in .env.local
- Check database permissions
- Verify network connectivity

**Issue: Authentication not working**
- Solution: Check JWT_SECRET configuration
- Verify middleware is running
- Check cookie settings

**Issue: Components not rendering**
- Solution: Verify all dependencies installed
- Check for missing Tailwind classes
- Review browser console for errors

**Issue: API routes returning 404**
- Solution: Verify route file structure
- Check Next.js app router conventions
- Review middleware configuration

---

## Support & Resources

### Internal Resources
- Main documentation: `PMS_SEPARATION_DOCUMENTATION.md`
- Original website code: `c:\Users\Lenovo\Desktop\Baithaka GHAR website\my-app`
- PMS project: `c:\Users\Lenovo\Desktop\baithaka-ghar-pms`

### External Resources
- Next.js Documentation: https://nextjs.org/docs
- MongoDB Documentation: https://www.mongodb.com/docs
- TypeScript Documentation: https://www.typescriptlang.org/docs

---

## Timeline

- **Phase 1 (Models)**: 1-2 days
- **Phase 2 (Authentication)**: 2 days
- **Phase 3 (API Routes)**: 3-4 days
- **Phase 4 (Hooks)**: 1 day
- **Phase 5 (Components)**: 3-4 days
- **Phase 6 (Pages)**: 2-3 days
- **Phase 7 (Layout)**: 1 day
- **Phase 8 (Configuration)**: 1 day
- **Phase 9 (Testing)**: 3-4 days
- **Phase 10 (Cleanup)**: 2-3 days

**Total Estimated Time**: 19-27 days

---

**Last Updated**: 2025-10-14
**Status**: Models Migration In Progress
