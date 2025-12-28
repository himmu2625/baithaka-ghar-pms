import { NextRequest, NextResponse } from 'next/server';
import { verifyAccessToken } from '@/lib/auth/jwt';

/**
 * GET /api/auth/verify
 * Verify if the current access token is valid
 */
export async function GET(request: NextRequest) {
  try {
    // Get token from cookie or Authorization header
    const token = request.cookies.get('pms_access_token')?.value ||
                  request.headers.get('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: 'No token provided',
          message: 'Authentication token is missing'
        },
        { status: 401 }
      );
    }

    // Verify token
    const payload = verifyAccessToken(token);

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: 'Invalid token',
          message: 'Authentication token is invalid or expired'
        },
        { status: 401 }
      );
    }

    // Token is valid
    return NextResponse.json(
      {
        success: true,
        valid: true,
        message: 'Token is valid',
        data: {
          userId: payload.userId,
          propertyId: payload.propertyId,
          username: payload.username,
          role: payload.role,
          expiresAt: payload.exp ? new Date(payload.exp * 1000).toISOString() : undefined,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Token verification error:', error);
    return NextResponse.json(
      {
        success: false,
        valid: false,
        error: 'Internal server error',
        message: 'An error occurred during token verification'
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/auth/verify
 * Verify a specific token provided in request body
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: 'No token provided',
          message: 'Token is required in request body'
        },
        { status: 400 }
      );
    }

    // Verify token
    const payload = verifyAccessToken(token);

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: 'Invalid token',
          message: 'Token is invalid or expired'
        },
        { status: 401 }
      );
    }

    // Token is valid
    return NextResponse.json(
      {
        success: true,
        valid: true,
        message: 'Token is valid',
        data: {
          userId: payload.userId,
          propertyId: payload.propertyId,
          username: payload.username,
          role: payload.role,
          expiresAt: payload.exp ? new Date(payload.exp * 1000).toISOString() : undefined,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Token verification error:', error);
    return NextResponse.json(
      {
        success: false,
        valid: false,
        error: 'Internal server error',
        message: 'An error occurred during token verification'
      },
      { status: 500 }
    );
  }
}
