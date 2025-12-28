import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { EnhancedBooking } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';
import { startOfDay, endOfDay } from 'date-fns';

/**
 * GET /api/bookings
 * Get all bookings for the property with filtering and pagination
 */
export async function GET(request: NextRequest) {
  try {
    // Get user info from middleware headers
    const propertyId = request.headers.get('x-property-id');
    const userRole = request.headers.get('x-user-role') as Role;

    if (!propertyId) {
      return NextResponse.json({
        success: false,
        error: 'Unauthorized'
      }, { status: 401 });
    }

    // Check permission
    if (!hasPermission(userRole, Permission.VIEW_BOOKINGS)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    // Query parameters
    const { searchParams } = request.nextUrl;
    const status = searchParams.get('status');
    const paymentStatus = searchParams.get('paymentStatus');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const search = searchParams.get('search');
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 100);
    const offset = Math.max(parseInt(searchParams.get('offset') || '0'), 0);
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;

    await connectMongoose();

    // Build query
    const query: any = { propertyId };

    // Status filter
    if (status && ['pending', 'confirmed', 'cancelled', 'completed', 'checked-in', 'checked-out'].includes(status)) {
      query.status = status;
    }

    // Payment status filter
    if (paymentStatus && ['pending', 'paid', 'failed', 'refunded', 'partial'].includes(paymentStatus)) {
      query.paymentStatus = paymentStatus;
    }

    // Date range filter
    if (dateFrom && dateTo) {
      const startDate = new Date(dateFrom);
      const endDate = new Date(dateTo);

      if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
        query.$or = [
          {
            checkInDate: {
              $gte: startOfDay(startDate),
              $lte: endOfDay(endDate)
            }
          },
          {
            checkOutDate: {
              $gte: startOfDay(startDate),
              $lte: endOfDay(endDate)
            }
          }
        ];
      }
    }

    // Text search
    if (search && search.trim().length > 0) {
      const searchTerm = search.trim();
      query.$or = [
        ...(query.$or || []),
        { guestName: { $regex: searchTerm, $options: 'i' } },
        { guestEmail: { $regex: searchTerm, $options: 'i' } },
        { guestPhone: { $regex: searchTerm, $options: 'i' } },
        { confirmationNumber: { $regex: searchTerm, $options: 'i' } }
      ];
    }

    // Allowed sort fields
    const allowedSortFields = ['createdAt', 'checkInDate', 'checkOutDate', 'totalPrice', 'status'];
    const validSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';

    // Get total count
    const total = await EnhancedBooking.countDocuments(query);

    // Get bookings
    const bookings = await EnhancedBooking.find(query)
      .populate('guestId', 'name email phone')
      .populate('roomId', 'roomNumber type')
      .sort({ [validSortBy]: sortOrder })
      .limit(limit)
      .skip(offset)
      .lean();

    // Calculate stats
    const stats = await calculateBookingStats(propertyId);

    return NextResponse.json({
      success: true,
      data: {
        bookings,
        stats,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
          page: Math.floor(offset / limit) + 1,
          totalPages: Math.ceil(total / limit)
        },
        filters: {
          status,
          paymentStatus,
          dateFrom,
          dateTo,
          search: search?.trim()
        }
      }
    });

  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch bookings'
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/bookings
 * Create a new booking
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

    // Check permission
    if (!hasPermission(userRole, Permission.CREATE_BOOKING)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const body = await request.json();

    await connectMongoose();

    // Create booking
    const booking = new EnhancedBooking({
      ...body,
      propertyId,
      createdBy: userId,
      status: body.status || 'pending',
      paymentStatus: body.paymentStatus || 'pending'
    });

    await booking.save();

    // Populate references
    await booking.populate([
      { path: 'guestId', select: 'name email phone' },
      { path: 'roomId', select: 'roomNumber type' }
    ]);

    return NextResponse.json({
      success: true,
      data: { booking },
      message: 'Booking created successfully'
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create booking',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * Calculate booking statistics
 */
async function calculateBookingStats(propertyId: string) {
  try {
    const today = new Date();
    const startOfToday = startOfDay(today);
    const endOfToday = endOfDay(today);

    const [
      total,
      confirmed,
      pending,
      cancelled,
      checkedIn,
      todayArrivals,
      todayDepartures,
      overdueBookings
    ] = await Promise.all([
      EnhancedBooking.countDocuments({ propertyId }),
      EnhancedBooking.countDocuments({ propertyId, status: 'confirmed' }),
      EnhancedBooking.countDocuments({ propertyId, status: 'pending' }),
      EnhancedBooking.countDocuments({ propertyId, status: 'cancelled' }),
      EnhancedBooking.countDocuments({ propertyId, status: 'checked-in' }),
      EnhancedBooking.countDocuments({
        propertyId,
        status: 'confirmed',
        checkInDate: { $gte: startOfToday, $lte: endOfToday }
      }),
      EnhancedBooking.countDocuments({
        propertyId,
        status: 'checked-in',
        checkOutDate: { $gte: startOfToday, $lte: endOfToday }
      }),
      EnhancedBooking.countDocuments({
        propertyId,
        status: 'pending',
        checkInDate: { $lt: today }
      })
    ]);

    return {
      total,
      confirmed,
      pending,
      cancelled,
      checkedIn,
      todayArrivals,
      todayDepartures,
      overdueBookings
    };
  } catch (error) {
    console.error('Stats calculation error:', error);
    return {
      total: 0,
      confirmed: 0,
      pending: 0,
      cancelled: 0,
      checkedIn: 0,
      todayArrivals: 0,
      todayDepartures: 0,
      overdueBookings: 0
    };
  }
}
