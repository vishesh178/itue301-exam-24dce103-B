const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', async ({ appointmentNo, doctorName, date, timeSlot }) => {
  try {
    const startTs = new Date().toISOString();
    console.log(`[REMINDER] start ${startTs} | ${appointmentNo} | ${doctorName} | ${date} ${timeSlot}`);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const doneTs = new Date().toISOString();
    console.log(`[REMINDER] done ${doneTs} | SMS reminder sent for ${appointmentNo}`);
  } catch (err) {
    console.error('[REMINDER] error:', err.message);
  }
});
