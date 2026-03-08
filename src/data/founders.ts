import founderJerry from "@/assets/founder-jerry.jpg";
import founderAshley from "@/assets/founder-ashley.jpg";
import founderEphraim from "@/assets/founder-ephraim.jpg";

export type Founder = {
  slug: string;
  name: string;
  shortRole: string;
  location: string;
  hobbies: string;
  bio: string;
  theme: string;
  image: string;
};

export const founders: Founder[] = [
  {
    slug: "jerry-mushiwokufa",
    name: "Jerry Mushiwokufa",
    shortRole: "Co-Founder",
    location: "Johannesburg, South Africa",
    hobbies: "Gym, coding, technology, reading, and personal growth",
    bio: "Jerry Mushiwokufa is a co-founder of Trinity Digital with a passion for building thoughtful digital solutions that help organizations grow through technology. He is especially interested in websites, software, and practical digital tools that create real value for communities.",
    theme: "theme-blue",
    image: founderJerry,
  },
  {
    slug: "ashley-muntali",
    name: "Ashley Muntali",
    shortRole: "Co-Founder",
    location: "Johannesburg, South Africa",
    hobbies: "Data analysis, mentoring, learning new digital tools, and helping others grow",
    bio: "Ashley Muntali is a co-founder of Trinity Digital with strong interests in business intelligence, business analysis, and digital problem-solving. She brings a thoughtful and analytical approach to projects and enjoys building solutions that are both useful and people-centered.",
    theme: "theme-pink",
    image: founderAshley,
  },
  {
    slug: "ephraim-kwaedza",
    name: "Ephraim Kwaedza",
    shortRole: "Co-Founder",
    location: "Zimbabwe",
    hobbies: "Creative projects, learning technology, teamwork, and building for the future",
    bio: "Ephraim Kwaedza is a co-founder of Trinity Digital who recently completed his Cambridge A Levels. He is passionate about creativity, growth, and meaningful digital work, and he brings fresh energy and ambition to the team.",
    theme: "theme-peach",
    image: founderEphraim,
  },
];