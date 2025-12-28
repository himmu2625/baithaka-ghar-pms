import { NextRequest, NextResponse } from 'next/server';
import { connectMongoose } from '@/lib/mongodb';
import { EnhancedBooking } from '@/models';
import { hasPermission, Permission, Role } from '@/lib/auth/rbac';

/**
 * POST /api/bookings/bulk/email
 * Send bulk emails to guests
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
    if (!hasPermission(userRole, Permission.VIEW_BOOKINGS)) {
      return NextResponse.json({
        success: false,
        error: 'Insufficient permissions'
      }, { status: 403 });
    }

    const body = await request.json();
    const { bookingIds, template, customMessage, subject } = body;

    // Validation
    if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'At least one booking ID is required'
      }, { status: 400 });
    }

    if (bookingIds.length > 100) {
      return NextResponse.json({
        success: false,
        error: 'Maximum 100 bookings can be emailed at once'
      }, { status: 400 });
    }

    if (!['confirmation', 'reminder', 'feedback', 'thankyou', 'custom'].includes(template)) {
      return NextResponse.json({
        success: false,
        error: 'Invalid template type'
      }, { status: 400 });
    }

    if (template === 'custom' && !customMessage) {
      return NextResponse.json({
        success: false,
        error: 'Custom message is required for custom template'
      }, { status: 400 });
    }

    await connectMongoose();

    // Get all bookings
    const bookings = await EnhancedBooking.find({
      _id: { $in: bookingIds },
      propertyId
    })
      .populate('guestId', 'name email')
      .lean();

    if (bookings.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'No bookings found'
      }, { status: 404 });
    }

    // Process emails
    const emailResults: any[] = [];

    for (const booking of bookings) {
      try {
        const guestEmail = booking.guestEmail || booking.guestId?.email;
        if (!guestEmail) {
          emailResults.push({
            bookingId: booking._id,
            success: false,
            error: 'No email address found for guest'
          });
          continue;
        }

        const emailContent = generateEmailContent(
          template,
          booking,
          customMessage,
          subject
        );

        // TODO: Integrate with actual email service (SendGrid, AWS SES, Nodemailer, etc.)
        // For now, we'll simulate email sending
        await simulateEmailSending(guestEmail, emailContent);

        // Update booking with email sent timestamp
        await EnhancedBooking.findByIdAndUpdate(booking._id, {
          $set: { [`emailSent.${template}`]: new Date() }
        });

        emailResults.push({
          bookingId: booking._id,
          success: true,
          email: guestEmail
        });
      } catch (error) {
        console.error(`Email error for booking ${booking._id}:`, error);
        emailResults.push({
          bookingId: booking._id,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    const successCount = emailResults.filter(r => r.success).length;
    const failureCount = emailResults.length - successCount;

    return NextResponse.json({
      success: true,
      data: {
        results: emailResults,
        summary: {
          total: emailResults.length,
          sent: successCount,
          failed: failureCount
        },
        message: `${successCount} email(s) sent successfully${failureCount > 0 ? `, ${failureCount} failed` : ''}`
      }
    });

  } catch (error) {
    console.error('Bulk email error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to send emails',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * Simulate email sending (replace with actual email service)
 */
async function simulateEmailSending(to: string, content: any) {
  console.log('Sending email:', {
    to,
    subject: content.subject,
    contentLength: content.html.length
  });

  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 100));

  // TODO: Replace with actual email service integration
  // Example with Nodemailer:
  // await transporter.sendMail({
  //   from: process.env.EMAIL_FROM,
  //   to,
  //   subject: content.subject,
  //   html: content.html,
  //   text: content.text
  // });
}

/**
 * Generate email content based on template
 */
function generateEmailContent(
  template: string,
  booking: any,
  customMessage?: string,
  customSubject?: string
) {
  const guestName = booking.guestName || booking.guestId?.name || 'Guest';
  const checkInDate = new Date(booking.checkInDate || booking.dateFrom).toLocaleDateString();
  const checkOutDate = new Date(booking.checkOutDate || booking.dateTo).toLocaleDateString();
  const propertyName = 'Baithaka Ghar'; // Or get from booking.propertyId if populated

  const templates = {
    confirmation: {
      subject: customSubject || `Booking Confirmation - ${propertyName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Booking Confirmed!</h2>
          <p>Dear ${guestName},</p>
          <p>Your booking has been confirmed. Here are your details:</p>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Check-in:</strong> ${checkInDate}</p>
            <p><strong>Check-out:</strong> ${checkOutDate}</p>
            <p><strong>Guests:</strong> ${booking.numberOfGuests || 1}</p>
            <p><strong>Total Amount:</strong> ₹${booking.totalPrice || 0}</p>
            <p><strong>Confirmation:</strong> ${booking.confirmationNumber || booking._id.toString().slice(-8)}</p>
          </div>
          <p>We look forward to hosting you!</p>
          <p>Best regards,<br>The ${propertyName} Team</p>
        </div>
      `,
      text: `Booking Confirmed! Dear ${guestName}, your booking from ${checkInDate} to ${checkOutDate} has been confirmed.`
    },
    reminder: {
      subject: customSubject || `Check-in Reminder - ${propertyName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #059669;">Check-in Reminder</h2>
          <p>Dear ${guestName},</p>
          <p>This is a friendly reminder about your upcoming stay:</p>
          <div style="background: #ecfdf5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Check-in:</strong> ${checkInDate} (2:00 PM onwards)</p>
            <p><strong>Check-out:</strong> ${checkOutDate} (11:00 AM)</p>
          </div>
          <p>Please bring a valid ID for check-in. Contact us if you need any assistance.</p>
          <p>Safe travels,<br>The ${propertyName} Team</p>
        </div>
      `,
      text: `Check-in Reminder: Dear ${guestName}, your stay is scheduled for ${checkInDate}.`
    },
    feedback: {
      subject: customSubject || `How was your stay?`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #7c3aed;">We'd love your feedback!</h2>
          <p>Dear ${guestName},</p>
          <p>Thank you for staying with us. We hope you had a wonderful experience!</p>
          <p>Your feedback helps us improve our service.</p>
          <p>Thank you for choosing us!</p>
          <p>Best regards,<br>The ${propertyName} Team</p>
        </div>
      `,
      text: `We'd love your feedback! Thank you for staying with us.`
    },
    thankyou: {
      subject: customSubject || `Thank you for staying with us!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #dc2626;">Thank You!</h2>
          <p>Dear ${guestName},</p>
          <p>Thank you for choosing us for your recent stay. It was our pleasure to host you!</p>
          <p>We look forward to welcoming you again in the future.</p>
          <p>Warm regards,<br>The ${propertyName} Team</p>
        </div>
      `,
      text: `Thank you for staying with us! We hope you had a wonderful experience.`
    },
    custom: {
      subject: customSubject || `Message from ${propertyName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #374151;">Message from ${propertyName}</h2>
          <p>Dear ${guestName},</p>
          <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            ${customMessage?.replace(/\n/g, '<br>') || ''}
          </div>
          <p>Best regards,<br>The ${propertyName} Team</p>
        </div>
      `,
      text: `Message from ${propertyName}: ${customMessage || ''}`
    }
  };

  return templates[template as keyof typeof templates] || templates.custom;
}
