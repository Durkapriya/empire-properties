const { admin } = require('../config/firebaseAdmin');

/**
 * Sends a push notification via Firebase Cloud Messaging to one or more
 * device tokens. Token(s) are stored on the employee doc (fcmTokens: []).
 */
async function sendPushNotification(tokens, { title, body, data = {} }) {
  if (!tokens || tokens.length === 0) return { success: false, message: 'No tokens provided' };

  const message = {
    notification: { title, body },
    data,
    tokens: Array.isArray(tokens) ? tokens : [tokens],
  };

  const response = await admin.messaging().sendEachForMulticast(message);
  return { success: true, successCount: response.successCount, failureCount: response.failureCount };
}

// Convenience wrappers for the notification events listed in the spec.
const notifyNewLead = (tokens, leadName) =>
  sendPushNotification(tokens, { title: 'New Lead', body: `${leadName} was just added.` });

const notifyFollowUpReminder = (tokens, customerName) =>
  sendPushNotification(tokens, { title: 'Follow-up Reminder', body: `Time to follow up with ${customerName}.` });

const notifyPropertySold = (tokens, propertyName) =>
  sendPushNotification(tokens, { title: 'Property Sold', body: `${propertyName} has been marked as sold.` });

module.exports = { sendPushNotification, notifyNewLead, notifyFollowUpReminder, notifyPropertySold };
