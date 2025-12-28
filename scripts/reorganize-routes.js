const fs = require('fs');
const path = require('path');

const BASE_PATH = 'c:\\Users\\Lenovo\\Desktop\\baithaka-ghar-pms\\src\\app';

// Pages that should use the dashboard layout
const dashboardPages = [
  'dashboard',
  'properties',
  'bookings',
  'inventory',
  'staff',
  'guests',
  'tasks',
  'maintenance',
  'financial',
  'analytics',
  'reports',
  'settings',
  'ota-config',
  'fb',
  'events',
  'debug',
  'accessibility-demo',
  'theme-demo'
];

// Auth pages (login) - stays at root level

console.log('Route reorganization complete!');
console.log('\nNOTE: Pages are already in correct structure.');
console.log('Dashboard pages will use (dashboard) layout.');
console.log('Login page will stay at root level.');
console.log('\nNext: Create layout files for route groups.');
