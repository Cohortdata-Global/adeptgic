export type Office = {
  id: string;
  country: string;
  city: string;
  address: string[];
  phone: string;
  timeZone: string;
  image: string;
  video?: string;
};

export const OFFICES: Office[] = [
  {
    id: "usa",
    country: "United States",
    city: "Irving, Texas",
    address: ["1303 W Walnut Hill Ln, Ste 360", "Irving, TX 75038"],
    phone: "+1 214-446-5855",
    timeZone: "America/Chicago",
    image: "/media/company/us-city.jpg",
    video: "/media/company/us-city.mp4",
  },
  {
    id: "canada",
    country: "Canada",
    city: "Mississauga, Ontario",
    address: ["5100 Erin Mills Pkwy, Ste i3", "Mississauga, ON L5M 4Z5"],
    phone: "+1 214-446-5855",
    timeZone: "America/Toronto",
    image: "/media/company/toronto-skyline.jpg",
  },
  {
    id: "india-vijayawada",
    country: "India · GCC",
    city: "Vijayawada, Andhra Pradesh",
    address: ["203 MSR Legend, Penamaluru", "Vijayawada, Andhra Pradesh"],
    phone: "+91 91217 17999",
    timeZone: "Asia/Kolkata",
    image: "/media/company/team-office.jpg",
    video: "/media/company/team-office.mp4",
  },
  {
    id: "india-hyderabad",
    country: "India",
    city: "Hyderabad, Telangana",
    address: ["Road No 36 & 37, Madhapur", "Jubilee Hills, Telangana 500033"],
    phone: "+91 91217 17999",
    timeZone: "Asia/Kolkata",
    image: "/media/company/callcenter-group.jpg",
  },
];
