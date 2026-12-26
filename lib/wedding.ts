export const groom = {
  name: "Najmal",
  father: "Abdul Gafoor",
  mother: "Najeeba",
  family: "Chathooth House, Podhuvachery",
  siblings: "Najila & her husband Shammas",
  assistancePhone: "",
};

export const bride = {
  name: "Nafseera",
  father: "Abdul Kader",
  mother: "Sareena",
  family: "Baithul Hamd",
  siblings: "Naseeba, Nafiya & Nadeera",
  assistancePhone: "",
};

export const couple = `${groom.name} & ${bride.name}`;

export const nikah = {
  id: "nikah",
  name: "Nikah Ceremony",
  start: "2027-01-28T11:00:00+05:30",
  onwards: false,
  venue: "Puthiya Palli Juma Masjid, Kanhirode",
  mapUrl: "",
};

const chathoothHouseMapUrl =
  "https://www.google.com/maps/search/?api=1&query=11.856977573529267%2C75.46138354777194";

export const reception = {
  id: "reception",
  name: "Reception",
  start: "2027-01-28T12:30:00+05:30",
  onwards: true,
  venue: groom.family,
  mapUrl: chathoothHouseMapUrl,
};

export const events = [
  {
    id: "mylanchi",
    name: "Mylanchi Night",
    start: "2027-01-27T18:00:00+05:30",
    onwards: true,
    venue: "Pothuvachery",
    mapUrl: chathoothHouseMapUrl,
  },
  nikah,
  reception,
];

export function formatIST(start: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-IN", {
    ...options,
    timeZone: "Asia/Kolkata",
  }).format(new Date(start));
}
