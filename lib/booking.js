/**
 * Demo booking, used by the reservation form and the chatbot.
 * YUI is a made-up restaurant: the input is checked, nothing is stored or sent on.
 */
export async function createReservation({ name, phone, date, time, partySize } = {}) {
  if (!name || !phone || !date || !time || !partySize) {
    return { ok: false, message: 'Missing required booking information' };
  }
  const guests = Number(partySize);
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
    return { ok: false, message: 'Please choose between 1 and 20 guests' };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || !/^\d{1,2}:\d{2}/.test(time)) {
    return { ok: false, message: 'Please check the date and time' };
  }
  return {
    ok: true,
    message: 'Your table is noted. This is a demo of a made-up restaurant, nothing is stored.',
  };
}
