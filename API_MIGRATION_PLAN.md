# API Migration Plan - Phase 4

## Overview

This document outlines the migration of 73 API endpoints from the main Baithaka Ghar website to the standalone PMS project.

**Total API Routes**: 73 endpoints
**Status**: In Progress
**Approach**: Systematic category-by-category migration with authentication integration

---

## Migration Strategy

### Key Changes from Main Website APIs

1. **Authentication**: Replace NextAuth with custom JWT authentication
   - Remove `getServerSession(authOptions)`
   - Use middleware-injected headers: `x-user-id`, `x-property-id`, `x-user-role`

2. **Authorization**: Replace main website RBAC with PMS RBAC
   - Use `hasPermission(role, Permission.XXX)` from `@/lib/auth/rbac`
   - Remove property ownership checks (PMS is single-property focused)

3. **Database Connection**: Update imports
   - From: `connectToDatabase()` from `@/lib/db/enhanced-mongodb`
   - To: `connectMongoose()` from `@/lib/mongodb`

4. **Models**: Update imports
   - From: `@/models/Booking`, `@/models/Property`, etc.
   - To: `@/models` with PMS-specific models (Enhanced*)

5. **Property Context**: Single property focus
   - Remove `propertyId` from URL params in most cases
   - Always use `x-property-id` from headers

6. **Error Handling**: Simplified error responses
   - Remove complex error handler classes
   - Use standard NextResponse.json with status codes

---

## API Categories & Migration Status

### 1. Dashboard APIs (2/2) ✅
- ✅ `GET /api/dashboard` - Main dashboard data
- ✅ `GET /api/dashboard/performance` - Performance metrics

### 2. Booking APIs (1/4) ⏳
- ✅ `GET /api/bookings` - List bookings with filters
- ✅ `POST /api/bookings` - Create booking
- ⏳ `GET /api/bookings/bulk` - Bulk booking operations
- ⏳ `POST /api/bookings/bulk/email` - Bulk email to guests
- ⏳ `GET /api/bookings/reminders` - Booking reminders

### 3. Room APIs (0/2) ⏳
- ⏳ `GET /api/rooms` - List rooms with availability
- ⏳ `GET /api/rooms/availability` - Check availability

### 4. Guest APIs (0/3) ⏳
- ⏳ `GET /api/guests` - List guests
- ⏳ `GET /api/guests/[id]` - Guest details
- ⏳ `GET /api/guests/[id]/communication` - Guest communications

### 5. Staff APIs (0/6) ⏳
- ⏳ `GET /api/staff` - List staff
- ⏳ `GET /api/staff/[id]` - Staff details
- ⏳ `GET /api/staff/[id]/management` - Staff management
- ⏳ `GET /api/staff/analytics` - Staff analytics
- ⏳ `GET /api/staff/tasks` - Staff tasks
- ⏳ `GET /api/staff/workload` - Staff workload

### 6. Financial APIs (0/1) ⏳
- ⏳ `GET /api/financial/[id]` - Financial data

### 7. Analytics APIs (0/4) ⏳
- ⏳ `GET /api/analytics` - General analytics
- ⏳ `GET /api/analytics/[id]` - Specific analytics
- ⏳ `GET /api/analytics/[id]/dashboard` - Analytics dashboard
- ⏳ `GET /api/analytics/[id]/export` - Export analytics

### 8. Housekeeping APIs (0/5) ⏳
- ⏳ `GET /api/housekeeping` - List housekeeping tasks
- ⏳ `GET /api/housekeeping/tasks` - Task list
- ⏳ `GET /api/housekeeping/schedule` - Cleaning schedule
- ⏳ `GET /api/housekeeping/analytics` - Housekeeping analytics
- ⏳ `GET /api/housekeeping/[taskId]` - Task details

### 9. Maintenance APIs (0/4) ⏳
- ⏳ `GET /api/maintenance` - List maintenance requests
- ⏳ `GET /api/maintenance/tasks` - Task list
- ⏳ `GET /api/maintenance/schedule` - Maintenance schedule
- ⏳ `GET /api/maintenance/analytics` - Maintenance analytics
- ⏳ `GET /api/maintenance/[id]` - Request details

### 10. Payment APIs (0/3) ⏳
- ⏳ `POST /api/payments/create-order` - Create payment order
- ⏳ `POST /api/payments/verify` - Verify payment
- ⏳ `POST /api/payments/refund` - Process refund

### 11. Report APIs (0/7) ⏳
- ⏳ `GET /api/reports/daily` - Daily report
- ⏳ `GET /api/reports/revenue` - Revenue report
- ⏳ `GET /api/reports/occupancy` - Occupancy report
- ⏳ `GET /api/reports/forecast` - Forecast report
- ⏳ `GET /api/reports/demographics` - Guest demographics
- ⏳ `GET /api/reports/patterns` - Booking patterns
- ⏳ `GET /api/reports/list` - List all reports

### 12. OTA APIs (0/9) ⏳
- ⏳ `GET /api/ota/channels` - List OTA channels
- ⏳ `GET /api/ota/channels/[id]` - Channel details
- ⏳ `POST /api/ota/sync-inventory` - Sync inventory to OTAs
- ⏳ `GET /api/ota/sync-logs/[id]` - Sync logs
- ⏳ `POST /api/ota/test-connection` - Test OTA connection
- ⏳ `GET /api/ota-config/[id]` - OTA configuration
- ⏳ `POST /api/ota-core/sync` - Core sync operation
- ⏳ `GET /api/ota-management` - OTA management dashboard
- ⏳ `GET /api/properties` - Property list for OTA

### 13. Channel APIs (0/4) ⏳
- ⏳ `POST /api/channels/agoda` - Agoda integration
- ⏳ `POST /api/channels/booking-com` - Booking.com integration
- ⏳ `POST /api/channels/expedia` - Expedia integration
- ⏳ `POST /api/channels/sync` - Sync all channels

### 14. Feedback/Communication APIs (0/8) ⏳
- ⏳ `GET /api/feedback` - List feedback
- ⏳ `POST /api/feedback/submit` - Submit feedback
- ⏳ `POST /api/feedback/request` - Request feedback
- ⏳ `GET /api/feedback/analytics` - Feedback analytics
- ⏳ `POST /api/communications/email` - Send email

### 15. Front Desk APIs (0/2) ⏳
- ⏳ `GET /api/front-desk/dashboard` - Front desk dashboard
- ⏳ `GET /api/front-desk/handover` - Shift handover notes

### 16. Service/Task APIs (0/6) ⏳
- ⏳ `GET /api/services/categories` - Service categories
- ⏳ `GET /api/services/requests` - Service requests
- ⏳ `POST /api/services/feedback` - Service feedback
- ⏳ `GET /api/tasks/pending` - Pending tasks

### 17. Integration/Connector APIs (0/3) ⏳
- ⏳ `POST /api/integrations/connect` - Connect integration
- ⏳ `POST /api/connectors/channel-manager` - Channel manager connector
- ⏳ `POST /api/connectors/pms` - PMS connector

### 18. Loyalty APIs (0/4) ⏳
- ⏳ `GET /api/loyalty/analytics` - Loyalty analytics
- ⏳ `POST /api/loyalty/booking` - Loyalty booking
- ⏳ `GET /api/loyalty/members` - Loyalty members
- ⏳ `GET /api/loyalty/rewards` - Loyalty rewards

---

## Migration Patterns

### Pattern 1: Basic GET Endpoint

**Before (Main Website)**:
```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { validateOSAccess } from '@/lib/auth/os-auth';
import { connectToDatabase } from '@/lib/db/enhanced-mongodb';

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const hasAccess = await validateOSAccess(session.user.email, propertyId);
  if (!hasAccess) {
    return NextResponse.json({ error: 'Access denied' }, { status: 403 });
  }

  await connectToDatabase();
  // ... logic
}
```

**After (PMS)**:
```typescript
import { connectMongoose } from '@/lib/mongodb';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

export async function GET(request: NextRequest) {
  // Get from middleware headers
  const propertyId = request.headers.get('x-property-id');
  const userRole = request.headers.get('x-user-role') as Role;

  if (!propertyId) {
    return NextResponse.json({
      success: false,
      error: 'Unauthorized'
    }, { status: 401 });
  }

  // Check permissions
  if (!hasPermission(userRole, Permission.VIEW_XXX)) {
    return NextResponse.json({
      success: false,
      error: 'Insufficient permissions'
    }, { status: 403 });
  }

  await connectMongoose();
  // ... logic
}
```

### Pattern 2: POST Endpoint with Creation

**Before**:
```typescript
export async function POST(request: NextRequest, { params }: { params: { propertyId: string } }) {
  const session = await getServerSession();
  const propertyId = params.propertyId;

  // Validation
  const body = await request.json();
  const validatedData = validateSchema(body);

  // Create
  const item = new Model({
    ...validatedData,
    propertyId,
    createdBy: session.user.id
  });

  await item.save();
}
```

**After**:
```typescript
export async function POST(request: NextRequest) {
  const propertyId = request.headers.get('x-property-id');
  const userId = request.headers.get('x-user-id');
  const userRole = request.headers.get('x-user-role') as Role;

  if (!hasPermission(userRole, Permission.CREATE_XXX)) {
    return NextResponse.json({
      success: false,
      error: 'Insufficient permissions'
    }, { status: 403 });
  }

  const body = await request.json();

  const item = new Model({
    ...body,
    propertyId,
    createdBy: userId
  });

  await item.save();
}
```

---

## Priority Migration Order

### Phase 4A: Core Operations (High Priority)
1. ✅ Dashboard APIs
2. ✅ Booking APIs (partial)
3. Room APIs
4. Guest APIs
5. Payment APIs

### Phase 4B: Operational Features (Medium Priority)
6. Housekeeping APIs
7. Maintenance APIs
8. Staff APIs
9. Front Desk APIs
10. Task/Service APIs

### Phase 4C: Analytics & Reports (Medium Priority)
11. Analytics APIs
12. Report APIs
13. Financial APIs

### Phase 4D: Integrations (Lower Priority)
14. OTA APIs
15. Channel APIs
16. Integration/Connector APIs
17. Loyalty APIs
18. Communication/Feedback APIs

---

## Testing Strategy

### 1. Unit Testing (Per API)
- Valid request with permissions ✓
- Request without authentication ✓
- Request without permissions ✓
- Invalid data validation ✓
- Database errors ✓

### 2. Integration Testing
- End-to-end booking flow
- Payment processing
- OTA sync operations
- Report generation

### 3. Performance Testing
- Load testing critical endpoints
- Query optimization
- Caching strategy

---

## Known Issues & Solutions

### Issue 1: Property ID in URLs
**Problem**: Main website uses `[propertyId]` in many routes
**Solution**: Remove from URL, use `x-property-id` header instead

### Issue 2: Complex RBAC in main website
**Problem**: Multiple role hierarchies and property ownership checks
**Solution**: Simplified single-property PMS RBAC with 7 roles

### Issue 3: Error handling classes
**Problem**: Main website uses custom error classes (ValidationError, DatabaseError, etc.)
**Solution**: Use standard HTTP responses with descriptive error messages

### Issue 4: NextAuth session structure
**Problem**: Session structure differs between NextAuth and JWT
**Solution**: Map middleware headers to expected user context

---

## Environment Variables

Ensure these are set for API functionality:

```env
# Database
MONGODB_URI=mongodb+srv://...

# Authentication
JWT_SECRET=...
JWT_REFRESH_SECRET=...

# Payment (Razorpay)
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
NEXT_PUBLIC_RAZORPAY_KEY_ID=...

# Cloud Storage (Cloudinary)
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Email
EMAIL_SERVER_HOST=...
EMAIL_SERVER_PORT=...
EMAIL_SERVER_USER=...
EMAIL_SERVER_PASSWORD=...

# OTA
OTA_ENCRYPTION_KEY=...
```

---

## Progress Tracking

**Completed**: 4/73 (5%)
**In Progress**: Booking APIs
**Remaining**: 69 APIs

**Estimated Time**:
- Phase 4A (Core): 2 days
- Phase 4B (Operations): 2 days
- Phase 4C (Analytics): 1.5 days
- Phase 4D (Integrations): 2 days
- Testing: 1 day
- **Total**: ~8.5 days

---

## Next Steps

1. Complete core booking APIs
2. Implement room management APIs
3. Add guest management APIs
4. Integrate payment processing
5. Build housekeeping & maintenance APIs
6. Create analytics & reporting APIs
7. Implement OTA integration APIs
8. Test all endpoints
9. Document API changes

---

*Last Updated: October 15, 2025*
*Status: Phase 4 In Progress - 5% Complete*
