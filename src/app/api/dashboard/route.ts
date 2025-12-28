import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { EnhancedBooking, EnhancedRoom } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

/**
 * GET /api/dashboard
 * Get dashboard overview data for PMS
 * Includes today's bookings, arrivals, departures, occupancy, and alerts
 */
export async function GET(request: NextRequest) {
  try {
    // Get user info from middleware headers
    const userId = request.headers.get('x-user-id');
    const propertyId = request.headers.get('x-property-id');
    const userRole = request.headers.get('x-user-role') as Role;

    if (!userId || !propertyId) {
      return NextResponse.json({
        success: false,
        error: 'Unauthorized'
      }, { status: 401 });
    }

    // Connect to database
    await connectMongoose();

    // Define time ranges
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);

    // Build booking query for this property
    const bookingQuery: any = {
      propertyId,
      dateFrom: { $lte: endOfDay },
      dateTo: { $gte: startOfDay }
    };

    // Get today's bookings
    const todayBookings = await EnhancedBooking.find(bookingQuery)
      .populate('guestId', 'name email phone')
      .populate('roomId', 'roomNumber type')
      .lean();

    // Get all rooms for occupancy calculation
    const allRooms = await EnhancedRoom.find({
      propertyId,
      status: { $ne: 'inactive' }
    }).lean();

    // Calculate metrics
    const totalRooms = allRooms.length;
    const occupiedRooms = todayBookings.filter(b => b.status === 'confirmed' || b.status === 'checked-in').length;
    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    // Calculate revenue for today (only if user has permission)
    let todayRevenue = 0;
    let revenueChange = 0;

    if (hasPermission(userRole, Permission.VIEW_FINANCIAL)) {
      todayRevenue = todayBookings.reduce((total, booking) => {
        return total + (booking.totalPrice || 0);
      }, 0);

      // Calculate revenue trend (compare with yesterday)
      const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
      const yesterdayStart = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
      const yesterdayEnd = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 23, 59, 59);

      const yesterdayBookings = await EnhancedBooking.find({
        propertyId,
        dateFrom: { $lte: yesterdayEnd },
        dateTo: { $gte: yesterdayStart }
      }).lean();

      const yesterdayRevenue = yesterdayBookings.reduce((total, booking) => {
        return total + (booking.totalPrice || 0);
      }, 0);

      revenueChange = yesterdayRevenue > 0 ?
        Math.round(((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100) : 0;
    }

    // Get pending check-ins (arrivals)
    const arrivals = todayBookings.filter(booking => {
      const checkInDate = new Date(booking.dateFrom);
      return checkInDate >= startOfDay && checkInDate <= endOfDay && booking.status === 'confirmed';
    });

    // Get pending check-outs (departures)
    const departures = todayBookings.filter(booking => {
      const checkOutDate = new Date(booking.dateTo);
      return checkOutDate >= startOfDay && checkOutDate <= endOfDay && booking.status === 'checked-in';
    });

    // Get recent bookings (last 7 days)
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentBookings = await EnhancedBooking.find({
      propertyId,
      createdAt: { $gte: sevenDaysAgo }
    })
      .populate('guestId', 'name email')
      .populate('roomId', 'roomNumber type')
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    // Get system alerts based on permissions
    const alerts = [];

    // Check for overdue check-ins
    if (hasPermission(userRole, Permission.VIEW_BOOKINGS)) {
      const overdueCheckIns = arrivals.filter(booking => {
        const checkInTime = new Date(booking.dateFrom);
        const now = new Date();
        return checkInTime < now && booking.status === 'confirmed';
      });

      if (overdueCheckIns.length > 0) {
        alerts.push({
          type: 'overdue_checkin',
          message: `${overdueCheckIns.length} overdue check-in(s)`,
          severity: 'high',
          count: overdueCheckIns.length
        });
      }
    }

    // Check for low occupancy
    if (hasPermission(userRole, Permission.VIEW_DASHBOARD)) {
      if (occupancyRate < 30) {
        alerts.push({
          type: 'low_occupancy',
          message: `Low occupancy rate: ${occupancyRate}%`,
          severity: 'medium',
          value: occupancyRate
        });
      }
    }

    // Check for rooms requiring housekeeping
    if (hasPermission(userRole, Permission.VIEW_HOUSEKEEPING)) {
      const roomsNeedingCleaning = allRooms.filter(room =>
        room.housekeepingStatus === 'dirty' || room.housekeepingStatus === 'cleaning'
      );

      if (roomsNeedingCleaning.length > 0) {
        alerts.push({
          type: 'housekeeping_required',
          message: `${roomsNeedingCleaning.length} room(s) need housekeeping`,
          severity: 'medium',
          count: roomsNeedingCleaning.length
        });
      }
    }

    // Prepare response data
    const responseData: any = {
      metrics: {
        totalRooms,
        occupiedRooms,
        availableRooms: totalRooms - occupiedRooms,
        occupancyRate,
        todayBookings: todayBookings.length,
        arrivals: arrivals.length,
        departures: departures.length
      },
      bookings: {
        today: todayBookings,
        arrivals,
        departures,
        recent: recentBookings
      },
      alerts,
      timestamp: new Date().toISOString()
    };

    // Add financial data only if user has permission
    if (hasPermission(userRole, Permission.VIEW_FINANCIAL)) {
      responseData.metrics.todayRevenue = todayRevenue;
      responseData.metrics.revenueChange = revenueChange;
    }

    return NextResponse.json({
      success: true,
      data: responseData
    });

  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'Failed to fetch dashboard data'
      },
      { status: 500 }
    );
  }
}
