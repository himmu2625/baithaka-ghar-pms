import { NextRequest, NextResponse } from 'next/server';
import { refreshAccessToken, verifyRefreshToken } from '@/lib/auth/jwt';

/**
 * POST /api/auth/refresh
 * Refresh access token using refresh token
 */
export async function POST(request: NextRequest) {
  try {
    // Get refresh token from cookie or request body
    let refreshToken = request.cookies.get('pms_refresh_token')?.value;

    // If not in cookie, check request body
    if (!refreshToken) {
      const body = await request.json();
      refreshToken = body.refreshToken;
    }

    if (!refreshToken) {
      return NextResponse.json(
        {
          success: false,
          error: 'No refresh token provided',
          message: 'Refresh token is required'
        },
        { status: 401 }
      );
    }

    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid refresh token',
          message: 'Refresh token is invalid or expired. Please login again.'
        },
        { status: 401 }
      );
    }

    // Generate new access token
    const newAccessToken = refreshAccessToken(refreshToken);

    if (!newAccessToken) {
      return NextResponse.json(
        {
          success: false,
          error: 'Token refresh failed',
          message: 'Failed to generate new access token'
        },
        { status: 500 }
      );
    }

    // Create response with new access token
    const response = NextResponse.json(
      {
        success: true,
        message: 'Token refreshed successfully',
        data: {
          accessToken: newAccessToken,
          user: {
            userId: payload.userId,
            propertyId: payload.propertyId,
            username: payload.username,
            role: payload.role,
          }
        }
      },
      { status: 200 }
    );

    // Update access token cookie
    response.cookies.set('pms_access_token', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 15 * 60, // 15 minutes
    });

    return response;
  } catch (error) {
    console.error('Token refresh error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'An error occurred during token refresh'
      },
      { status: 500 }
    );
  }
}
