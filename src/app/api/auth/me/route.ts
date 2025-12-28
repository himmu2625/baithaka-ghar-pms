import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { PropertyLogin } from '@/models';
import mongoose from 'mongoose';

/**
 * GET /api/auth/me
 * Get current authenticated user information
 * Uses user info attached by middleware to request headers
 */
export async function GET(request: NextRequest) {
  try {
    // Get user info from headers (set by middleware)
    const userId = request.headers.get('x-user-id');
    const propertyId = request.headers.get('x-property-id');
    const username = request.headers.get('x-username');
    const role = request.headers.get('x-user-role');

    if (!userId || !propertyId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized',
          message: 'User information not found. Please login again.'
        },
        { status: 401 }
      );
    }

    // Connect to database
    await connectMongoose();

    // Fetch full user details from database
    const propertyLogin = await PropertyLogin.findById(userId)
      .select('-passwordHash -passwordResetToken') // Exclude sensitive fields
      .populate('propertyId', 'title address contactInfo') // Populate property details
      .lean();

    if (!propertyLogin) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found',
          message: 'User account not found'
        },
        { status: 404 }
      );
    }

    // Check if account is still active
    if (!propertyLogin.isActive) {
      return NextResponse.json(
        {
          success: false,
          error: 'Account inactive',
          message: 'This account has been deactivated'
        },
        { status: 403 }
      );
    }

    // Return user information
    return NextResponse.json(
      {
        success: true,
        message: 'User information retrieved successfully',
        data: {
          user: {
            id: propertyLogin._id.toString(),
            username: propertyLogin.username,
            propertyId: propertyLogin.propertyId,
            isActive: propertyLogin.isActive,
            lastLogin: propertyLogin.lastLogin,
            lastLoginIp: propertyLogin.lastLoginIp,
            createdAt: propertyLogin.createdAt,
          },
          // Add role from token (can be extended later)
          role: role || 'admin',
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get current user error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'An error occurred while retrieving user information'
      },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/auth/me
 * Update current user information (limited fields)
 */
export async function PATCH(request: NextRequest) {
  try {
    // Get user info from headers
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized',
          message: 'User information not found'
        },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { lastLoginIp, lastLoginUserAgent } = body;

    // Connect to database
    await connectMongoose();

    // Update allowed fields only
    const updateData: any = {};

    if (lastLoginIp) updateData.lastLoginIp = lastLoginIp;
    if (lastLoginUserAgent) updateData.lastLoginUserAgent = lastLoginUserAgent;

    // Update user
    const propertyLogin = await PropertyLogin.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-passwordHash -passwordResetToken');

    if (!propertyLogin) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found',
          message: 'User account not found'
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'User information updated successfully',
        data: {
          user: {
            id: propertyLogin._id.toString(),
            username: propertyLogin.username,
            propertyId: propertyLogin.propertyId.toString(),
            lastLogin: propertyLogin.lastLogin,
            lastLoginIp: propertyLogin.lastLoginIp,
          }
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update user error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'An error occurred while updating user information'
      },
      { status: 500 }
    );
  }
}
