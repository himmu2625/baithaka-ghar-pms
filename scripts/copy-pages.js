const fs = require('fs');
const path = require('path');

// Source and destination paths
const SOURCE_BASE = 'c:\\Users\\Lenovo\\Desktop\\Baithaka GHAR website\\my-app\\app\\os';
const DEST_BASE = 'c:\\Users\\Lenovo\\Desktop\\baithaka-ghar-pms\\src\\app';

// Pages to copy organized by category
const pages = {
  // Authentication
  auth: [
    'login/page.tsx'
  ],

  // Dashboard
  dashboard: [
    'dashboard/page.tsx',
    'dashboard/[id]/page.tsx'
  ],

  // Properties
  properties: [
    'properties/page.tsx',
    'properties/[id]/page.tsx',
    'properties/[id]/rooms/page.tsx',
    'properties/[id]/settings/page.tsx',
    'properties/[id]/room-types/page.tsx'
  ],

  // Bookings
  bookings: [
    'bookings/[propertyId]/page.tsx'
  ],

  // Inventory Management (Room Inventory)
  inventory: [
    'inventory/page.tsx',
    'inventory/dashboard/[propertyId]/page.tsx',
    'inventory/rooms/page.tsx',
    'inventory/rooms/[propertyId]/page.tsx',
    'inventory/room-types/page.tsx',
    'inventory/room-types/[propertyId]/page.tsx',
    'inventory/amenities/page.tsx',
    'inventory/amenities/[propertyId]/page.tsx',
    'inventory/facilities/page.tsx',
    'inventory/facilities/[propertyId]/page.tsx',
    'inventory/housekeeping/page.tsx',
    'inventory/housekeeping/[propertyId]/page.tsx',
    'inventory/rates/page.tsx',
    'inventory/rates/[propertyId]/page.tsx',
    'inventory/analytics/page.tsx'
  ],

  // Staff & Guests
  staff: [
    'staff/[id]/page.tsx'
  ],
  guests: [
    'guests/[id]/page.tsx'
  ],

  // Tasks & Maintenance
  tasks: [
    'tasks/[propertyId]/page.tsx'
  ],
  maintenance: [
    'maintenance/[id]/page.tsx'
  ],

  // Financial
  financial: [
    'financial/[id]/page.tsx',
    'financial/payments/page.tsx'
  ],

  // Analytics & Reports
  analytics: [
    'analytics/[id]/page.tsx'
  ],
  reports: [
    'reports/daily/page.tsx'
  ],

  // Settings & OTA
  settings: [
    'settings/[id]/page.tsx'
  ],
  'ota-config': [
    'ota-config/[id]/page.tsx'
  ],

  // F&B Module
  'fb': [
    'fb/dashboard/[propertyId]/page.tsx',
    'fb/orders/[propertyId]/page.tsx',
    'fb/menu/[propertyId]/page.tsx',
    'fb/kitchen/[propertyId]/page.tsx',
    'fb/pos/[propertyId]/page.tsx',
    'fb/inventory/[propertyId]/page.tsx',
    'fb/tables/[propertyId]/page.tsx',
    'fb/reservations/[propertyId]/page.tsx',
    'fb/reports/[propertyId]/page.tsx'
  ],

  // Events Module
  'events': [
    'events/dashboard/[propertyId]/page.tsx',
    'events/bookings/[propertyId]/page.tsx',
    'events/bookings/[propertyId]/new/page.tsx',
    'events/venues/[propertyId]/page.tsx',
    'events/packages/[propertyId]/page.tsx',
    'events/calendar/[propertyId]/page.tsx',
    'events/services/[propertyId]/page.tsx',
    'events/staff/[propertyId]/page.tsx',
    'events/billing/[propertyId]/page.tsx'
  ],

  // Debug & Demo pages (optional)
  debug: [
    'debug/page.tsx'
  ],
  'accessibility-demo': [
    'accessibility-demo/page.tsx'
  ],
  'theme-demo': [
    'theme-demo/page.tsx'
  ]
};

/**
 * Ensure directory exists
 */
function ensureDirectoryExists(filePath) {
  const dirname = path.dirname(filePath);
  if (!fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
}

/**
 * Copy a single file
 */
function copyFile(sourcePath, destPath) {
  try {
    ensureDirectoryExists(destPath);
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✅ Copied: ${path.basename(destPath)}`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to copy ${sourcePath}:`, error.message);
    return false;
  }
}

/**
 * Main migration function
 */
function migratePages() {
  console.log('🚀 Starting Pages Migration...\n');

  let totalCopied = 0;
  let totalFailed = 0;

  // Process each category
  Object.entries(pages).forEach(([category, pageList]) => {
    console.log(`\n📁 Category: ${category}`);

    pageList.forEach(pagePath => {
      const sourcePath = path.join(SOURCE_BASE, pagePath);
      const destPath = path.join(DEST_BASE, pagePath);

      if (copyFile(sourcePath, destPath)) {
        totalCopied++;
      } else {
        totalFailed++;
      }
    });
  });

  console.log('\n' + '='.repeat(50));
  console.log(`✅ Successfully copied: ${totalCopied} pages`);
  if (totalFailed > 0) {
    console.log(`❌ Failed to copy: ${totalFailed} pages`);
  }
  console.log('='.repeat(50));
}

// Run migration
migratePages();
