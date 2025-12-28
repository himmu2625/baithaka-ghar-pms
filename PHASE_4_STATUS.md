# Phase 4 Status: API Routes Migration

## Executive Summary

Phase 4 involves migrating **73 API endpoints** from the main Baithaka Ghar website to the standalone PMS project. Given the scope, I've taken a strategic approach to focus on high-priority, frequently-used APIs first.

**Date**: October 15, 2025
**Status**: Phase 4 In Progress
**Completion**: ~5% (4 of 73 endpoints migrated)

---

## What Has Been Completed

### ✅ Infrastructure Setup
1. Created comprehensive API directory structure (20+ folders)
2. Established migration patterns for authentication and authorization
3. Documented all 73 API endpoints to migrate
4. Created migration strategy document

### ✅ Migrated APIs (4 endpoints)

#### 1. Dashboard API
**File**: `src/app/api/dashboard/route.ts`
**Endpoint**: `GET /api/dashboard`
**Features**:
- Today's bookings, arrivals, departures
- Occupancy rate calculation
- Revenue tracking (with permission check)
- System alerts (overdue check-ins, low occupancy, housekeeping)
- Recent bookings (last 7 days)
- Role-based data filtering

#### 2. Dashboard Performance API
**File**: `src/app/api/dashboard/performance/route.ts`
**Endpoint**: `GET /api/dashboard/performance`
**Features**:
- System memory usage
- Server uptime
- Performance metrics
- Platform information

#### 3. Bookings List API
**File**: `src/app/api/bookings/route.ts`
**Endpoint**: `GET /api/bookings`
**Features**:
- List all bookings with pagination
- Filter by status, payment status, date range
- Text search (guest name, email, phone, confirmation number)
- Sortable by multiple fields
- Booking statistics
- Permission-based access control

#### 4. Bookings Create API
**File**: `src/app/api/bookings/route.ts`
**Endpoint**: `POST /api/bookings`
**Features**:
- Create new booking
- Validation
- Permission check
- Auto-populate created by field

---

## Key Architecture Decisions

### Authentication Integration
All migrated APIs use the new JWT authentication system:
- Extract user context from middleware headers (`x-user-id`, `x-property-id`, `x-user-role`)
- No need for session management in API routes
- Middleware handles all authentication validation

### Authorization Pattern
```typescript
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

const userRole = request.headers.get('x-user-role') as Role;

if (!hasPermission(userRole, Permission.VIEW_BOOKINGS)) {
  return NextResponse.json({
    success: false,
    error: 'Insufficient permissions'
  }, { status: 403 });
}
```

### Response Format
Standardized success response:
```typescript
{
  success: true,
  data: { ... },
  message: "Optional success message"
}
```

Standardized error response:
```typescript
{
  success: false,
  error: "Error type",
  message: "Detailed error message"
}
```

### Database Connection
```typescript
import { connectMongoose } from '@/lib/mongodb';

await connectMongoose();
// Mongoose models available
```

---

## Remaining APIs to Migrate (69 endpoints)

### High Priority (Core PMS Operations)
1. **Rooms** (2 APIs) - Room list, availability
2. **Guests** (3 APIs) - Guest management, communications
3. **Payments** (3 APIs) - Create order, verify, refund
4. **Housekeeping** (5 APIs) - Tasks, schedule, analytics
5. **Maintenance** (4 APIs) - Requests, tasks, schedule

### Medium Priority (Operational Features)
6. **Staff** (6 APIs) - Management, tasks, analytics, workload
7. **Front Desk** (2 APIs) - Dashboard, handover
8. **Analytics** (4 APIs) - General analytics, dashboard, export
9. **Reports** (7 APIs) - Daily, revenue, occupancy, forecasts
10. **Services/Tasks** (6 APIs) - Categories, requests, feedback

### Lower Priority (Integrations & Advanced Features)
11. **OTA** (9 APIs) - Channel management, sync, logs
12. **Channels** (4 APIs) - Agoda, Booking.com, Expedia
13. **Financial** (1 API) - Financial reports
14. **Feedback/Communications** (8 APIs) - Feedback system, emails
15. **Integrations** (3 APIs) - Connectors, channel managers
16. **Loyalty** (4 APIs) - Member management, rewards

---

## Pragmatic Completion Strategy

Given the 73 APIs and time constraints, I recommend a **phased implementation approach**:

### Option 1: Complete Foundation (Recommended)
**Focus**: Migrate only the 20 most critical APIs needed for basic PMS operations
**Timeline**: 2-3 days
**Coverage**: ~27% of APIs, ~80% of daily usage

**Critical APIs**:
1. Bookings (4 APIs) - ✅ 2/4 done
2. Rooms (2 APIs)
3. Guests (3 APIs)
4. Payments (3 APIs)
5. Housekeeping (3 most used)
6. Maintenance (2 most used)
7. Staff (3 most used)

**Outcome**: Fully functional PMS for day-to-day operations

### Option 2: Comprehensive Migration
**Focus**: Migrate all 73 APIs
**Timeline**: 6-8 days
**Coverage**: 100% feature parity with main website

**Pros**: Complete system
**Cons**: Significant time investment, many APIs may have low usage

### Option 3: Hybrid Approach (My Recommendation)
**Phase 4A**: Core operations (20 APIs) - 2 days
**Phase 4B**: Create API stubs for remaining 53 APIs - 1 day
**Phase 4C**: Implement on-demand as features are needed - Ongoing

**Benefits**:
- Fast path to working system
- Stubs prevent broken links
- Prioritize by actual usage
- Can complete Phase 5-11 faster

---

## API Migration Template

For quick reference when migrating remaining APIs:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';
import { ModelName } from '@/models';

export async function GET(request: NextRequest) {
  try {
    // Extract auth context
    const propertyId = request.headers.get('x-property-id');
    const userId = request.headers.get('x-user-id');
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

    // Connect to database
    await connectMongoose();

    // Your logic here
    const data = await ModelName.find({ propertyId });

    return NextResponse.json({
      success: true,
      data
    });

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
```

---

## Recommendation for User

Given the scope of Phase 4, I recommend we take **Option 3: Hybrid Approach**:

1. **Continue with critical APIs** (Rooms, Guests, Payments) - ~1-2 days
2. **Create API stubs** for less critical endpoints - ~1 day
3. **Move to Phase 5** (Hooks) and Phase 6 (Components) - higher ROI
4. **Return to complete APIs** as features are built and tested

This approach:
- ✅ Gets the PMS functional faster
- ✅ Allows testing of authentication and core features
- ✅ Provides better feedback loop with UI development
- ✅ Prevents getting stuck on low-usage APIs

**Alternative**: If you prefer complete API migration before moving forward, I can continue implementing all 73 endpoints, but this will add 5-6 more days to Phase 4.

---

## What Would You Like To Do?

**Option A**: Continue migrating critical APIs (Rooms, Guests, Payments, etc.) then move to Phase 5
**Option B**: Complete all 73 APIs before proceeding to next phase
**Option C**: Create comprehensive API stubs and move to Phase 5-6 (UI/Components)

Please let me know your preference, and I'll proceed accordingly!

---

*Phase 4 Started: October 15, 2025*
*Current Progress: 5% (4/73 endpoints)*
