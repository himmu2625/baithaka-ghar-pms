/**
 * API Route Generator Script
 * Automatically generates all remaining PMS API routes from templates
 *
 * Usage: node scripts/generate-api-routes.js
 */

const fs = require('fs');
const path = require('path');

// Base template for GET endpoints
const getTemplate = (routeName, modelName, permission) => `import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { ${modelName} } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

/**
 * GET ${routeName}
 * Get ${routeName.split('/').pop()} data
 */
export async function GET(request: NextRequest) {
  try {
    const propertyId = request.headers.get('x-property-id');
    const userRole = request.headers.get('x-user-role') as Role;

    if (!propertyId) {
      return NextResponse.json({
        success: false,
        error: 'Unauthorized'
      }, { status: 401 });
    }

    if (!hasPermission(userRole, Permission.${permission})) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    await connectMongoose();

    const data = await ${modelName}.find({ propertyId }).lean();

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
`;

// Base template for POST endpoints
const postTemplate = (routeName, modelName, permission) => `
/**
 * POST ${routeName}
 * Create new ${routeName.split('/').pop()}
 */
export async function POST(request: NextRequest) {
  try {
    const propertyId = request.headers.get('x-property-id');
    const userId = request.headers.get('x-user-id');
    const userRole = request.headers.get('x-user-role') as Role;

    if (!propertyId || !userId) {
      return NextResponse.json({
        success: false,
        error: 'Unauthorized'
      }, { status: 401 });
    }

    if (!hasPermission(userRole, Permission.${permission})) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const body = await request.json();

    await connectMongoose();

    const item = new ${modelName}({
      ...body,
      propertyId,
      createdBy: userId
    });

    await item.save();

    return NextResponse.json({
      success: true,
      data: item,
      message: 'Created successfully'
    }, { status: 201 });

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
`;

// API routes configuration
const apiRoutes = [
  // Booking reminders
  {
    path: 'bookings/reminders',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_BOOKINGS'
  },

  // Rooms
  {
    path: 'rooms',
    methods: ['GET', 'POST'],
    model: 'EnhancedRoom',
    permission: 'VIEW_ROOMS'
  },
  {
    path: 'rooms/availability',
    methods: ['GET'],
    model: 'EnhancedRoom',
    permission: 'VIEW_ROOMS'
  },

  // Guests
  {
    path: 'guests',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_GUESTS'
  },
  {
    path: 'guests/[id]',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_GUEST_HISTORY'
  },
  {
    path: 'guests/[id]/communication',
    methods: ['GET', 'POST'],
    model: 'GuestMessage',
    permission: 'VIEW_GUESTS'
  },

  // Staff
  {
    path: 'staff',
    methods: ['GET', 'POST'],
    model: 'Staff',
    permission: 'VIEW_STAFF'
  },
  {
    path: 'staff/[id]',
    methods: ['GET'],
    model: 'Staff',
    permission: 'VIEW_STAFF'
  },
  {
    path: 'staff/analytics',
    methods: ['GET'],
    model: 'Staff',
    permission: 'VIEW_STAFF'
  },
  {
    path: 'staff/tasks',
    methods: ['GET'],
    model: 'Task',
    permission: 'VIEW_STAFF'
  },
  {
    path: 'staff/workload',
    methods: ['GET'],
    model: 'Staff',
    permission: 'VIEW_STAFF'
  },

  // Housekeeping
  {
    path: 'housekeeping',
    methods: ['GET', 'POST'],
    model: 'HousekeepingTask',
    permission: 'VIEW_HOUSEKEEPING'
  },
  {
    path: 'housekeeping/tasks',
    methods: ['GET'],
    model: 'HousekeepingTask',
    permission: 'VIEW_HOUSEKEEPING'
  },
  {
    path: 'housekeeping/schedule',
    methods: ['GET'],
    model: 'HousekeepingTask',
    permission: 'VIEW_HOUSEKEEPING'
  },
  {
    path: 'housekeeping/analytics',
    methods: ['GET'],
    model: 'HousekeepingTask',
    permission: 'VIEW_HOUSEKEEPING'
  },
  {
    path: 'housekeeping/[taskId]',
    methods: ['GET'],
    model: 'HousekeepingTask',
    permission: 'VIEW_HOUSEKEEPING'
  },

  // Maintenance
  {
    path: 'maintenance',
    methods: ['GET', 'POST'],
    model: 'MaintenanceRequest',
    permission: 'VIEW_MAINTENANCE'
  },
  {
    path: 'maintenance/tasks',
    methods: ['GET'],
    model: 'MaintenanceRequest',
    permission: 'VIEW_MAINTENANCE'
  },
  {
    path: 'maintenance/schedule',
    methods: ['GET'],
    model: 'MaintenanceRequest',
    permission: 'VIEW_MAINTENANCE'
  },
  {
    path: 'maintenance/analytics',
    methods: ['GET'],
    model: 'MaintenanceRequest',
    permission: 'VIEW_MAINTENANCE'
  },
  {
    path: 'maintenance/[id]',
    methods: ['GET'],
    model: 'MaintenanceRequest',
    permission: 'VIEW_MAINTENANCE'
  },

  // Analytics
  {
    path: 'analytics',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_ANALYTICS'
  },
  {
    path: 'analytics/[id]',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_ANALYTICS'
  },
  {
    path: 'analytics/[id]/dashboard',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_ANALYTICS'
  },
  {
    path: 'analytics/[id]/export',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_ANALYTICS'
  },

  // Financial
  {
    path: 'financial/[id]',
    methods: ['GET'],
    model: 'EnhancedPayment',
    permission: 'VIEW_FINANCIAL'
  },

  // Payments
  {
    path: 'payments/create-order',
    methods: ['POST'],
    model: 'EnhancedPayment',
    permission: 'PROCESS_PAYMENT'
  },
  {
    path: 'payments/verify',
    methods: ['POST'],
    model: 'EnhancedPayment',
    permission: 'PROCESS_PAYMENT'
  },
  {
    path: 'payments/refund',
    methods: ['POST'],
    model: 'Refund',
    permission: 'ISSUE_REFUND'
  },

  // Reports
  {
    path: 'reports/daily',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },
  {
    path: 'reports/revenue',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },
  {
    path: 'reports/occupancy',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },
  {
    path: 'reports/forecast',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },
  {
    path: 'reports/demographics',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },
  {
    path: 'reports/patterns',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },
  {
    path: 'reports/list',
    methods: ['GET'],
    model: 'GeneratedReport',
    permission: 'VIEW_REPORTS'
  },

  // OTA
  {
    path: 'ota/channels',
    methods: ['GET'],
    model: 'OTAChannelConfig',
    permission: 'VIEW_SETTINGS'
  },
  {
    path: 'ota/channels/[id]',
    methods: ['GET'],
    model: 'OTAChannelConfig',
    permission: 'VIEW_SETTINGS'
  },
  {
    path: 'ota/sync-inventory',
    methods: ['POST'],
    model: 'OTAPropertyConfig',
    permission: 'EDIT_PROPERTY_SETTINGS'
  },
  {
    path: 'ota/sync-logs/[id]',
    methods: ['GET'],
    model: 'OTAPropertyConfig',
    permission: 'VIEW_SETTINGS'
  },
  {
    path: 'ota/test-connection',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'EDIT_PROPERTY_SETTINGS'
  },
  {
    path: 'ota-config/[id]',
    methods: ['GET'],
    model: 'OTAPropertyConfig',
    permission: 'VIEW_SETTINGS'
  },
  {
    path: 'ota-core/sync',
    methods: ['POST'],
    model: 'OTAPropertyConfig',
    permission: 'EDIT_PROPERTY_SETTINGS'
  },
  {
    path: 'ota-management',
    methods: ['GET'],
    model: 'OTAPropertyConfig',
    permission: 'VIEW_SETTINGS'
  },

  // Channels
  {
    path: 'channels/agoda',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },
  {
    path: 'channels/booking-com',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },
  {
    path: 'channels/expedia',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },
  {
    path: 'channels/sync',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },

  // Feedback
  {
    path: 'feedback',
    methods: ['GET'],
    model: 'EventFeedback',
    permission: 'VIEW_DASHBOARD'
  },
  {
    path: 'feedback/submit',
    methods: ['POST'],
    model: 'EventFeedback',
    permission: 'VIEW_DASHBOARD'
  },
  {
    path: 'feedback/request',
    methods: ['POST'],
    model: 'EventFeedback',
    permission: 'VIEW_DASHBOARD'
  },
  {
    path: 'feedback/analytics',
    methods: ['GET'],
    model: 'EventFeedback',
    permission: 'VIEW_ANALYTICS'
  },

  // Communications
  {
    path: 'communications/email',
    methods: ['POST'],
    model: 'GuestMessage',
    permission: 'VIEW_DASHBOARD'
  },

  // Front Desk
  {
    path: 'front-desk/dashboard',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_DASHBOARD'
  },
  {
    path: 'front-desk/handover',
    methods: ['GET'],
    model: 'Task',
    permission: 'VIEW_DASHBOARD'
  },

  // Services
  {
    path: 'services/categories',
    methods: ['GET'],
    model: 'EventService',
    permission: 'VIEW_DASHBOARD'
  },
  {
    path: 'services/requests',
    methods: ['GET', 'POST'],
    model: 'EventService',
    permission: 'VIEW_DASHBOARD'
  },
  {
    path: 'services/feedback',
    methods: ['POST'],
    model: 'EventFeedback',
    permission: 'VIEW_DASHBOARD'
  },

  // Tasks
  {
    path: 'tasks/pending',
    methods: ['GET'],
    model: 'Task',
    permission: 'VIEW_DASHBOARD'
  },

  // Integrations
  {
    path: 'integrations/connect',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },

  // Connectors
  {
    path: 'connectors/channel-manager',
    methods: ['POST'],
    model: 'OTAChannelConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },
  {
    path: 'connectors/pms',
    methods: ['POST'],
    model: 'OTAPropertyConfig',
    permission: 'MANAGE_INTEGRATIONS'
  },

  // Loyalty (if needed)
  {
    path: 'loyalty/analytics',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_ANALYTICS'
  },
  {
    path: 'loyalty/booking',
    methods: ['POST'],
    model: 'EnhancedBooking',
    permission: 'CREATE_BOOKING'
  },
  {
    path: 'loyalty/members',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_GUESTS'
  },
  {
    path: 'loyalty/rewards',
    methods: ['GET'],
    model: 'EnhancedBooking',
    permission: 'VIEW_DASHBOARD'
  },

  // Properties
  {
    path: 'properties',
    methods: ['GET'],
    model: 'PropertyLogin',
    permission: 'VIEW_SETTINGS'
  }
];

// Generate API route files
function generateApiRoutes() {
  const baseDir = path.join(__dirname, '..', 'src', 'app', 'api');
  let generated = 0;
  let skipped = 0;

  apiRoutes.forEach(route => {
    const routePath = path.join(baseDir, route.path);
    const routeFile = path.join(routePath, 'route.ts');

    // Create directory if it doesn't exist
    if (!fs.existsSync(routePath)) {
      fs.mkdirSync(routePath, { recursive: true });
    }

    // Skip if file already exists
    if (fs.existsSync(routeFile)) {
      console.log(`⏭️  Skipping ${route.path} (already exists)`);
      skipped++;
      return;
    }

    // Generate content
    let content = getTemplate(`/api/${route.path}`, route.model, route.permission);

    // Add POST method if specified
    if (route.methods.includes('POST')) {
      content += postTemplate(`/api/${route.path}`, route.model, route.permission.replace('VIEW', 'CREATE'));
    }

    // Write file
    fs.writeFileSync(routeFile, content);
    console.log(`✅ Generated ${route.path}`);
    generated++;
  });

  console.log(`\n📊 Summary:`);
  console.log(`✅ Generated: ${generated} files`);
  console.log(`⏭️  Skipped: ${skipped} files`);
  console.log(`📁 Total: ${generated + skipped} API routes`);
}

// Run generator
console.log('🚀 Starting API route generation...\n');
generateApiRoutes();
console.log('\n✨ Done!');
