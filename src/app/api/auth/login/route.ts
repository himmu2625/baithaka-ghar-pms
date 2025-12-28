import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { PropertyLogin } from '@/models';
import { verifyPassword } from '@/lib/auth/password';
import { generateTokenPair } from '@/lib/auth/jwt';

/**
 * POST /api/auth/login
 * Authenticate property login credentials and return JWT tokens
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    const { username, password, rememberMe = false } = body;

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing credentials',
          message: 'Username and password are required'
        },
        { status: 400 }
      );
    }

    // Get client IP and user agent for security logging
    const ipAddress = request.headers.get('x-forwarded-for') ||
                      request.headers.get('x-real-ip') ||
                      'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // Connect to database
    await connectMongoose();

    // Find property login by username
    const propertyLogin = await PropertyLogin.findByUsername(username);

    if (!propertyLogin) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid credentials',
          message: 'Invalid username or password'
        },
        { status: 401 }
      );
    }

    // Check if account is locked
    if (propertyLogin.isAccountLocked()) {
      return NextResponse.json(
        {
          success: false,
          error: 'Account locked',
          message: 'Account is temporarily locked due to multiple failed login attempts. Please try again later.'
        },
        { status: 423 } // 423 Locked
      );
    }

    // Check if account is active
    if (!propertyLogin.isActive) {
      return NextResponse.json(
        {
          success: false,
          error: 'Account inactive',
          message: 'This account has been deactivated. Please contact support.'
        },
        { status: 403 }
      );
    }

    // Verify password
    const isPasswordValid = await propertyLogin.comparePassword(password);

    if (!isPasswordValid) {
      // Record failed login attempt
      propertyLogin.addLoginAttempt(false, ipAddress, userAgent);
      await propertyLogin.save();

      return NextResponse.json(
        {
          success: false,
          error: 'Invalid credentials',
          message: 'Invalid username or password',
          attemptsRemaining: propertyLogin.accountLocked ? 0 : Math.max(0, 5 - propertyLogin.failedLoginAttempts)
        },
        { status: 401 }
      );
    }

    // Password is valid - record successful login
    propertyLogin.addLoginAttempt(true, ipAddress, userAgent);
    await propertyLogin.save();

    // Generate JWT tokens
    const { accessToken, refreshToken } = generateTokenPair({
      userId: propertyLogin._id.toString(),
      propertyId: propertyLogin.propertyId.toString(),
      username: propertyLogin.username,
      role: 'admin', // Default role - can be extended with role system
    });

    // Create response with tokens
    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: propertyLogin._id.toString(),
            propertyId: propertyLogin.propertyId.toString(),
            username: propertyLogin.username,
            lastLogin: propertyLogin.lastLogin,
          },
          accessToken,
          refreshToken,
        },
      },
      { status: 200 }
    );

    // Set tokens in HTTP-only cookies for security
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
      path: '/',
    };

    // Access token expires in 15 minutes
    response.cookies.set('pms_access_token', accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60, // 15 minutes
    });

    // Refresh token expires in 7 days (or 30 days if "remember me")
    response.cookies.set('pms_refresh_token', refreshToken, {
      ...cookieOptions,
      maxAge: rememberMe ? 30 * 24 * 60 * 60 : 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'An error occurred during login. Please try again.'
      },
      { status: 500 }
    );
  }
}
