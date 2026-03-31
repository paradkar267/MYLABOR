const { MailtrapClient } = require('mailtrap');

const mailtrapToken = process.env.MAILTRAP_TOKEN || process.env.MAILTRAP_API_KEY;
const mailtrapSenderEmail = process.env.MAILTRAP_SENDER_EMAIL;
const mailtrapSenderName = process.env.MAILTRAP_SENDER_NAME || 'MY Labor';
const mailtrapCategory = process.env.MAILTRAP_CATEGORY || 'MY Labor';

function hasMailtrapConfig() {
  return mailtrapToken && mailtrapSenderEmail;
}

let cachedMailtrapClient = null;

function getMailtrapClient() {
  if (cachedMailtrapClient) return cachedMailtrapClient;
  if (!hasMailtrapConfig()) return null;

  cachedMailtrapClient = new MailtrapClient({
    token: mailtrapToken,
  });
  return cachedMailtrapClient;
}

async function sendBookingAcceptedEmail({ customer, laborer, booking, job }) {
  const mailtrapClient = getMailtrapClient();
  if (!mailtrapClient) {
    console.warn('Mailtrap not configured. Skipping booking accepted email.');
    return { skipped: true };
  }

  const scheduled = booking.scheduledAt
    ? new Date(booking.scheduledAt).toLocaleString()
    : 'Not specified';
  const locationParts = [];
  if (booking.location && booking.location.city) locationParts.push(booking.location.city);
  if (booking.location && booking.location.address) locationParts.push(booking.location.address);
  const locationText = locationParts.length > 0 ? locationParts.join(', ') : 'Not specified';
  const agreedPrice =
    typeof booking.totalPrice !== 'undefined' && booking.totalPrice !== null
      ? `INR ${booking.totalPrice}`
      : 'Not specified';

  const subject = 'Booking accepted';
  const text = [
    `Hello ${customer.name || 'Customer'},`,
    '',
    `Your booking has been accepted by ${laborer.name || 'the laborer'}.`,
    `Job: ${job && job.title ? job.title : 'Service request'}`,
    `Scheduled: ${scheduled}`,
    `Location: ${locationText}`,
    `Agreed price: ${agreedPrice}`,
    '',
    'You can reply to this email to continue the conversation.',
  ].join('\n');

  const response = await mailtrapClient.send({
    from: { email: mailtrapSenderEmail, name: mailtrapSenderName },
    to: [{ email: customer.email, name: customer.name }],
    subject,
    text,
    category: mailtrapCategory,
  });
  return { provider: 'mailtrap', response };
}

module.exports = {
  sendBookingAcceptedEmail,
};
