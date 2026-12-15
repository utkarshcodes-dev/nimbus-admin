import type { Order } from "./types";

export const tableData: Order[] = [
  {
    id: 1,
    user: {
      image: import.meta.env.BASE_URL + "images/user/user-17.jpg",
      name: "Lindsey Curtis",
      role: "Web Designer",
    },
    projectName: "Agency Website",
    team: {
      images: [
        import.meta.env.BASE_URL + "images/user/user-22.jpg",
        import.meta.env.BASE_URL + "images/user/user-23.jpg",
        import.meta.env.BASE_URL + "images/user/user-24.jpg",
      ],
    },
    budget: "3.9K",
    status: "Active",
  },
  {
    id: 2,
    user: {
      image: import.meta.env.BASE_URL + "images/user/user-18.jpg",
      name: "Kaiya George",
      role: "Project Manager",
    },
    projectName: "Technology",
    team: {
      images: [import.meta.env.BASE_URL + "images/user/user-25.jpg", import.meta.env.BASE_URL + "images/user/user-26.jpg"],
    },
    budget: "24.9K",
    status: "Pending",
  },
  {
    id: 3,
    user: {
      image: import.meta.env.BASE_URL + "images/user/user-17.jpg",
      name: "Zain Geidt",
      role: "Content Writing",
    },
    projectName: "Blog Writing",
    team: {
      images: [import.meta.env.BASE_URL + "images/user/user-27.jpg"],
    },
    budget: "12.7K",
    status: "Active",
  },
  {
    id: 4,
    user: {
      image: import.meta.env.BASE_URL + "images/user/user-20.jpg",
      name: "Abram Schleifer",
      role: "Digital Marketer",
    },
    projectName: "Social Media",
    team: {
      images: [
        import.meta.env.BASE_URL + "images/user/user-28.jpg",
        import.meta.env.BASE_URL + "images/user/user-29.jpg",
        import.meta.env.BASE_URL + "images/user/user-30.jpg",
      ],
    },
    budget: "2.8K",
    status: "Cancel",
  },
  {
    id: 5,
    user: {
      image: import.meta.env.BASE_URL + "images/user/user-21.jpg",
      name: "Carla George",
      role: "Front-end Developer",
    },
    projectName: "Website",
    team: {
      images: [
        import.meta.env.BASE_URL + "images/user/user-31.jpg",
        import.meta.env.BASE_URL + "images/user/user-32.jpg",
        import.meta.env.BASE_URL + "images/user/user-33.jpg",
      ],
    },
    budget: "4.5K",
    status: "Active",
  },
];
