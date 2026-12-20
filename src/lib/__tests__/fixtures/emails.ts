/** Representative confirmation emails (trimmed). */

export const flightEmailHtml = `
<html><head>
<script type="application/ld+json">
[{
  "@context": "http://schema.org",
  "@type": "FlightReservation",
  "reservationNumber": "RXJ34P",
  "reservationStatus": "http://schema.org/ReservationConfirmed",
  "underName": { "@type": "Person", "name": "Traveler" },
  "airplaneSeat": "14C",
  "reservationFor": {
    "@type": "Flight",
    "flightNumber": "110",
    "airline": { "@type": "Airline", "name": "United", "iataCode": "UA" },
    "departureAirport": { "@type": "Airport", "name": "San Francisco Airport", "iataCode": "SFO" },
    "departureTime": "2027-03-14T20:15:00-07:00",
    "arrivalAirport": { "@type": "Airport", "name": "John F. Kennedy International Airport", "iataCode": "JFK" },
    "arrivalTime": "2027-03-15T04:30:00-04:00"
  }
}, {
  "@context": "http://schema.org",
  "@type": "FlightReservation",
  "reservationNumber": "RXJ34P",
  "reservationFor": {
    "@type": "Flight",
    "flightNumber": "UA1",
    "airline": { "@type": "Airline", "name": "United", "iataCode": "UA" },
    "departureAirport": { "@type": "Airport", "iataCode": "JFK" },
    "departureTime": "2027-03-20T08:00:00-04:00",
    "arrivalAirport": { "@type": "Airport", "iataCode": "SFO" },
    "arrivalTime": "2027-03-20T11:20:00-07:00"
  }
}]
</script>
</head><body>Your flight is confirmed.</body></html>`;

export const hotelEmailHtml = `
<html><body>
<script type="application/ld+json">
{
  "@context": "http://schema.org",
  "@type": "LodgingReservation",
  "reservationNumber": "abc456",
  "reservationStatus": "http://schema.org/Confirmed",
  "reservationFor": {
    "@type": "LodgingBusiness",
    "name": "Ace Hotel New York",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "20 W 29th St",
      "addressLocality": "New York",
      "addressRegion": "NY",
      "postalCode": "10001",
      "addressCountry": "US"
    }
  },
  "checkinDate": "2027-03-15T15:00:00-04:00",
  "checkoutDate": "2027-03-18T11:00:00-04:00"
}
</script>
<p>See you soon!</p>
</body></html>`;

export const cancelledHotelHtml = hotelEmailHtml.replace(
  'http://schema.org/Confirmed',
  'http://schema.org/ReservationCancelled',
);

export const restaurantPlainText = {
  subject: 'Your reservation at Lilia is confirmed',
  from: 'OpenTable <no-reply@opentable.com>',
  text: `Hi Traveler,
Your table for 2 is booked.
Lilia
Tuesday, March 16, 2027 at 7:30 PM
Confirmation number: 98321
567 Union Ave, Brooklyn`,
};

export const hotelPlainText = {
  subject: 'Booking confirmation - The Greenwich Hotel',
  from: 'reservations@thegreenwichhotel.com',
  text: `Thank you for your booking.
Confirmation #: GH77812
Check-in: Thursday, 18 March 2027 from 3:00 PM
Check-out: Saturday, 20 March 2027 by 12:00 PM`,
};

export const newsletter = {
  subject: 'Spring deals on flights to Europe!',
  from: 'deals@airline.example',
  text: 'Fly to LIS from EWR starting at $399. Book by March 1, 2027.',
};
