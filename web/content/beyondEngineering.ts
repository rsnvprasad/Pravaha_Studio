export interface Contribution {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
}

export const beyondEngineering = {
  eyebrow: "BEYOND ENGINEERING",

  title: "Learning, Serving & Growing Together",

  introduction:
    "Engineering shapes products, but experiences beyond engineering shape people. Teaching, volunteering, endurance sports, and community service continue to influence how I learn, collaborate, and contribute.",

  contributions: [
    {
      title: "Teaching Mathematics",
      subtitle: "eVidyaloka Volunteer Teacher",
      description:
        "Volunteering as a Grade 6 Mathematics teacher through eVidyaloka has been one of the most rewarding parts of my journey. Teaching conceptual mathematics to students in rural India reminded me that learning becomes truly meaningful when knowledge is shared.",
      image: "/images/beyond/Prasad_Teaching_Certificate.jpg",
      tags: ["Education", "Volunteer", "Mathematics"],
    },
    {
      title: "Bike Lead",
      subtitle: "Community Running Event",
      description:
        "Supporting local running events as a Bike Lead combined my passion for cycling with community service. Helping create a safe race environment reinforced teamwork, responsibility, and the joy of contributing behind the scenes.",
      image: "/images/beyond/Prasad_Bike_Lead.jpeg",
      tags: ["Leadership", "Cycling", "Community"],
    },
    {
      title: "Community Volunteering",
      subtitle: "United Way",
      description:
        "Through volunteer initiatives with United Way, I had the opportunity to contribute alongside individuals committed to strengthening local communities. Experiences like these remind me that meaningful impact often begins with small acts of service.",
      image: "/images/beyond/Prasad_United_Way.jpeg",
      tags: [ "United Way","Community", "Volunteer"],
    },
  ],
};