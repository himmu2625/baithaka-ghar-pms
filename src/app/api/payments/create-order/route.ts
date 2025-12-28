import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { EnhancedPayment } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

/**
 * GET /api/payments/create-order
 * Get create-order data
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

    if (!hasPermission(userRole, Permission.PROCESS_PAYMENT)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    await connectMongoose();

    const data = await EnhancedPayment.find({ propertyId }).lean();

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
 * POST /api/payments/create-order
 * Create new create-order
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

    if (!hasPermission(userRole, Permission.PROCESS_PAYMENT)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const body = await request.json();

    await connectMongoose();

    const item = new EnhancedPayment({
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
