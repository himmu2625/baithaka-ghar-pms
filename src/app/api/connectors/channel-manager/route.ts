import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { OTAChannelConfig } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

/**
 * GET /api/connectors/channel-manager
 * Get channel-manager data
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

    if (!hasPermission(userRole, Permission.MANAGE_INTEGRATIONS)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    await connectMongoose();

    const data = await OTAChannelConfig.find({ propertyId }).lean();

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

/**
 * POST /api/connectors/channel-manager
 * Create new channel-manager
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

    if (!hasPermission(userRole, Permission.MANAGE_INTEGRATIONS)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const body = await request.json();

    await connectMongoose();

    const item = new OTAChannelConfig({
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
