
// get booking
export const getBooking = () => {
  const booking = localStorage.getItem('booking') ;
  if(booking) return JSON.parse(booking);
  return [];
}

// add booking
export const addBooking = lawyer => {
  const booking = getBooking();
  const isExist = booking.find(item => item.id === lawyer.id);
  if(isExist) return alert('Already Booked');
  booking.push(lawyer);
  localStorage.setItem('booking', JSON.stringify(booking));
  
};

// remove booking
export const removeBooking = id => {
  const booking = getBooking();
  const newBooking = booking.filter(item => item.id !== id);
  localStorage.setItem('booking', JSON.stringify(newBooking));
}