// Central data file for the DysCo Lab website.
// All content lives here; to edit the site, edit this file and the
// files inside public/images/ (no JSX changes needed for routine updates).

// Logo configuration:
//   Set useImage: true and drop a file (SVG / PNG / JPG) into
//   public/images/logo.<ext>, then point imageSrc at it. If the image
//   fails to load, the monogram text "DysCo" falls back automatically.
export const logo = {
  useImage: true,
  // Relative URL — works whether the site is served at / or at a subpath
  // (e.g. https://<user>.github.io/dysco-lab/).
  imageSrc: "images/logo.png", // trimmed copy of images/dysco_logo.png
  // Recommended size: at least 200 px tall for crisp display; SVG preferred.
};

export const lab = {
  shortName: "DysCo Lab",
  longName: "Dynamics and Control Lab",
  department: "Department of Mechanical and Aerospace Engineering",
  institution: "IIT Hyderabad",
  institutionFull: "Indian Institute of Technology Hyderabad",
  institutionUrl: "https://iith.ac.in/",
  departmentUrl: "https://mae.iith.ac.in/",
  // Official artwork from iith.ac.in and mae.iith.ac.in. Please do not recolour or stretch it.
  institutionEmblem: "images/iith_emblem.png",
  institutionLogo: "images/iith_logo.png",
  institutionShort: "IITH",
  address: [
    "Dynamics and Control (DysCo) Lab",
    "Dept. of Mechanical and Aerospace Engineering",
    "Indian Institute of Technology Hyderabad",
    "Kandi, Sangareddy, Telangana 502284, India",
  ],
  room: "Academic Block C (rooms 307, 530, 617, 619)",
  mapsUrl: "https://maps.app.goo.gl/iCm6LBJuKPC11Fp1A",
  piEmail: "vishnu.runni@mae.iith.ac.in",
  piScholarUrl: "https://scholar.google.co.in/citations?user=xCwczkYAAAAJ&hl=en",
  piOffice: "C-605, Academic Block C",
  piPhone: "+91 40 2301 6678",
  github: "https://github.com/DysCo-lab",
  linkedin: "https://www.linkedin.com/company/dysco-lab",

  // The lab's Google account, also used for the calendar below.
  email: "dyscolab@gmail.com",
};

// ------------------------- GOOGLE ACCOUNTS -------------------------
// Paste the IDs between the quotes. Anything left empty is simply hidden or
// shown as "not connected yet", so the site never displays a broken embed.
// Step-by-step instructions, including the privacy settings: CALENDAR_SETUP.md
export const google = {
  // Calendar ID of the lab calendar (colloquia, meetings). For an account's
  // main calendar this is the Gmail address itself; an extra calendar has an ID
  // like "abc123@group.calendar.google.com". It must be shared publicly as
  // "See all event details" or visitors will see an empty calendar.
  labCalendarId: lab.email,

  // >>> FILL IN: calendar ID of the PI's calendar.
  // PRIVACY: share it publicly ONLY as "See only free/busy (hide details)".
  // Google then sends visitors nothing but "busy" blocks. This is enforced by
  // that Google setting, not by this website, so check it before pasting.
  piCalendarId: "",

  // >>> FILL IN (optional): the PI's Google Calendar appointment booking page.
  piBookingUrl: "",

  // >>> FILL IN: address of the lab's Google Group, e.g. "name@googlegroups.com".
  // The group must be visible to the public for the Subscribe link to work.
  mailingList: "",

  // Set to true once tools/colloquium-reminder.gs is installed and sending.
  remindersEnabled: false,

  timeZone: "Asia/Kolkata",
};

// ------------------------- PEOPLE -------------------------
// photo: file name inside public/images/people/ (retain the original
// filename whenever possible; otherwise use a descriptive name).
// role is used to group them.

export type Person = {
  id: string;
  name: string;
  role:
    | "pi"
    | "faculty"
    | "postdoc"
    | "visitor"
    | "staff"
    | "phd"
    | "ms"
    | "undergrad"
    | "dual"
    | "jrf"
    | "intern"
    | "alumni";
  roleLabel?: string; // override group label if needed
  photo?: string; // filename inside /images/people/
  photoPosition?: string; // CSS object-position, if the face is off-centre
  email?: string;
  website?: string;
  topic?: string; // research topic / thesis title; shown under name
  bio?: string; // longer biography / personal description
  links?: { label: string; url: string }[];
  // For alumni:
  positionAtDysCo?: string;
  nextPosition?: string;
  graduationYear?: number;
};

export const people: Person[] = [
  // Faculty / PI
  {
    id: "vishnu-unni",
    name: "Vishnu Rajasekharan Unni",
    role: "pi",
    roleLabel: "Faculty",
    photo: "Vishnu Photo.jpg",
    email: lab.piEmail,
    // The domain vishnurunni.com no longer resolves (checked Dec 2026).
    // website: "http://www.vishnurunni.com",
    topic:
      "Assistant Professor, Mechanical and Aerospace Engineering",
    bio:
      "Dr. Unni studies turbulent reacting flows: how ordered, large-scale behaviour develops in them and how it can be controlled. The work combines experiments and theory to find what reacting and non-reacting flows have in common, and uses measured data to model abrupt changes in their behaviour.\n\nBefore joining IIT Hyderabad, Dr. Unni was a research associate at the Law Lab, Princeton University, and a postdoctoral scholar at the Saha Lab, University of California San Diego.\n\nPh.D. in Aerospace Engineering, Indian Institute of Technology Madras, 2013–2017. Dual Degree (B.Tech and M.Tech) in Aerospace Engineering, Indian Institute of Technology Madras, 2007–2012.",
    links: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.co.in/citations?user=xCwczkYAAAAJ&hl=en",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/vishnu-r-unni-318b0b20/",
      },
    ],
  },

  // Research Scholars (PhD)
  {
    id: "tathagat-sarangi",
    name: "Tathagat Sarangi",
    role: "phd",
    photo: "Tathagat Sarangi_pic.jpeg",
    email: "me22resch11010@iith.ac.in",
    bio:
      "I’m Tathagat Sarangi, a member of Vishnu's group since its inception in 2022. I’m usually based in the research labs or at C Block 619. In addition to my work, I enjoy swimming, fitness training, cooking, and exploring new places through long drives and bike rides. I’m also an avid Formula One fan.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/tathagat-sarangi-8125b514a/",
      },
    ],
  },
  {
    id: "yashwanth",
    name: "Yashwanth",
    role: "phd",
    photo: "Yashwanth_pic.jpg",
    email: "yashwanth.contact@gmail.com",
    bio:
      "I am interested in the junction of theoretical and practical aspects of aerial robotic systems. I am currently exploring RL-based optimal control strategies for UAVs. I would love to collaborate on some additional projects (check out my GitHub) or we can grab a coffee if you enjoy math!",
    links: [
      { label: "Website", url: "https://yashwanthprofile.github.io/" },
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=YtHC5_kAAAAJ&hl=en",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/yashwanth-m-0030421b2/",
      },
      { label: "GitHub", url: "https://github.com/YashwanthProfile" },
    ],
  },
  {
    id: "misbah-tahir",
    name: "Misbah Tahir",
    role: "phd",
    photo: "Misbah_Tahir.jpeg",
    email: "me24resch11015@iith.ac.in",
    bio:
      "My work at the DysCo Lab lies at the intersection of experimental aerodynamics and flight dynamics, with a particular focus on micro and nano UAV control and stability. Outside the lab, I enjoy reading novels.",
  },
  {
    id: "aditya-kumar-gupta",
    name: "Aditya Kumar Gupta",
    role: "phd",
    photo: "AdityaGupta.png",
    email: "me25resch11007@iith.ac.in",
    bio:
      "I am a Ph.D. researcher in Flight Mechanics at Indian Institute of Technology Hyderabad, with a strong academic background and research interest in Aerospace Engineering. My research focuses on the transition flight dynamics of Vertical Take-Off and Landing (VTOL) configurations designed for Air Taxi applications. Specifically, I investigate the aerodynamic, stability, and control challenges associated with the transition between vertical and forward flight. My work contributes to advancing Urban Air Mobility (UAM) technologies and the development of efficient, safe, and sustainable next-generation aerial transportation systems.",
    links: [
      {
        label: "LinkedIn",
        url: "https://in.linkedin.com/in/aditya-kumar-gupta-26324227b",
      },
    ],
  },
  {
    id: "edmeachew-ayal",
    name: "Edmeachew Ayal",
    role: "phd",
    photo: "Edmeachew.jpg",
    email: "me25resch16001@iith.ac.in",
    bio:
      "Hello! I’m Edmeachew, a Ph.D. scholar from Ethiopia working in the DysCo Lab under the guidance of Vishnu R. Unni. My research focuses on machine learning–based energy management to maximize the flight endurance of solar-powered UAVs using forecast-informed deep reinforcement learning. I feel fortunate to work under Dr. Vishnu Unni’s guidance and to be part of the DysCo Lab. Outside the lab, I enjoy reading business-oriented books, exercising, and spending time with my family.",
    // Not shown: this link opens a profile under a different name. Please confirm.
    // links: [{ label: "Facebook", url: "https://www.facebook.com/share/173bRkBYxB/" }],
  },
  {
    id: "ashik-lal-krishna",
    name: "Ashik Lal Krishna",
    role: "phd",
    photo: "ashik.jpeg",
    email: "ashiklal002@gmail.com",
    bio:
      "At DysCo Lab, I work on data-driven modelling of dynamical systems, where complex behaviour emerges from simple interacting components. I am particularly interested in developing methods to investigate and control emergent behaviour across physical, biological, and engineering domains, with a primary focus on thermoacoustic instability in combustion systems. Outside the lab, I spend a disproportionate amount of time watching films that I confidently recommend and only partially understand. I try to read beyond my comprehension and engage with culture at a distance safe enough to form strong opinions that no one asked for, while remaining comfortably unmoored from any actual social life. I also like to indulge in long, meandering conversations that exhibit neither coherence nor convergence. If you need to find me, I am usually at C-617, likely occupied with something of questionable value.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ashik-lal-krishna",
      },
      {
        label: "GitHub",
        url: "https://github.com/ashiklalkrishna?tab=repositories",
      },
    ],
  },

  // Dual Degree Students (Undergrad+Grad)
  {
    id: "neeraj-balachandar",
    name: "Neeraj Balachandar",
    role: "dual",
    photo: "IMG_0720.jpeg",
    photoPosition: "25% 55%",
    email: "neerajbalachandar@gmail.com",
    bio:
      "I am a junior year undergrad student in MechE with a minor in Robotics at IIT Hyderabad. Welcome to my portfolio webpage. Have a good time scrolling through!",
    links: [
      {
        label: "CV",
        url: "https://neerajbalachandar.github.io/uploads/resume.pdf",
      },
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=r2Zut8kAAAAJ&hl=en",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/neeraj-balachandar-4a2777261/",
      },
      { label: "Website", url: "https://neerajbalachandar.github.io/" },
      { label: "GitHub", url: "https://github.com/neerajbalachandar" },
    ],
  },

  // Graduate Students (M.Tech / MS)
  {
    id: "mandar-mane",
    name: "Mandar Mane",
    role: "ms",
    photo: "mandar.jpeg",
    email: "me24mtech12010@iith.ac.in",
    bio:
      "Hello! I’m Mandar, currently a second-year M.Tech (RA) student in Aerospace Engineering. My research focuses on unsteady aerodynamics and measurement techniques, with hands-on work in developing seeding system for flow visualization using Particle Image Velocimetry (PIV), along with experimental aerodynamics using conventional anemometry. I also have experience in UAV aeromodelling through student team projects during my undergraduate studies. Outside the lab, I enjoy reading mythological sci-fi novels, stargazing and researching astronomy-related paraphernalia, as well as keeping up with Formula 1. More recently, I’ve also been enjoying spending time at the gym.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/mandarmane44/",
      },
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=N87ueGMAAAAJ&hl=en",
      },
      { label: "GitHub", url: "https://github.com/mandarmane44" },
    ],
  },
  {
    id: "ravula-siri-reddy",
    name: "Ravula Siri Reddy",
    role: "ms",
    photo: "siri.jpeg",
    photoPosition: "50% 55%",
    email: "ee25mtech12014@iith.ac.in",
    bio:
      "I am Ravula Siri Reddy, pursuing my M.Tech in Power Electronics and Power Systems at IIT Hyderabad. Over the past year, I have been associated with the DysCo Lab, where I gained valuable research and practical experience. I bring strong technical expertise, leadership ability, and a collaborative mindset, ensuring tasks are completed with precision and efficiency. Beyond academics, I am passionate about traveling, music, and badminton.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ravula-siri-reddy-306302249/",
      },
    ],
  },
  {
    id: "akash-mavurapu",
    name: "Akash Mavurapu",
    role: "ms",
    photo: "akash.jpeg",
    email: "akashmavurapu@gmail.com",
    bio:
      "I have finished my B.Tech. in Electronics and Communication Engineering. My Mtech specialization is in Power Electronics and Power Systems. Currently working on Control system for Unsteady wind wall using FPGA. Previous projects are Custom Flight Controller for Unmanned Aerial and Ground Vehicles, Radio Transceivers, Signal amplifiers. Unmanned Aerial and Ground vehicles, Power Distribution and measurement board for cargo drones.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/mavurapu-akash-196589210/",
      },
    ],
  },
  {
    id: "akhila-shibu",
    name: "Akhila Shibu",
    role: "ms",
    photo: "Akhila_shibu.jpeg",
    email: "me26mtech02001@iith.ac.in",
    bio:
      "I am Akhila Shibu, an M.Tech (RA) student in Aerospace Engineering with hands-on experience in the design, modeling, and experimental analysis of structural systems. My work focuses on the intersection of structural design and aerodynamic experimentation, where engineered systems are modeled and validated through laboratory studies. I use engineering tools such as SolidWorks, CATIA V5, and Fusion 360 for CAD modeling and design. Beyond engineering, I write my thoughts into poems and enjoy playing chess.",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/akhila-shibu002/" },
    ],
  },
  {
    id: "satyadarshi-das",
    name: "Satyadarshi Das",
    role: "ms",
    photo: "SatyadarshiDas.jpg",
    photoPosition: "20% 25%",
    bio:
      "Hello! I'm Satyadarshi, currently pursuing an M.Tech in Aerospace Engineering at IIT Hyderabad. I completed my B. Tech in Mechanical Engineering, and my academic interests lie in aerothermodynamics and flight mechanics, particularly in understanding high-speed flows and flight dynamics. Outside the lab, you will usually find me playing football, checkmating opponents in chess, lifting weights, or playing FPS games.",
  },
  {
    id: "sanjai-v",
    name: "Sanjai V",
    role: "ms",
    photo: "sanjayV.jpg",
    bio:
      "Hello, I'm Sanjai, currently pursuing an M.Tech in Aerospace Engineering at IIT Hyderabad. I completed my B.Tech in Aerospace Engineering, and my academic interests lie in control systems, flight mechanics, and robotics, particularly in understanding the dynamics and control of complex mechanical and aerospace systems. I am interested in problems involving rigid body dynamics, autonomous systems, and the integration of perception and control for robotic and aerospace applications. In my free time, I enjoy watching TV shows, playing football, and closely following Formula 1.",
  },
  {
    id: "ren",
    name: "Ren Ross Ruby",
    role: "ms",
    photo: "ren_ross.jpeg",
    bio:
      "I’m Ren, currently focused on thermoacoustics, where I’m exploring the nonlinear dynamics involved in these complex systems. I’m still refining my domain of specialization, but I’m driven by a hands-on approach, always eager to tinker, experiment, and actively engage with the challenges that come my way.",
  },

  // Junior Research Fellows
  {
    id: "sai-japesh-rao-gopu",
    name: "Sai Japesh Rao Gopu",
    role: "jrf",
    photo: "Sai Japesh.jpeg",
    email: "japesh1410@gmail.com",
    bio:
      "Passionate aerospace engineer focused on the design and development of unconventional UAVs. My work centers on bridging the gap between theoretical aerospace engineering and practical, real-world applications.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/sai-japesh-rao-gopu-a48004247/",
      },
      { label: "GitHub", url: "https://github.com/saijapesh" },
      { label: "Portfolio", url: "https://saijapesh.com" },
    ],
  },
  {
    id: "vivek-yadav",
    name: "Vivek Yadav",
    role: "jrf",
    photo: "vivek.JPG",
    email: "em24mtech11002@iith.ac.in",
    bio:
      "I completed my B.Tech in Aerospace Engineering and am currently pursuing an M.Tech Techno-Entrepreneurship at IIT Hyderabad.",
  },

  // Project Staff
  {
    id: "m-madhusudhan-reddy",
    name: "Madhusudhan Reddy",
    role: "staff",
    photo: "Madhu Reddy.png",
    photoPosition: "65% 38%",
    bio:
      "I've completed my B.Tech in Electronics and Communication Engineering. Currently working as project assistant in Dysco Lab. I am working in Runway monitoring system project.",
  },
  {
    id: "kranthikiran",
    name: "Kranthikiran",
    role: "staff",
    photo: "KranthiKiran.jpg",
    bio:
      "I am Kranthikiran, a Mechanical Engineering graduate currently working as a Project Assistant in the Department of Mechanical and Aerospace Engineering at IIT Hyd, contributing to engineering projects and research activities.",
  },
  {
    id: "srikar",
    name: "Srikar",
    role: "staff",
    // photo: "Srikar.jpg", // add the file to public/images/people/, then uncomment
  },
  {
    id: "dhinesan-sk",
    name: "Dhinesan SK",
    role: "staff",
    photo: "Dhineshan SK.jpeg",
    bio:
      "Off the clock, I try mastering the fine art of sleep, embrace an interest-free lifestyle while keeping my hobbies undefined.",
  },
  {
    id: "kavin-suresh",
    name: "Kavin Suresh",
    role: "staff",
    // photo: "", // add the file to public/images/people/, then fill in
    // email: "",
    // bio: "",
  },

  // Project Interns
  
  // Alumni
  {
    id: "harishankar-m",
    name: "Harishankar M",
    role: "alumni",
    photo: "Harishankar M_pic.jpg",
    photoPosition: "60% 30%",
    positionAtDysCo: "Dual Degree, Electrical Engineering (2026)",
    nextPosition: "PhD student, University of California, Irvine",
    email: "ee21b25m100001@iith.ac.in",
    bio:
      "I am a Dual Degree student (BTech + MTech) in the Dysco Lab, where I explore the effects of topological variations in network dynamics. Outside the lab, I enjoy travelling, watching movies, and listening to music. I’m passionate about connecting scientific discovery with real-world impact and love collaborating with others to solve challenging problems.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/harishankar273/",
      },
    ],
  },
  {
    id: "nitish-kashyap",
    name: "Nitish Kashyap",
    role: "alumni",
    photo: "nitish.png",
    email: "nitish.kashyap@alumni.iith.ac.in",
    bio:
      "Building plasma propulsion systems for satellites and deep-space missions. The work revolves around turning research into working hardware – designing, simulating, and testing what could power the next generation of spacecraft. The larger aim is to push India forward in space propulsion and make deep-tech more accessible for real missions.",
  },
  {
    id: "yogita-dhadphale",
    name: "Yogita Dhadphale",
    role: "alumni",
    photo: "yogitaD.png",
    email: "yogita.dhadphale@prjt.mae.iith.ac.in",
    bio:
      "I am Yogita Dhadphale, a Junior Research Fellow with a background in software engineering and data analysis. I also enjoy outdoor activities and sports in my free time.",
  },
  {
    id: "akhin-p-ajay",
    name: "Akhin P Ajay",
    role: "alumni",
    photo: "akhin.jpeg",
    email: "akhinpajay9631@gmail.com",
    bio:
      "I am Akhin P Ajay, currently pursuing my M.Tech in Manufacturing and Automation at the College of Engineering Trivandrum, with a B.Tech in Mechanical Engineering (Production). I have one year of experience as a Project Associate at IIT Madras in Applied Mechanics, where I gained strong practical and analytical skills. My interests lie in design, manufacturing, and production, and I am proficient in tools such as SolidWorks, AutoCAD, Fusion 360, Siemens NX, Autodesk Inventor, and Creo Parametric. I also completed an internship in additive manufacturing at the Rocket Fabrication Facility (RFF), VSSC Trivandrum. I bring strong leadership, team management, and problem-solving abilities, along with a collaborative mindset, and enjoy traveling, playing badminton, and driving in my free time.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/akhin-p-ajay-2909a5185",
      },
    ],
  },
  {
    id: "mirzapur-naresh",
    name: "Mirzapur Naresh",
    role: "alumni",
    photo: "Mirzapur Naresh.jpg",
    bio:
      "I am MIRZAPUR NARESH, currently working as a Project Assistant in the Department of Mechanical and Aerospace Engineering at IIT Hyd, contributing to engineering projects and research activities.",
  },
  {
    id: "abhinav-tj",
    name: "Abhinav TJ",
    role: "alumni",
    photo: "AbhinavTJ.jpeg",
    photoPosition: "50% 35%",
    bio:
      "I am currently serving as a Project Assistant at IIT Hyderabad, where I am actively involved in the Windwall and FOD (Foreign Object Debris) projects. My role focuses on the end-to-end process of designing and fabrication. I hold a Diploma in Mechanical Engineering, which established my core expertise in manufacturing and mechanical systems. I am highly proficient in modern engineering design tools, including SolidWorks, Fusion 360, and AutoCAD, and I possess a strong working knowledge of CAM for manufacturing workflows. Beyond my technical expertise, I am a collaborative problem-solver who excels in team work. I am a DIY enthusiast dedicated to conceptualizing and building personal projects, constantly applying my fabrication skills to creative, hands-on challenges.",
  },
  {
    id: "manthan-suryvanshi",
    name: "Manthan Suryvanshi",
    role: "alumni",
    photo: "manthan.jpeg",
    positionAtDysCo: "M.Tech, Aerospace Engineering (2026)",
    email: "me24mtech11032@iith.ac.in",
    bio:
      "Hi! I’m Manthan, and I’m in my second year of M.Tech in Aerospace Engineering. I spend most of my time designing and modeling wind generator, diving into aerodynamics, and figuring out how to make propellers and fans perform better. When I’m not in the lab, you’ll find me playing cricket—it's one of my favorite pastimes! And if I’m not on the field, I’m probably roasting my favorite people somewhere.",
    links: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/manthan-suryvanshi/",
      },
    ],
  },
  {
    id: "v-naresh",
    name: "V Naresh",
    role: "alumni",
    photo: "V Naresh.jpeg",
    photoPosition: "35% 45%",
    bio:
      "Myself Naresh currently working as a Project Assistant in the Mechanical & Aerospace Department at IIT Hyderabad. I involved in supporting research & developing activities related to Electronics Embedded System, Instrumentation, Soldering works etc.",
  },
];

export const peopleGroups: {
  label: string;
  roles: Person["role"][];
  showTopic?: boolean;
  isAlumni?: boolean;
}[] = [
  { label: "Principal Investigator", roles: ["pi", "faculty"] },
  { label: "Research Scholars", roles: ["phd"], showTopic: true },
  {
    label: "Dual Degree Students",
    roles: ["dual"],
    showTopic: true,
  },
  { label: "Graduate Students", roles: ["ms"], showTopic: true },
  { label: "Junior Research Fellows", roles: ["jrf"], showTopic: true },
  { label: "Project Staff", roles: ["staff"], showTopic: true },
  { label: "Project Interns", roles: ["intern"], showTopic: true },
  { label: "Alumni", roles: ["alumni"], isAlumni: true },
];

export function peopleByRole(roles: Person["role"][]) {
  return people.filter((p) => roles.includes(p.role));
}

// ------------------------- PROJECTS -------------------------
// Images live in public/images/projects/ — each project should have a hero
// image (jpg/png/gif). They are listed on the site in the order used here.
// Please write for a reader outside the field: short sentences, and explain
// a technical term where it first appears.

export type ProjectImage = { src: string; caption?: string };

export type Project = {
  slug: string; // must be unique: it is the page address, #/project/<slug>
  title: string;
  summary: string; // one sentence, shown on the Research page
  image?: string; // main picture, a file name inside /images/projects/
  leadIds: string[]; // people[].id of the contacts
  description: string; // the project page; separate paragraphs with \n\n
  figures?: ProjectImage[]; // shown below the text
  videoUrl?: string; // YouTube or Google Drive link; embedded on the page
  links?: { label: string; url: string }[]; // publications
};

export const projects: Project[] = [
  {
    slug: "thermoacoustic-instabilities",
    title: "Thermoacoustic Instabilities in Combustion Systems",
    image: "thermoacoustic-flame.jpg",
    summary:
      "How large pressure oscillations develop in gas turbine and rocket combustors, and how to prevent them.",
    leadIds: ["tathagat-sarangi", "ashik-lal-krishna"],
    description:
      "In a gas turbine or rocket combustor, the flame and the sound waves inside the chamber affect each other. When the two reinforce each other, small pressure fluctuations grow into large periodic oscillations, known as limit-cycle oscillations. This is called thermoacoustic instability. It is a particular problem under lean fuel conditions, and it causes wear and even structural failure of the combustor.\n\nThe change from normal to unstable operation passes through an intermediate stage. As the fuel–air ratio is varied, low, irregular combustion noise first gives way to occasional bursts of periodic oscillation, and then to sustained oscillation. Our aim is to stop the system before it reaches that state.\n\nOne method we have developed, called active phase space confinement, couples a linear oscillator to the system. The oscillator adds damping while the pressure fluctuations are still small and irregular, which makes a jump to large oscillations less likely. We studied it first in a simplified mathematical model of a turbulent combustor, where it reduced the amplitude of the oscillations. We then tested it on a Rijke tube, a simple laboratory combustor, with a turbulent flame. There, acoustic perturbations applied at the right moments kept the system in its low-amplitude state.",
    figures: [
      { src: "thermoacoustic-tube.jpg", caption: "Flame inside the Rijke tube" },
      { src: "thermoacoustic-schematic.png", caption: "Experimental setup: the measured pressure is used to drive the acoustic actuator" },
      { src: "thermoacoustic-rig.png", caption: "The Rijke tube rig" },
    ],
    links: [
      {
        label: "Sarangi, T., Weng, Y., Ruby, R. R., and Unni, V. R. Optimized Control of Thermoacoustic Instability Through Active Phase Space Confinement. AIAA AVIATION 2026 Forum",
        url: "https://doi.org/10.2514/6.2026-4029",
      },
    ],
  },
  {
    // aeroelasticity project
    slug: "flow-structure-instabilities",
    title: "Control of Oscillatory Instabilities in Flow-Structure Interactions",
    image: "flutter.png",
    summary:
      "How airflow causes damaging vibrations in flexible structures such as wings and bridges, and how to suppress them.",
    leadIds: ["tathagat-sarangi", "ashik-lal-krishna"],
    description:
      "Air flowing past a flexible structure makes it deform. The deformation changes the airflow, and with it the forces on the structure. Above a critical flow speed this interaction can become unstable, and the structure begins to vibrate. Nonlinear effects limit the growth, so the vibration continues at a finite amplitude, known as a limit-cycle oscillation.\n\nSuch vibrations matter for aircraft wings, turbine blades and bridge decks, where they can cause structural damage and, in severe cases, failure.\n\nWe study the flow and the structure as one coupled system to find out how the vibrations start and grow, and use this to design controllers that suppress them. The figure below shows the measured strain with and without control at three airflow rates.",
    figures: [
      { src: "timeseries_pp_supe.png", caption: "Strain time series and phase portraits without and with control, at three airflow rates" },
    ],
    videoUrl: "https://drive.google.com/file/d/1SMrG4YI7imWAKbBAua6LeK2siMrRkBo_/view",
  },
  {
    slug: "wind-wall",
    title: "Wind Wall",
    image: "ww1.png",
    summary:
      "An array of 400 fans that produces unsteady winds for testing small unmanned aerial vehicles.",
    leadIds: ["misbah-tahir", "mandar-mane"],
    description:
      "The wind wall produces airflow that varies in space and time, so that micro and nano UAVs can be tested in the laboratory under the same disturbance as many times as needed.\n\nIt consists of 400 custom-designed electric ducted fans, each controlled separately, in a square grid of 2.4 m × 2.4 m. It is designed for wind speeds of up to 15 m/s in the open configuration, and about 50 m/s when the flow is converged to a 0.8 m × 0.8 m test section. A graphical interface is used to specify a wind profile and reproduce it.\n\nWe measure the flow with particle image velocimetry (PIV) and hot-wire anemometry to find how the fan settings determine the three-dimensional flow field. The next steps are to calibrate and validate the generated flows, and to connect the wind wall to the existing wind tunnel to study scaling effects and faster unsteady flows. The facility will be used to study the stability, aerodynamics and control of UAVs in unsteady wind.\n\nThe plots below show the measured flow velocity for periodic fan inputs at 0.1, 0.2 and 0.3 Hz, and the step response at three throttle settings.",
    figures: [
      { src: "ww2.jpg", caption: "Fan array with cameras set up for flow measurement" },
      { src: "ww3.png", caption: "Fan module on its frame" },
      { src: "ww4.png", caption: "Single ducted fan on its test stand" },
      { src: "ww5.png", caption: "Laser-sheet flow visualisation of the fan array" },
      { src: "ww6.png", caption: "Periodic forcing at 0.1, 0.2 and 0.3 Hz, 30–70% throttle" },
      { src: "ww7.png", caption: "Step response at 60, 70 and 80% throttle" },
    ],
    links: [
      { label: "Mane, M. R., Tahir, M., Sarangi, T., Chandrala, L. D., and Unni, V. R. System and Method for Generating Millimetre-Scale Gas-Filled Soap Bubbles. Indian Patent No. 597519, Indian Patent Office, Government of India, 2025", url: "https://www.linkedin.com/posts/dynamicsandcontrol-iithyderabad-patent-share-7496171866131324928-RlTV/" },
    ],
  },
  {
    slug: "learn-to-fly",
    title: "Learn to Fly",
    image: "LTF.png",
    summary:
      "A test rig for developing flight controllers on real hardware before free flight.",
    leadIds: ["yashwanth", "neeraj-balachandar"],
    description:
      "We build rigs on which a flight controller can be tested on real hardware before the vehicle flies freely. The main rig has five degrees of freedom. A counterweighted arm moves in roll, yaw and pitch, and a front section lets the mounted model move in yaw and pitch as well.\n\nWe use the rig to develop and test controllers for aerial vehicles, and to build models of their flight dynamics from measured data.",
  },
  {
    slug: "dynamics-optimal-control",
    title: "Dynamics and Optimal Control",
    image: "optimalctrl.png",
    summary: "Control methods for nonlinear systems, mainly aerial vehicles.",
    leadIds: ["yashwanth", "neeraj-balachandar"],
    description:
      "We develop controllers for nonlinear systems, mainly aerial vehicles, and test them with the hardware in the loop.\n\nWe use three main approaches. Sequential convex programming solves a difficult optimal control problem as a series of simpler convex ones. Koopman operator methods describe nonlinear dynamics with a linear model in a larger set of variables. Safe control keeps the system within specified limits.\n\nOne application is docking one drone to another, for which we use nonlinear model predictive control.",
    links: [
      {
        label: "Balachandar, N., Hari, S., and Unni, V. R. Nonlinear Model Predictive Control via Sequential Convex Programming for Drone-to-Drone Docking. IEEE/ASME AIM 2026",
        url: "https://doi.org/10.1109/AIM65483.2026.11658034",
      },
    ],
  },
  {
    slug: "computational-data-driven-fluid-mechanics",
    title: "Computational and Data-Driven Fluid Mechanics",
    image: "varflexi.png",
    summary:
      "Simulation of unsteady flows and flexible wings, with numerical solvers and with models learned from data.",
    leadIds: ["neeraj-balachandar", "yashwanth"],
    description:
      "We write numerical solvers for unsteady flows and for the flexible structures that move in them, and use machine learning to make the simulations faster.\n\nOur solver VarFlExI (Variable Fidelity Unsteady Flow – FEniCS Exchange Interface) computes how a flexible wing and the air around it affect each other. The flow is solved with a reformulated vortex particle method, which needs no volume mesh, using the FLOWUnsteady framework. The wing is modelled as a Reissner–Mindlin plate and solved with finite elements in FEniCS. The two solvers exchange loads and displacements in a way that conserves virtual work, even though their surface meshes do not match. We have validated the solver against water-tunnel experiments, and studied how its results depend on the flow conditions, the structural properties and the coupling parameters.\n\nWe are also training neural operators to speed up vortex particle methods. One of them, a physics-informed Fourier neural operator, computes the velocity field from the vortex particles.",
    links: [
      {
        label: "Balachandar, N., Padmaprabhan, A., and Unni, V. R. An Aeroelastic Solver Integrating Reformulated-Vortex-Particle and Finite-Element Methods across Non-Conforming Interfaces. arXiv:2609.05243, 2026",
        url: "https://arxiv.org/abs/2609.05243",
      },
    ],
  },
  {
    slug: "network-of-oscillators",
    title: "Network of Oscillators",
    image: "networks.png",
    summary:
      "How connected systems behave as a group, and how to build simple network models from measured data.",
    leadIds: ["harishankar-m", "yashwanth"],
    description:
      "We study how a group of connected units behaves as a whole and how this depends on the way they are connected. We also model attacks on cyber-physical systems, using the Laplacian matrix of the network.\n\nA second line of work builds network models directly from measurements. Real systems have many variables, and the data are often noisy and do not cover every operating condition. We divide the variables into subsystems, and use clustering (for example K-means) to sort the measurements of each subsystem into a small number of operating states. The transitions between these states give a Markov graph, which records the probability of moving from one state to another. Because each state groups many nearby measurements, the model is robust to noise. It can be used to compare operating conditions and to generate synthetic time series. This work has been funded by Hyundai Motor India Engineering Pvt. Ltd.",
  },
  {
    slug: "fod",
    title: "Foreign Object Debris (FOD) Detection",
    image: "FOD Poster.pptx.png",
    summary: "A vehicle-mounted camera system that finds debris on runways.",
    leadIds: ["akhila-shibu", "m-madhusudhan-reddy"],
    description:
      "Loose objects on a runway can damage aircraft engines and disrupt flights. Today they are found mainly by ground staff inspecting the runway by eye, which takes much labour and depends on the inspector.\n\nWe have developed a system that scans the runway automatically and detects debris as small as 5 mm. An inspection vehicle carries an array of cameras on a telescopic arm, and tensioned ropes damp the vibration to keep the images stable. Each unit combines a Raspberry Pi 5 with a wide-angle camera. A detection model based on YOLOv8n, chosen because it detects small objects in real time, finds, tracks and counts debris in the images from all the cameras. When it finds debris, the system raises an alert and makes a high-resolution recording for checking.\n\nThe vehicle can inspect at 20 to 30 km/h, much faster than manual inspection. We carry out this work together with team members from the Air Force Academy.",
    figures: [
      { src: "fod2.jpg", caption: "Imaging unit on its mount" },
      { src: "fod3.jpg", caption: "Inside the imaging unit: Raspberry Pi and camera board" },
      { src: "fod4.jpg", caption: "Debris detected on runway images" },
    ],
  },
  {
    slug: "vyom",
    title: "VYOM",
    image: "vyom.png",
    summary:
      "A biomedical start-up that measures muscle activity and movement to guide exercise and rehabilitation.",
    leadIds: ["ashik-lal-krishna"],
    description:
      "Vyom is a biomedical start-up that measures how the body moves. It combines muscle activity (EMG), limb motion from inertial sensors, and other physiological signals to describe the body during movement in real time.\n\nThe aim is to adapt exercise and rehabilitation to each person. Reinforcement learning will be used to adjust the intensity, form and progression of the exercises, to reduce the risk of injury and improve the outcome.\n\nWe also study ECG signals, looking for small changes that appear before a medical event.",
    figures: [{ src: "vyom2.png", caption: "Design of the V-Band prototype" }],
  },
];

// Two projects used to share the address #/project/Instabilities; links to it
// that are already in circulation open the first of them.
export function findProject(slug: string): Project | undefined {
  const wanted = slug === "Instabilities" ? "thermoacoustic-instabilities" : slug;
  return projects.find((p) => p.slug === wanted);
}

// ------------------------- PUBLICATIONS -------------------------
export type Pub = {
  title: string;
  authors: string; // comma-separated; put * after anyone on the People page
  venue: string; // for a draft: the intended journal
  year: number;
  month?: string; // full name, e.g. "January"
  note?: string; // e.g. "(Accepted)"
  inPreparation?: boolean; // true for a draft; listed separately at the end
  links?: { label: string; url: string }[]; // the first link is also used on the title
};

// Published entries were checked against Crossref / arXiv in December 2026.
export const publications: Pub[] = [
  {
    title: "Deriving early warning signals for turbulent thermoacoustic systems using principal component analysis",
    authors: "Yue Weng, Yihong Zhu, Vishnu R. Unni*, R. I. Sujith, Abhishek Saha",
    venue: "arXiv:2612.17762",
    year: 2026,
    month: "December",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2612.17762" }],
  },
  {
    title: "An Aeroelastic Solver Integrating Reformulated-Vortex-Particle and Finite-Element Methods across Non-Conforming Interfaces",
    authors: "Neeraj Balachandar*, A. Padmaprabhan, Vishnu R. Unni*",
    venue: "arXiv:2609.05243",
    year: 2026,
    month: "September",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.05243" }],
  },
  {
    title: "Nonlinear Model Predictive Control via Sequential Convex Programming for Drone-to-Drone Docking",
    authors: "Neeraj Balachandar*, Shriram Hari, Vishnu R. Unni*",
    venue: "IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM), Genova, Italy",
    year: 2026,
    month: "July",
    links: [{ label: "DOI", url: "https://doi.org/10.1109/AIM65483.2026.11658034" }],
  },
  {
    title: "Optimized Control of Thermoacoustic Instability Through Active Phase Space Confinement",
    authors: "Tathagat Sarangi*, Yue Weng, Ren R. Ruby*, Vishnu R. Unni*",
    venue: "AIAA AVIATION 2026 Forum, San Diego, CA",
    year: 2026,
    month: "June",
    links: [{ label: "DOI", url: "https://doi.org/10.2514/6.2026-4029" }],
  },
  {
    title: "Physics Informed Fourier Neural Operator to Map Reformulated Vortex Particle Field to Eulerian Velocity Field",
    authors: "Neeraj Balachandar*, Yashwanth M.*, Vishnu R. Unni*",
    venue: "International Symposium on Turbulence and Shear Flow Phenomena (TSFP14), Heidelberg, Germany",
    year: 2026,
    note: "(Accepted for presentation)",
  },
  {
    title: "Recurrence condensation during critical transitions in complex systems",
    authors: "Manaswini Jella, Induja Pavithran, Vishnu R. Unni*, Norbert Marwan, Jürgen Kurths, R. I. Sujith",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science, 35(8), 083107",
    year: 2025,
    month: "August",
    links: [{ label: "DOI", url: "https://doi.org/10.1063/5.0267157" }],
  },
  {
    title: "The circular movement of synchronous extreme precipitation preceding Kerala floods in 2018 and 2019",
    authors: "Praveenkumar Venkatesan, Gaurav Chopra, Rewanth Ravindran, Shraddha Gupta, Vishnu R. Unni*, Norbert Marwan, Jürgen Kurths, R. I. Sujith",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science, 35(5), 053115",
    year: 2025,
    month: "May",
    links: [{ label: "DOI", url: "https://doi.org/10.1063/5.0246909" }],
  },
  {
    title: "Actuator System for Directional Manoeuvre of a Flapping Wing Aerial Vehicle",
    authors: "Neeraj Balachandar*, Yashwanth M.*, Akash M., Mahathi Kesavan, Vishnu R. Unni*",
    venue: "AIAA SCITECH 2025 Forum, Orlando, FL",
    year: 2025,
    month: "January",
    links: [{ label: "DOI", url: "https://doi.org/10.2514/6.2025-1461" }],
  },
  {
    title: "System and Method for Generating Millimetre-Scale Gas-Filled Soap Bubbles",
    authors: "M. R. Mane*, M. Tahir*, T. Sarangi*, L. D. Chandrala, V. R. Unni*",
    venue: "Indian Patent No. 597519, Indian Patent Office, Government of India",
    year: 2025,
    links: [{ label: "Announcement", url: "https://www.linkedin.com/posts/dynamicsandcontrol-iithyderabad-patent-share-7496171866131324928-RlTV/" }],
  },
  {
    title: "Community structure of tropics emerging from spatio-temporal variations in the Intertropical Convergence Zone dynamics",
    authors: "Gaurav Chopra, Vishnu R. Unni*, Praveenkumar Venkatesan, Sara M. Vallejo-Bernal, Norbert Marwan, Jürgen Kurths, R. I. Sujith",
    venue: "Scientific Reports, 14, 24463",
    year: 2024,
    month: "October",
    links: [{ label: "DOI", url: "https://doi.org/10.1038/s41598-024-73872-0" }],
  },
  {
    title: "Assessing Local Statistics of a Premixed Turbulent Bunsen Flame",
    authors: "Yue Weng, Aditya Potnis, Vishnu R. Unni*, Abhishek Saha",
    venue: "AIAA Journal, 62(9), 3305–3313",
    year: 2024,
    month: "September",
    links: [{ label: "DOI", url: "https://doi.org/10.2514/1.J063916" }],
  },
  {
    title: "Local statistics in a premixed turbulent Bunsen flame",
    authors: "Yue Weng, Aditya Potnis, Vishnu R. Unni*, Abhishek Saha",
    venue: "AIAA AVIATION 2023 Forum",
    year: 2023,
    month: "June",
    links: [{ label: "DOI", url: "https://doi.org/10.2514/6.2023-3463" }],
  },
  {
    title: "Transition to Limit-Cycle Oscillation in Fluid-Structure Interactions: Mutual Correlations and Causal Dependencies",
    authors: "Sombuddha Bagchi, Vishnu R. Unni*, Abhishek Saha",
    venue: "AIAA Journal, 61(4), 1475–1484",
    year: 2023,
    month: "April",
    links: [{ label: "DOI", url: "https://doi.org/10.2514/1.J062082" }],
  },
  {
    title: "Synchronization-based model for turbulent thermoacoustic systems",
    authors: "Yue Weng, Vishnu R. Unni*, R. I. Sujith, Abhishek Saha",
    venue: "Nonlinear Dynamics, 111, 12113–12126",
    year: 2023,
    month: "March",
    links: [{ label: "DOI", url: "https://doi.org/10.1007/s11071-023-08368-z" }],
  },
  {
    title: "Inhibiting the onset of thermoacoustic instability through targeted control of critical regions",
    authors: "Manikandan Raghunathan, Nitin Babu George, Vishnu R. Unni*, Jürgen Kurths, Elena Surovyatkina, R. I. Sujith",
    venue: "International Journal of Spray and Combustion Dynamics, 15(1), 3–15",
    year: 2023,
    month: "February",
    links: [{ label: "DOI", url: "https://doi.org/10.1177/17568277221149507" }],
  },
  {
    title: "Study of interaction and complete merging of binary cyclones using complex networks",
    authors: "Somnath De, Shraddha Gupta, Vishnu R. Unni*, Rewanth Ravindran, Praveen Kasthuri, Norbert Marwan, Jürgen Kurths, R. I. Sujith",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science, 33(1), 013129",
    year: 2023,
    month: "January",
    links: [{ label: "DOI", url: "https://doi.org/10.1063/5.0101714" }],
  },
  {
    title: "Preventing a global transition to thermoacoustic instability by targeting local dynamics",
    authors: "Nitin Babu George, Manikandan Raghunathan, Vishnu R. Unni*, R. I. Sujith, Jürgen Kurths, Elena Surovyatkina",
    venue: "Scientific Reports, 12, 9305",
    year: 2022,
    month: "June",
    links: [{ label: "DOI", url: "https://doi.org/10.1038/s41598-022-12951-6" }],
  },
  {
    title: "Seeds of phase transition to thermoacoustic instability",
    authors: "M. Raghunathan, N. B. George, V. R. Unni*, R. I. Sujith, J. Kurths, E. Surovyatkina",
    venue: "New Journal of Physics, 24, 063008",
    year: 2022,
    month: "June",
    links: [{ label: "DOI", url: "https://doi.org/10.1088/1367-2630/ac71bb" }],
  },
  {
    title: "Neural ODE to model and prognose thermoacoustic instability",
    authors: "Jayesh M. Dhadphale, Vishnu R. Unni*, Abhishek Saha, R. I. Sujith",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science, 32(1), 013131",
    year: 2022,
    month: "January",
    links: [{ label: "DOI", url: "https://doi.org/10.1063/5.0064215" }],
  },
  {
    title: "Application of weighted correlation network towards predicting onset of aeroelastic instability",
    authors: "Sombuddha Bagchi, Vishnu R. Unni*, Abhishek Saha",
    venue: "AIAA SCITECH 2022 Forum",
    year: 2022,
    month: "January",
    links: [{ label: "DOI", url: "https://doi.org/10.2514/6.2022-0353" }],
  },
  {
    title: "On development of hardware-in-the-loop flight control strategies for aerial vehicles",
    authors: "Yashwanth M.*, Neeraj Balachandar*, Dhinesan S. K.*, Akhin P. Ajay*, Vishnu R. Unni*",
    venue: "IEEE Transactions on Robotics",
    year: 2026,
    inPreparation: true,
  },
  {
    title: "Koopman operator based system identification of nonlinear FSI system",
    authors: "Yashwanth M.*, Tathagat Sarangi*, Ashik Lal Krishna*",
    venue: "Chaos",
    year: 2026,
    inPreparation: true,
  },
  {
    title: "Achieving wavefront control without full wavefront information",
    authors: "Yashwanth M.*, Harishankar M.*, Nithyanandan Kanagaraj, Vishnu R. Unni*",
    venue: "Scientific Reports",
    year: 2026,
    inPreparation: true,
  },
  {
    title: "Neural Operator Accelerated Nonlocal Kernel Interactions in Vortex Particle Methods",
    authors: "Neeraj Balachandar*, Yashwanth M.*, Vishnu R. Unni*",
    venue: "Physics of Fluids",
    year: 2026,
    inPreparation: true,
  },
];

// ------------------------- SCHEDULE -------------------------
export type Colloquium = {
  date: string; // YYYY-MM-DD (India time)
  start: string; // 24-hour clock, India time, e.g. "16:00"
  end: string; // e.g. "17:00"
  presenter: string;
  affiliation?: string;
  title: string;
  location: string;
};

// Optional. The embedded lab calendar already lists every event, so entries
// are needed here only for talks that deserve a row of their own on the
// Schedule page. Upcoming and past talks are separated automatically.
export const colloquia: Colloquium[] = [
  // {
  //   date: "2027-01-15",
  //   start: "16:00",
  //   end: "17:00",
  //   presenter: "Speaker Name",
  //   affiliation: "DysCo Lab, IIT Hyderabad",
  //   title: "Title of the talk",
  //   location: "Room number",
  // },
];

// ------------------------- HOME-PAGE SLIDER -------------------------
// Image files live in public/images/slides/. Filenames are URL-relative; the
// build will serve them from the same base as the page. "lab pic.JPG" keeps
// its original filename from the upstream DysCo-lab GitHub repo (space and
// all — the browser will encode it automatically).
export const sliderSlides: { src: string; caption: string }[] = [
  { src: "images/slides/lab_group.jpeg", caption: "Members of the DysCo Lab" },
  { src: "images/slides/lab pic.JPG", caption: "Lab group dinner at a restaurant in Hyderabad" },
  { src: "images/slides/colloquium9.jpeg", caption: "Weekly colloquium, 10 May 2026" },
  { src: "images/slides/cleaning.jpeg", caption: "Lab cleaning session" },
  { src: "images/slides/russian_prof.jpg", caption: "With an invited guest" },
];

// ------------------------- NEWS -------------------------
export type NewsItem = {
  date: string; // YYYY-MM-DD
  text: string;
  url?: string;
};
// Any order: the home page sorts by date, newest first.
export const news: NewsItem[] = [
  {
    date: "2026-12-08",
    text: "The lab hosted Prof. Daisuke Sasaki of Osaka Metropolitan University, Japan, who works on computational fluid dynamics and aerodynamic design optimisation.",
    url: "https://www.linkedin.com/posts/dysco-lab_dynamics-and-control-dysco-lab-was-pleased-activity-7536052645669707776-uVO7",
  },
  {
    date: "2026-12-02",
    text: "Lab members presented their work to the visiting DWIH Innovate delegation, organised by the DAAD and DWIH New Delhi with the iTIC Incubator at IITH.",
    url: "https://www.linkedin.com/posts/dysco-lab_dwih-innovate-activity-7533887331351654400-aPX6",
  },
  {
    date: "2026-08-20",
    text: "Indian Patent No. 597519 granted for a system that generates millimetre-scale gas-filled soap bubbles, used as tracers in large-scale flow visualization. Congratulations to Mandar, Misbah, Tathagat, Lakshmana Chandrala and Vishnu R. Unni.",
    url: "https://www.linkedin.com/posts/dysco-lab_dynamicsandcontrol-iithyderabad-patent-activity-7496171867704147968-9Cd9",
  },
  {
    date: "2026-07-19",
    text: "Congratulations to Aryam Sharma, Harishankar M., Sai Japesh Rao Gopu, Manthan Suryvanshi and Vivek Yadav on completing their postgraduate degrees.",
    url: "https://www.linkedin.com/posts/dysco-lab_graduation-mtech-dualdegree-activity-7484536867233619968-eH2b",
  },
  {
    date: "2026-09-04",
    text: "New preprint: Neeraj, Padmaprabhan and Vishnu R. Unni present VarFlExI, an aeroelastic solver that couples vortex particle and finite element methods.",
    url: "https://arxiv.org/abs/2609.05243",
  },
  {
    date: "2026-07-07",
    text: "Paper on drone-to-drone docking by Neeraj, Shriram and Vishnu R. Unni in the proceedings of IEEE/ASME AIM 2026, Genova, Italy.",
    url: "https://doi.org/10.1109/AIM65483.2026.11658034",
  },
  {
    date: "2026-06-04",
    text: "Paper on controlling thermoacoustic instability by Tathagat, Yue Weng, Ren and Vishnu R. Unni at the AIAA AVIATION 2026 Forum, San Diego.",
    url: "https://doi.org/10.2514/6.2026-4029",
  },
  {
    date: "2026-04-01",
    text: "Neeraj Balachandar received the Najafi Singh Undergraduate Research Excellence Award for contributions advancing Computational Methods, Scientific Machine Learning, and the Control of Dynamical Systems.",
  },
  {
    date: "2026-01-01",
    text: "Best wishes to Harishankar M., who has joined the PhD program at the University of California, Irvine under Prof. Fabio Pasqualetti.",
  },
  {
    date: "2026-01-01",
    text: "Best wishes to Aryam Sharma, who has joined the PhD program at the University of California, San Diego under Prof. Sutanu Sarkar.",
  },
  {
    date: "2025-08-30",
    text: "Three papers from DysCo Lab, on drone docking, learn to fly, and sky hooking and rendezvous, were accepted for presentation at the AIAA Sci-Tech in Orlando, FL. Congrats to Yashwanth, Neeraj and Harishankar for their contributions.",
  },
  {
    date: "2025-03-01",
    text: "Neeraj, Kevin, Shriram and Padmaprabhan won 2nd place in the Swarm Rescue Challenge conducted by ENSTA Ecole Polytechnique de Paris in collaboration with DRDO.",
  },
  {
    date: "2025-05-20",
    text: "Our students Tathagat and Aryam presented three papers on thermoacoustics at the ICSV31 conference, held in South Korea in 2025.",
  },
  {
    date: "2025-08-01",
    text: "Dr. Vishnu R. Unni has been appointed faculty-in-charge of the incubation centre for start-ups in IIT Hyderabad.",
  },
];