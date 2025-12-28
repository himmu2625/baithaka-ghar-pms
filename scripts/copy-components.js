/**
 * Component Migration Script
 * Copies components from main website to PMS project
 *
 * Usage: node scripts/copy-components.js
 */

const fs = require('fs');
const path = require('path');

const sourceBase = 'c:\\Users\\Lenovo\\Desktop\\Baithaka GHAR website\\my-app\\components';
const targetBase = 'c:\\Users\\Lenovo\\Desktop\\baithaka-ghar-pms\\src\\components';

// Essential UI components to copy
const uiComponents = [
  'button.tsx',
  'card.tsx',
  'input.tsx',
  'label.tsx',
  'select.tsx',
  'table.tsx',
  'dialog.tsx',
  'dropdown-menu.tsx',
  'form.tsx',
  'toast.tsx',
  'toaster.tsx',
  'badge.tsx',
  'alert.tsx',
  'avatar.tsx',
  'checkbox.tsx',
  'radio-group.tsx',
  'switch.tsx',
  'tabs.tsx',
  'calendar.tsx',
  'popover.tsx',
  'tooltip.tsx',
  'separator.tsx',
  'skeleton.tsx',
  'progress.tsx',
  'scroll-area.tsx',
  'sheet.tsx',
  'command.tsx',
  'context-menu.tsx',
  'menubar.tsx',
  'navigation-menu.tsx',
  'pagination.tsx',
  'accordion.tsx',
  'alert-dialog.tsx',
  'aspect-ratio.tsx',
  'back-button.tsx',
  'booking-management.tsx',
  'advanced-search.tsx',
  'analytics-card.tsx',
  'animated-counter.tsx',
  'collapsible.tsx',
  'combobox.tsx',
  'data-table.tsx',
  'date-picker.tsx',
  'file-upload.tsx',
  'hover-card.tsx',
  'loading-spinner.tsx',
  'modal.tsx',
  'slider.tsx',
  'sonner.tsx',
  'textarea.tsx',
  'toggle.tsx',
  'toggle-group.tsx'
];

// Accessibility components
const accessibilityComponents = [
  'AccessibleButton.tsx',
  'AccessibleForm.tsx',
  'AccessibleLoading.tsx',
  'AccessibleModal.tsx',
  'AccessibleNavigation.tsx',
  'AccessibleNotifications.tsx'
];

// PMS-specific component directories to copy
const pmsComponentDirs = [
  'os/auth',
  'os/dashboard',
  'os/bookings',
  'os/common',
  'os/common-ui',
  'os/analytics',
  'os/accessibility'
];

/**
 * Copy a single file
 */
function copyFile(source, target) {
  try {
    // Create target directory if it doesn't exist
    const targetDir = path.dirname(target);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Copy file
    fs.copyFileSync(source, target);
    return true;
  } catch (error) {
    console.error(`Error copying ${source}:`, error.message);
    return false;
  }
}

/**
 * Copy directory recursively
 */
function copyDirectory(source, target) {
  try {
    // Create target directory
    if (!fs.existsSync(target)) {
      fs.mkdirSync(target, { recursive: true });
    }

    // Read source directory
    const files = fs.readdirSync(source);
    let copiedCount = 0;

    files.forEach(file => {
      const sourcePath = path.join(source, file);
      const targetPath = path.join(target, file);

      if (fs.statSync(sourcePath).isDirectory()) {
        // Recursively copy subdirectories
        copiedCount += copyDirectory(sourcePath, targetPath);
      } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        // Copy TypeScript/React files
        if (copyFile(sourcePath, targetPath)) {
          copiedCount++;
        }
      }
    });

    return copiedCount;
  } catch (error) {
    console.error(`Error copying directory ${source}:`, error.message);
    return 0;
  }
}

console.log('🚀 Starting component migration...\n');

let totalCopied = 0;

// Copy UI components
console.log('📦 Copying UI base components...');
const uiSourceDir = path.join(sourceBase, 'ui');
const uiTargetDir = path.join(targetBase, 'ui');

let uiCopied = 0;
uiComponents.concat(accessibilityComponents).forEach(component => {
  const source = path.join(uiSourceDir, component);
  const target = path.join(uiTargetDir, component);

  if (fs.existsSync(source)) {
    if (copyFile(source, target)) {
      uiCopied++;
    }
  }
});

console.log(`✅ Copied ${uiCopied} UI components\n`);
totalCopied += uiCopied;

// Copy PMS-specific components
console.log('📦 Copying PMS-specific components...');
let pmsCopied = 0;

pmsComponentDirs.forEach(dir => {
  const source = path.join(sourceBase, dir);
  const target = path.join(targetBase, dir.replace('os/', ''));

  if (fs.existsSync(source)) {
    const count = copyDirectory(source, target);
    pmsCopied += count;
    console.log(`✅ Copied ${count} files from ${dir}`);
  } else {
    console.log(`⏭️  Skipped ${dir} (not found)`);
  }
});

console.log(`\n✅ Total PMS components copied: ${pmsCopied}\n`);
totalCopied += pmsCopied;

// Summary
console.log('📊 Summary:');
console.log(`✅ UI Components: ${uiCopied}`);
console.log(`✅ PMS Components: ${pmsCopied}`);
console.log(`📁 Total Files: ${totalCopied}`);
console.log('\n✨ Component migration complete!');
