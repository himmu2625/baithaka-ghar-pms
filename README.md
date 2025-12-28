# Baithaka Ghar PMS (Property Management System)

A comprehensive, standalone Property Management System for hotel operations, separated from the main Baithaka Ghar booking website.

## Overview

This PMS system handles all aspects of hotel property management including:

- Dashboard & Analytics
- Room & Inventory Management
- Booking Management
- Financial Reports & Payments
- Guest Management
- Staff Management
- Food & Beverage Operations
- Events Management
- OTA Channel Integration
- Housekeeping & Maintenance
- Task Management

## Project Structure

```
baithaka-ghar-pms/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # React components
│   ├── lib/                 # Utility libraries
│   ├── hooks/               # Custom React hooks
│   ├── models/              # Database models
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Helper functions
├── public/                  # Static assets
└── ...config files
```

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB
- **Authentication**: Custom JWT-based auth
- **Payment Gateway**: Razorpay
- **Cloud Storage**: Cloudinary

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB database
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your environment variables in `.env.local`

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Migration Status

This project is currently being migrated from the main Baithaka Ghar website. See `MIGRATION.md` for detailed migration progress and documentation.

## System Architecture

### Separation from Main Website

This PMS is a standalone application, completely separate from:
- **Main Website** (Customer-facing booking platform)
- **Future OS** (Owner System for portfolio management)

### Authentication

- Independent authentication system
- Uses `PropertyLogin` model for staff access
- Role-based access control (RBAC)
- Property-specific user accounts

### Database

- Separate MongoDB database for PMS operations
- References shared collections (properties, bookings) from main database
- Maintains operational data independently

## Key Features

### 1. Dashboard
- Real-time occupancy metrics
- Revenue analytics
- Booking overview
- Quick action cards

### 2. Room Management
- Room inventory tracking
- Room type configuration
- Rate management
- Availability calendar

### 3. Booking Management
- Reservation handling
- Check-in/Check-out
- Booking modifications
- Guest communications

### 4. Financial Management
- Payment tracking
- Invoice generation
- Revenue reports
- Commission management

### 5. Food & Beverage Module
- Menu management
- Order processing
- Kitchen display system
- Table management
- POS system
- Inventory tracking

### 6. Events Management
- Event bookings
- Venue management
- Package configuration
- Contract generation
- Event billing

### 7. Staff Management
- Staff profiles
- Role assignments
- Attendance tracking
- Task distribution

### 8. OTA Integration
- Channel manager
- Inventory synchronization
- Rate updates
- Booking imports

## Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Linting

```bash
npm run lint
```

## Security

- JWT-based authentication
- Role-based access control
- API rate limiting
- Data encryption for sensitive information
- Secure session management

## Contributing

This is a proprietary project for Baithaka Ghar. Internal development only.

## License

PROPRIETARY - All rights reserved by Baithaka Ghar

## Support

For internal support, contact the development team.

---

**Version**: 1.0.0 (Migration Phase)
**Last Updated**: 2025-10-14
