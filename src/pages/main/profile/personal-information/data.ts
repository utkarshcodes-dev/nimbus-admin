import type { PersonalInfo } from "./types";

export const defaultPersonalInfo: PersonalInfo = {
  avatarUrl: import.meta.env.BASE_URL + "images/user/user-01.jpg",
  fullName: "Demo Admin",
  role: "Team Manager",
  location: "Leeds, United Kingdom",
  firstName: "Emirhan",
  lastName: "Boruch",
  email: "admin@nimbus.example",
  phone: "+09 363 398 46",
  bio: "Team Manager",
  socialLinks: {
    facebook: "",
    x: "",
    linkedin: "",
    instagram: "",
  },
};
