export type PlanetData = {
  name: string;
  size: number;
  map: string;
  bump?: string | null;
  orbitRadius: number;
  speedFactor: number;
  tilt: number; // axial tilt in radians
  spin: number; // rotation speed
  atmosphere?: string;
  ring?: { map: string; inner: number; outer: number; tint: string };
  moon?: boolean;
  info: { distance: string; year: string; fact: string };
};

export const sun = {
  name: "Sun",
  size: 2.2,
  map: "./planets/sunmap.avif",
};

export const planets: PlanetData[] = [
  {
    name: "Mercury",
    size: 0.14,
    map: "./planets/mercury/mercurymap.avif",
    bump: "./planets/mercury/mercurybump.jpg",
    orbitRadius: 3.4,
    speedFactor: 0.9,
    tilt: 0.01,
    spin: 0.08,
    info: {
      distance: "0.39 AU",
      year: "88 days",
      fact: "The smallest planet, covered in impact craters.",
    },
  },
  {
    name: "Venus",
    size: 0.24,
    map: "./planets/venus/venusmap.avif",
    bump: "./planets/venus/venusbump.avif",
    orbitRadius: 4.4,
    speedFactor: 0.65,
    tilt: 0.05,
    spin: -0.04,
    atmosphere: "#ffcf7a",
    info: {
      distance: "0.72 AU",
      year: "225 days",
      fact: "The hottest planet, wrapped in thick clouds.",
    },
  },
  {
    name: "Earth",
    size: 0.27,
    map: "./planets/earth/earthmap.avif",
    bump: "./planets/earth/earthbump.jpg",
    orbitRadius: 5.5,
    speedFactor: 0.5,
    tilt: 0.41,
    spin: 0.35,
    atmosphere: "#4db2ff",
    moon: true,
    info: {
      distance: "1 AU",
      year: "365 days",
      fact: "The only world known to host life.",
    },
  },
  {
    name: "Mars",
    size: 0.2,
    map: "/planets/mars/marsmap.avif",
    bump: "/planets/mars/marsbump.avif",
    orbitRadius: 6.6,
    speedFactor: 0.4,
    tilt: 0.44,
    spin: 0.33,
    atmosphere: "#ff7a4d",
    info: {
      distance: "1.52 AU",
      year: "687 days",
      fact: "Home to Olympus Mons, a giant volcano.",
    },
  },
  {
    name: "Jupiter",
    size: 1.1,
    map: "/planets/jupitermap.avif",
    orbitRadius: 10,
    speedFactor: 0.17,
    tilt: 0.05,
    spin: 0.6,
    atmosphere: "#d9b38c",
    info: {
      distance: "5.2 AU",
      year: "11.9 years",
      fact: "The largest planet. Its Great Red Spot is a huge storm.",
    },
  },
  {
    name: "Saturn",
    size: 0.9,
    map: "/planets/saturnmap.jpg",
    orbitRadius: 14,
    speedFactor: 0.11,
    tilt: 0.47,
    spin: 0.55,
    atmosphere: "#f2dca0",
    ring: {
      map: "/planets/saturnringcolor.jpg",
      inner: 1.25,
      outer: 2.3,
      tint: "#e8d3a2",
    },
    info: {
      distance: "9.5 AU",
      year: "29 years",
      fact: "Its rings are mostly chunks of water ice.",
    },
  },
  {
    name: "Uranus",
    size: 0.6,
    map: "./planets/uranusmap.jpg",
    orbitRadius: 17.5,
    speedFactor: 0.07,
    tilt: 1.71,
    spin: -0.4,
    atmosphere: "#8ff0ff",
    // Real Uranian rings are very faint; these are brightened so they read.
    ring: {
      map: "/planets/uranusringcolor.jpg",
      inner: 1.45,
      outer: 2.0,
      tint: "#a9e6f0",
    },
    info: {
      distance: "19 AU",
      year: "84 years",
      fact: "It is tipped over and orbits on its side.",
    },
  },
  {
    name: "Neptune",
    size: 0.58,
    map: "/planets/neptunemap.jpg",
    orbitRadius: 20.5,
    speedFactor: 0.05,
    tilt: 0.49,
    spin: 0.4,
    atmosphere: "#5b7cff",
    info: {
      distance: "30 AU",
      year: "165 years",
      fact: "It has some of the fastest winds in the solar system.",
    },
  },
];

export const boxArray = [
  {
    name: "JavaScript",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    color: "#F7DF1E",
  },
  {
    name: "Python",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    color: "#3776AB",
  },
  {
    name: "Java",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    color: "#007396",
  },
  {
    name: "C++",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    color: "#00599C",
  },
  {
    name: "C#",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    color: "#239120",
  },
  {
    name: "PHP",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    color: "#777BB4",
  },
  {
    name: "Ruby",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
    color: "#CC342D",
  },
  {
    name: "Go",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    color: "#00ADD8",
  },
  {
    name: "Swift",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
    color: "#FA7343",
  },
  {
    name: "Kotlin",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    color: "#0095D5",
  },
  {
    name: "Scala",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scala/scala-original.svg",
    color: "#DC322F",
  },
  {
    name: "HTML5",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    color: "#E34F26",
  },
  {
    name: "CSS3",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    color: "#1572B6",
  },
  {
    name: "TypeScript",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    color: "#3178C6",
  },
  {
    name: "React",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    color: "#61DAFB",
  },
  {
    name: "Vue.js",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    color: "#4FC08D",
  },
  {
    name: "Angular",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    color: "#DD0031",
  },
  {
    name: "Node.js",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    color: "#339933",
  },
  {
    name: "Express",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    color: "#000000",
  },
  {
    name: "Flask",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
    color: "#000000",
  },
  {
    name: "Spring",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    color: "#6DB33F",
  },
  {
    name: "Rails",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original-wordmark.svg",
    color: "#CC0000",
  },
  {
    name: "Bootstrap",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg",
    color: "#7952B3",
  },
  {
    name: "Sass",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
    color: "#CC6699",
  },
  {
    name: "Webpack",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg",
    color: "#8DD6F9",
  },
  {
    name: "Babel",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/babel/babel-original.svg",
    color: "#F9DC3E",
  },
  {
    name: "Gulp",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gulp/gulp-plain.svg",
    color: "#CF4647",
  },
  {
    name: "GraphQL",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
    color: "#E10098",
  },
  {
    name: "MongoDB",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    color: "#47A248",
  },
  {
    name: "MySQL",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    color: "#4479A1",
  },
  {
    name: "PostgreSQL",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    color: "#336791",
  },
  {
    name: "SQLite",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    color: "#003B57",
  },
  {
    name: "Redis",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    color: "#DC382D",
  },
  {
    name: "Oracle",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
    color: "#F80000",
  },
  {
    name: "Microsoft SQL Server",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
    color: "#CC2927",
  },
  {
    name: "Firebase",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    color: "#FFCA28",
  },
  {
    name: "Docker",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    color: "#2496ED",
  },
  {
    name: "Kubernetes",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    color: "#326CE5",
  },
  {
    name: "Azure",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
    color: "#0078D4",
  },
  {
    name: "GCP",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    color: "#4285F4",
  },
  {
    name: "Heroku",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/heroku/heroku-original.svg",
    color: "#430098",
  },
  {
    name: "DigitalOcean",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg",
    color: "#0080FF",
  },
  {
    name: "Linux",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    color: "#FCC624",
  },
  {
    name: "Ubuntu",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-plain.svg",
    color: "#E95420",
  },
  {
    name: "Debian",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/debian/debian-plain.svg",
    color: "#A81D33",
  },
  {
    name: "Fedora",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fedora/fedora-original.svg",
    color: "#294172",
  },
  {
    name: "Red Hat",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redhat/redhat-original.svg",
    color: "#EE0000",
  },
  {
    name: "CentOS",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/centos/centos-original.svg",
    color: "#262577",
  },
  {
    name: "Windows",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg",
    color: "#0078D6",
  },
  {
    name: "MacOS",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
    color: "#A2AAAD",
  },
  {
    name: "Android",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    color: "#3DDC84",
  },
  {
    name: "iOS",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
    color: "#A2AAAD",
  },
  {
    name: "Unity",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
    color: "#000000",
  },
  {
    name: "Unreal Engine",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unrealengine/unrealengine-original.svg",
    color: "#0E1128",
  },
  {
    name: "Blender",
    url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg",
    color: "#F5792A",
  },
];
