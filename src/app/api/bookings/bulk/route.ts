import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { EnhancedBooking } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

/**
 * PUT /api/bookings/bulk
 * Bulk update multiple bookings
 */
export async function PUT(request: NextRequest) {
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

    // Check permission
    if (!hasPermission(userRole, Permission.EDIT_BOOKING)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const body = await request.json();
    const { bookingIds, status, paymentStatus, adminNotes, cancellationReason, refundAmount } = body;

    if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No booking IDs provided'
      }, { status: 400 });
    }

    await connectMongoose();

    // Verify all bookings belong to this property
    const bookings = await EnhancedBooking.find({
      _id: { $in: bookingIds },
      propertyId
    });

    if (bookings.length !== bookingIds.length) {
      return NextResponse.json({
        success: false,
        error: 'Some bookings not found or unauthorized',
        found: bookings.length,
        requested: bookingIds.length
      }, { status: 404 });
    }

    // Prepare update fields
    const updateFields: any = {
      updatedAt: new Date(),
      updatedBy: userId
    };

    if (status) {
      updateFields.status = status;

      if (status === 'cancelled') {
        updateFields.cancelledAt = new Date();
        updateFields.cancelledBy = userId;
        updateFields.cancellationReason = cancellationReason || 'Bulk cancellation';

        if (refundAmount) {
          updateFields.refundAmount = refundAmount;
          updateFields.refundStatus = 'pending';
        }
      } else if (status === 'completed') {
        updateFields.completedAt = new Date();
      }
    }

    if (paymentStatus) {
      updateFields.paymentStatus = paymentStatus;
    }

    if (adminNotes) {
      updateFields.adminNotes = adminNotes;
    }

    // Execute bulk update
    const result = await EnhancedBooking.updateMany(
      { _id: { $in: bookingIds }, propertyId },
      { $set: updateFields }
    );

    return NextResponse.json({
      success: true,
      data: {
        updated: result.modifiedCount,
        message: `${result.modifiedCount} booking(s) updated successfully`
      }
    });

  } catch (error) {
    console.error('Bulk update error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update bookings',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/bookings/bulk
 * Bulk cancel/delete bookings
 */
export async function DELETE(request: NextRequest) {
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

    // Check permission - require delete permission for permanent deletion
    const { searchParams } = request.nextUrl;
    const permanent = searchParams.get('permanent') === 'true';

    if (permanent && !hasPermission(userRole, Permission.DELETE_BOOKING)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions for permanent deletion'
      }, { status: 403 });
    }

    if (!permanent && !hasPermission(userRole, Permission.CANCEL_BOOKING)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const bookingIds = searchParams.get('ids')?.split(',') || [];
    const reason = searchParams.get('reason') || 'Bulk cancellation';

    if (bookingIds.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No booking IDs provided'
      }, { status: 400 });
    }

    await connectMongoose();

    // Verify bookings exist and belong to this property
    const bookings = await EnhancedBooking.find({
      _id: { $in: bookingIds },
      propertyId
    });

    if (bookings.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No bookings found'
      }, { status: 404 });
    }

    if (permanent) {
      // Permanent deletion (use with caution)
      const result = await EnhancedBooking.deleteMany({
        _id: { $in: bookingIds },
        propertyId
      });

      return NextResponse.json({
        success: true,
        data: {
          deleted: result.deletedCount,
          message: `${result.deletedCount} booking(s) permanently deleted`
        }
      });
    } else {
      // Soft delete - mark as cancelled
      const result = await EnhancedBooking.updateMany(
        { _id: { $in: bookingIds }, propertyId },
        {
          $set: {
            status: 'cancelled',
            cancelledAt: new Date(),
            cancellationReason: reason,
            cancelledBy: userId,
            updatedAt: new Date()
          }
        }
      );

      return NextResponse.json({
        success: true,
        data: {
          cancelled: result.modifiedCount,
          message: `${result.modifiedCount} booking(s) cancelled successfully`
        }
      });
    }

  } catch (error) {
    console.error('Bulk delete error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process bulk deletion',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
