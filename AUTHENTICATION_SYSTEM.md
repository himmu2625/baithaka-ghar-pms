# Authentication System Documentation

## Overview

The Baithaka Ghar PMS authentication system is a custom JWT-based authentication solution designed specifically for property management staff access. It provides secure, role-based access control with automatic token refresh and comprehensive security features.

## Architecture

### Technology Stack
- **JWT (JSON Web Tokens)** - Token-based authentication
- **bcrypt** - Password hashing (12 salt rounds)
- **HTTP-only cookies** - Secure token storage
- **Next.js Middleware** - Route protection
- **MongoDB/Mongoose** - User data storage

### Token Strategy
- **Access Token**: 15 minutes expiry, stored in HTTP-only cookie
- **Refresh Token**: 7 days expiry (30 days with "Remember Me")
- **Automatic Refresh**: Client automatically refreshes tokens every 14 minutes

## File Structure

```
src/
├── lib/
│   └── auth/
│       ├── jwt.ts              # JWT token generation and verification
│       ├── password.ts         # Password hashing and validation
│       └── rbac.ts             # Role-Based Access Control
├── middleware.ts               # Route protection middleware
├── app/
│   └── api/
│       └── auth/
│           ├── login/route.ts      # Login endpoint
│           ├── logout/route.ts     # Logout endpoint
│           ├── verify/route.ts     # Token verification
│           ├── refresh/route.ts    # Token refresh
│           └── me/route.ts         # Current user info
├── contexts/
│   └── AuthContext.tsx         # Client-side auth context
└── hooks/
    └── useAuth.ts              # Auth hook for components
```

## Core Components

### 1. JWT Utilities (`src/lib/auth/jwt.ts`)

#### Token Generation
```typescript
generateAccessToken(payload: JWTPayload): string
generateRefreshToken(payload: JWTPayload): string
generateTokenPair(payload: JWTPayload): { accessToken, refreshToken }
```

#### Token Verification
```typescript
verifyAccessToken(token: string): JWTPayload | null
verifyRefreshToken(token: string): JWTPayload | null
```

#### Token Management
```typescript
refreshAccessToken(refreshToken: string): string | null
isTokenExpired(token: string): boolean
getTokenExpiryTime(token: string): Date | null
decodeToken(token: string): JWTPayload | null
```

**Environment Variables Required:**
```env
JWT_SECRET=your-secret-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars
```

### 2. Password Utilities (`src/lib/auth/password.ts`)

#### Hashing & Verification
```typescript
hashPassword(password: string): Promise<string>
verifyPassword(password: string, hash: string): Promise<boolean>
```

#### Validation
```typescript
validatePassword(password: string): { isValid: boolean, errors: string[] }
checkPasswordStrength(password: string): { isStrong: boolean, score: number, feedback: string[] }
generateRandomPassword(length?: number): string
```

**Password Requirements:**
- Minimum 8 characters
- At least one lowercase letter
- At least one uppercase letter
- At least one number
- Special characters recommended

### 3. RBAC System (`src/lib/auth/rbac.ts`)

#### Roles
```typescript
enum Role {
  ADMIN = 'admin',           // Full system access
  MANAGER = 'manager',       // Most features except critical settings
  FRONT_DESK = 'front_desk', // Bookings, check-in/out, guests
  HOUSEKEEPING = 'housekeeping', // Room status, cleaning tasks
  KITCHEN = 'kitchen',       // F&B orders, inventory
  EVENTS = 'events',         // Event bookings, management
  STAFF = 'staff'           // Limited read access
}
```

#### Permissions (50+ defined)
- Dashboard: `VIEW_DASHBOARD`
- Bookings: `VIEW_BOOKINGS`, `CREATE_BOOKING`, `EDIT_BOOKING`, `DELETE_BOOKING`, `CANCEL_BOOKING`
- Rooms: `VIEW_ROOMS`, `EDIT_ROOM_STATUS`, `MANAGE_ROOM_INVENTORY`
- Guests: `VIEW_GUESTS`, `EDIT_GUEST`, `VIEW_GUEST_HISTORY`
- Staff: `VIEW_STAFF`, `CREATE_STAFF`, `EDIT_STAFF`, `DELETE_STAFF`, `VIEW_ATTENDANCE`
- Financial: `VIEW_FINANCIAL`, `PROCESS_PAYMENT`, `ISSUE_REFUND`, `VIEW_REPORTS`
- F&B: `VIEW_FB_ORDERS`, `CREATE_FB_ORDER`, `VIEW_FB_INVENTORY`, `MANAGE_MENU`
- Events: `VIEW_EVENTS`, `CREATE_EVENT`, `MANAGE_EVENT_VENUE`
- Settings: `VIEW_SETTINGS`, `EDIT_PROPERTY_SETTINGS`, `MANAGE_INTEGRATIONS`

#### Permission Checking
```typescript
hasPermission(role: Role, permission: Permission): boolean
hasAnyPermission(role: Role, permissions: Permission[]): boolean
hasAllPermissions(role: Role, permissions: Permission[]): boolean
canAccessResource(role: Role, resourceType: string, action: string): boolean
```

### 4. Middleware (`src/middleware.ts`)

Protects all routes except:
- `/login`
- `/api/auth/login`
- `/api/auth/verify`
- Static files (`/_next`, `/static`, images)

**Features:**
- Extracts token from cookie or Authorization header
- Verifies token validity
- Attaches user info to request headers:
  - `x-user-id`
  - `x-property-id`
  - `x-user-role`
  - `x-username`
- Returns 401 for API routes, redirects to login for pages
- Handles expired tokens with `?reason=session_expired` redirect

## API Endpoints

### POST `/api/auth/login`

Authenticate user and receive tokens.

**Request:**
```json
{
  "username": "property_admin",
  "password": "SecurePass123!",
  "rememberMe": false
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "propertyId": "507f1f77bcf86cd799439012",
      "username": "property_admin",
      "lastLogin": "2025-01-15T10:30:00Z"
    },
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

**Error Responses:**
- `400` - Missing credentials
- `401` - Invalid credentials (includes `attemptsRemaining`)
- `403` - Account inactive
- `423` - Account locked (after 5 failed attempts, 30 min lockout)

**Security Features:**
- Tracks failed login attempts
- Locks account after 5 failures for 30 minutes
- Records login history with IP and user agent
- Returns tokens in both response body and HTTP-only cookies

### POST `/api/auth/logout`

Logout user by clearing tokens.

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### GET `/api/auth/verify`

Verify if current token is valid.

**Response:**
```json
{
  "success": true,
  "valid": true,
  "message": "Token is valid",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "propertyId": "507f1f77bcf86cd799439012",
    "username": "property_admin",
    "role": "admin",
    "expiresAt": "2025-01-15T10:45:00Z"
  }
}
```

### POST `/api/auth/verify`

Verify a specific token provided in request body.

**Request:**
```json
{
  "token": "eyJhbGc..."
}
```

### POST `/api/auth/refresh`

Refresh access token using refresh token.

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGc...",
    "user": {
      "userId": "507f1f77bcf86cd799439011",
      "propertyId": "507f1f77bcf86cd799439012",
      "username": "property_admin",
      "role": "admin"
    }
  }
}
```

### GET `/api/auth/me`

Get current authenticated user information.

**Response:**
```json
{
  "success": true,
  "message": "User information retrieved successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "property_admin",
      "propertyId": {...},
      "isActive": true,
      "lastLogin": "2025-01-15T10:30:00Z",
      "lastLoginIp": "192.168.1.1",
      "createdAt": "2025-01-01T00:00:00Z"
    },
    "role": "admin"
  }
}
```

### PATCH `/api/auth/me`

Update current user information (limited fields).

**Request:**
```json
{
  "lastLoginIp": "192.168.1.1",
  "lastLoginUserAgent": "Mozilla/5.0..."
}
```

## Client-Side Usage

### 1. Setup AuthProvider

Wrap your app with `AuthProvider` in the root layout:

```tsx
// app/layout.tsx
import { AuthProvider } from '@/contexts/AuthContext';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

### 2. Use Authentication Hook

```tsx
'use client';

import { useAuth } from '@/hooks/useAuth';

function DashboardPage() {
  const { user, isAuthenticated, isLoading, login, logout, error } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.username}!</h1>
      <p>Property ID: {user?.propertyId}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 3. Login Form Example

```tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

function LoginForm() {
  const { login, error, isLoading, clearError } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    const success = await login(username, password, rememberMe);

    if (success) {
      // Login successful, will redirect to dashboard
      console.log('Login successful');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <label>
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
        />
        Remember Me
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### 4. Protected Route Component

```tsx
'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
```

### 5. Using Permissions

```tsx
import { useAuth } from '@/hooks/useAuth';
import { hasPermission, Role, Permission } from '@/lib/auth/rbac';

function BookingActions() {
  const { user } = useAuth();

  const canCreateBooking = hasPermission(
    user?.role as Role,
    Permission.CREATE_BOOKING
  );

  const canDeleteBooking = hasPermission(
    user?.role as Role,
    Permission.DELETE_BOOKING
  );

  return (
    <div>
      {canCreateBooking && (
        <button>Create Booking</button>
      )}
      {canDeleteBooking && (
        <button>Delete Booking</button>
      )}
    </div>
  );
}
```

## Security Features

### 1. Token Security
- ✅ HTTP-only cookies (prevents XSS attacks)
- ✅ Secure flag in production (HTTPS only)
- ✅ SameSite=strict (prevents CSRF attacks)
- ✅ Short-lived access tokens (15 minutes)
- ✅ Automatic token rotation

### 2. Password Security
- ✅ bcrypt hashing with 12 salt rounds
- ✅ Password strength validation
- ✅ Common pattern detection
- ✅ Never store plain-text passwords

### 3. Account Security
- ✅ Failed login attempt tracking
- ✅ Automatic account locking (5 attempts = 30 min lockout)
- ✅ Login history with IP and user agent
- ✅ Account deactivation support

### 4. Session Security
- ✅ Token expiration enforcement
- ✅ Automatic token refresh
- ✅ Session timeout on inactivity
- ✅ Explicit logout clears all tokens

## Database Models

### PropertyLogin Model

```typescript
interface IPropertyLogin {
  propertyId: ObjectId;
  username: string;
  passwordHash: string;
  isActive: boolean;
  lastLogin?: Date;

  // Security
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  failedLoginAttempts: number;
  accountLocked: boolean;
  lockedUntil?: Date;
  lastLoginIp?: string;
  lastLoginUserAgent?: string;

  // History
  loginHistory: Array<{
    timestamp: Date;
    ipAddress: string;
    userAgent: string;
    success: boolean;
    failureReason?: string;
  }>;
}
```

**Methods:**
- `comparePassword(password: string): Promise<boolean>`
- `isAccountLocked(): boolean`
- `addLoginAttempt(success: boolean, ipAddress: string, userAgent: string): void`

**Static Methods:**
- `findByPropertyId(propertyId: string)`
- `findByUsername(username: string)`
- `findActiveLogins()`

## Environment Setup

Create `.env.local` file:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pms-db

# JWT Secrets (must be at least 32 characters)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-characters-long

# Environment
NODE_ENV=development
```

## Testing Checklist

### Manual Testing

1. **Login Flow**
   - [ ] Login with valid credentials
   - [ ] Login with invalid username
   - [ ] Login with invalid password
   - [ ] Login with locked account
   - [ ] Login with inactive account
   - [ ] Test "Remember Me" functionality

2. **Token Management**
   - [ ] Access protected route with valid token
   - [ ] Access protected route with expired token
   - [ ] Access protected route without token
   - [ ] Token refresh before expiry
   - [ ] Token refresh with invalid refresh token

3. **Logout Flow**
   - [ ] Logout clears cookies
   - [ ] Cannot access protected routes after logout
   - [ ] Redirects to login page

4. **Security**
   - [ ] Account locks after 5 failed attempts
   - [ ] Locked account unlocks after 30 minutes
   - [ ] Password validation works
   - [ ] Tokens are HTTP-only
   - [ ] Middleware protects routes

### Automated Testing (TODO)

Create tests for:
- JWT utilities
- Password utilities
- RBAC permission checking
- API endpoints
- Middleware behavior

## Troubleshooting

### Issue: "JWT secret not configured"
**Solution:** Set `JWT_SECRET` and `JWT_REFRESH_SECRET` in `.env.local`

### Issue: "Cannot read properties of undefined (user)"
**Solution:** Wrap component tree with `<AuthProvider>`

### Issue: Tokens not being set
**Solution:** Check browser cookie settings, ensure HTTPS in production

### Issue: Middleware not protecting routes
**Solution:** Check middleware config matcher in `src/middleware.ts`

### Issue: Account locked after testing
**Solution:** Reset `failedLoginAttempts` and `accountLocked` in database, or wait 30 minutes

## Next Steps

Phase 3 (Authentication System) is now **COMPLETE**. The next phase is:

**Phase 4: API Routes Migration**
- Migrate 80+ API endpoints from main website
- Categories: Dashboard, Bookings, Rooms, Guests, Staff, Financial, Housekeeping, Maintenance, F&B, Events
- Integrate with authentication middleware
- Add permission checks using RBAC

## Summary

The authentication system provides:
- ✅ Secure JWT-based authentication
- ✅ Role-based access control (7 roles, 50+ permissions)
- ✅ Automatic token refresh
- ✅ Account security features
- ✅ Comprehensive client-side hooks
- ✅ Full TypeScript support
- ✅ Production-ready security measures

Total files created in Phase 3: **12 files**
- 3 auth utility files
- 1 middleware file
- 5 API route files
- 1 context file
- 1 hook file
- 1 documentation file
