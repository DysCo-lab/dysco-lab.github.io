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
  imageSrc: "images/dysco_logo.png",
  // Recommended size: at least 200 px tall for crisp display; SVG preferred.
};

export const lab = {
  shortName: "DysCo Lab",
  longName: "Dynamics and Control Lab",
  department: "Department of Mechanical and Aerospace Engineering",
  institution: "IIT Hyderabad",
  institutionShort: "IITH",
  address: [
    "Dynamics and Control (DysCo) Lab",
    "Dept. of Mechanical and Aerospace Engineering",
    "Indian Institute of Technology Hyderabad",
    "Kandi, Sangareddy, Telangana 502284, India",
  ],
  room: "MAE Block, IIT Hyderabad",
  email: "dysco-lab@gmail.com",
  piEmail: "vishnu.runni@mae.iith.ac.in",
  phone: "9677140931",
  mailingList: "dysco-lab@googlegroups.com", // Google Group for reminders
  mailingListSignup: "https://groups.google.com/forum/#!forum/dysco-lab/join",
  github: "https://github.com/DysCo-lab",
  labCalendarUrl:
    "https://calendar.google.com/calendar/embed?src=en.indian%23holiday%40group.v.calendar.google.com&ctz=Asia%2FKolkata",
  // Replace with DysCo lab calendar public iCal URL / embed src.
  labCalendarICal: "#",
  // PI's free/busy calendar (embed with showTitle=0&showNav=0&showDate=0&mode=WEEK etc.
  // Google only exposes free/busy when the calendar is shared as "See only free/busy (hide details)".)
  piCalendarUrl:
    "https://calendar.google.com/calendar/embed?mode=WEEK&showTitle=0&showNav=1&showDate=1&showPrint=0&showTabs=0&showCalendars=0&height=400&src=en.indian%23holiday%40group.v.calendar.google.com&ctz=Asia%2FKolkata",
  // Google Sheet published as HTML (File → Share → Publish to web → Embed).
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

export function getProfileUrl(person: Person): string | undefined {
  const website =
    person.website ??
    person.links?.find((link) => /website|portfolio|personal site/i.test(link.label))
      ?.url;
  return website ?? person.links?.find((link) => /linkedin/i.test(link.label))?.url;
}

export const people: Person[] = [
  // Faculty / PI
  {
    id: "vishnu-unni",
    name: "Vishnu Rajasekharan Unni",
    role: "pi",
    roleLabel: "Faculty",
    photo: "Vishnu Photo.jpg",
    email: lab.piEmail,
    website: "http://www.vishnurunni.com",
    topic:
      "Principal Investigator, Assistant Professor of Mechanical and Aerospace Engineering",
    bio:
      "Ph.D. in Department of Aerospace Engineering, Indian Institute of Technology Madras, India, 2013 - 2017. Dual Degree (B.Tech & M.Tech) in Aerospace Engineering, Indian Institute of Technology, Madras, India, 2007 - 2012.",
    links: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.co.in/citations?user=xCwczkYAAAAJ&hl=en",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/vishnu-r-unni-318b0b20/",
      },
      { label: "Website", url: "http://www.vishnurunni.com" },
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
        url: "https://www.linkedin.com/in/tathagat-sarangi-8125b514a/?originalSubdomain=in",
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
      { label: "CV", url: "https://yashwanthprofile.github.io/cv.html" },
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
      "My work at the DySCo Lab lies at the intersection of experimental aerodynamics and flight dynamics, with a particular focus on micro and nano UAV control and stability. Outside the lab, I enjoy reading novels.",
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
    links: [
      { label: "Facebook", url: "https://www.facebook.com/share/173bRkBYxB/" },
    ],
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
        url: "https://www.linkedin.com/in/mandarmane44/?originalSubdomain=in",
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
    email: "ee25mtech12014@iith.ac.in",
    bio:
      "I am Ravula Siri Reddy, pursuing my M.Tech in Power Electronics and Power Systems at IIT Hyderabad. Over the past year, I have been associated with the DySCo Lab, where I gained valuable research and practical experience. I bring strong technical expertise, leadership ability, and a collaborative mindset, ensuring tasks are completed with precision and efficiency. Beyond academics, I am passionate about traveling, music, and badminton.",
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
      { label: "Portfolio", url: "https://www.saijapesh.com" },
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

  // Project Staffs
  {
    id: "m-madhusudhan-reddy",
    name: "Madhusudhan Reddy",
    role: "staff",
    photo: "Madhu Reddy.png",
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
    id: "ren",
    name: "Ren Ross Ruby",
    role: "staff",
    photo: "ren_ross.jpeg",
    bio: "I am ren.",
  },
  {
    id: "srikar",
    name: "Srikar",
    role: "staff",
    photo: "Srikar.jpg",
    bio:
      "",
  },
  {
    id: "dhinesan-sk",
    name: "Dhinesan SK",
    role: "staff",
    photo: "Dhinesan SK.jpeg",
    bio:
      "Off the clock, I try mastering the fine art of sleep, embrace an interest-free lifestyle while keeping my hobbies undefined.",
  },

  // Project Interns
  
  // Alumni
  {
    id: "harishankar-m",
    name: "Harishankar M",
    role: "alumni",
    photo: "Harishankar M_pic.jpg",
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
        url: "http://linkedin.com/in/akhin-p-ajay-2909a5185",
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
    bio:
      "I am currently serving as a Project Assistant at IIT Hyderabad, where I am actively involved in the Windwall and FOD (Foreign Object Debris) projects. My role focuses on the end-to-end process of designing and fabrication. I hold a Diploma in Mechanical Engineering, which established my core expertise in manufacturing and mechanical systems. I am highly proficient in modern engineering design tools, including SolidWorks, Fusion 360, and AutoCAD, and I possess a strong working knowledge of CAM for manufacturing workflows. Beyond my technical expertise, I am a collaborative problem-solver who excels in team work. I am a DIY enthusiast dedicated to conceptualizing and building personal projects, constantly applying my fabrication skills to creative, hands-on challenges.",
  },
  {
    id: "manthan-suryvanshi",
    name: "Manthan Suryvanshi",
    role: "alumni",
    photo: "manthan.jpeg",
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
    id: "hardik-sanghavi",
    name: "Hardik Sanghavi",
    role: "alumni",
    photo: "hardik.jpeg",
    bio:
      "I’m Hardik Vaibhav Sanghavi from Mumbai, currently pursuing my undergraduate studies at Hindustan Institute of Technology and Science. I’m presently working as an intern at Dysco, IIT Hyderabad, where my project focuses on developing an inertial acceleration system for drones. I’m driven by the process of turning ideas into tangible solutions and finding meaning in the details that make them work.",
  },
  {
    id: "v-naresh",
    name: "V Naresh",
    role: "alumni",
    photo: "V Naresh.jpeg",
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
    label: "Dual Degree Students (Undergrad+Grad)",
    roles: ["dual"],
    showTopic: true,
  },
  { label: "Graduate Students", roles: ["ms"], showTopic: true },
  { label: "Junior Research Fellow", roles: ["jrf"], showTopic: true },
  { label: "Project Staffs", roles: ["staff"], showTopic: true },
  { label: "Project Intern", roles: ["intern"], showTopic: true },
  { label: "Alumni", roles: ["alumni"], isAlumni: true },
];

export function peopleByRole(roles: Person["role"][]) {
  return people.filter((p) => roles.includes(p.role));
}



// ------------------------- PROJECTS -------------------------
// Images live in public/images/projects/ — each project should have a hero
// image (jpg/png/gif). Project detail pages are keyed by `slug`; the
// `longDescription` and remaining fields will be filled in when the
// per-project details are provided.

export type Project = {
  slug: string;
  title: string;
  shortTitle?: string;
  summary: string;
  image: string; // filename inside /images/projects/
  gallery?: string[]; // additional slides for the project page
  methodology?: string;
  methodologyImages?: string[];
  videoUrl?: string;
  videoTitle?: string;
  results?: string;
  resultsImages?: string[];
  leadIds?: string[]; // people in charge of the project
  leadId?: string; // legacy single-lead field kept for compatibility
  memberIds?: string[]; // optional legacy field; not displayed on project pages
  longDescription: string; // can contain multiple paragraphs (use \n\n)
  links?: { label: string; url: string }[];
  active?: boolean;
};

export const projects: Project[] = [
  {
    // aeroelasticity project
    slug: "Instabilities",
    title: "Thermoacoustic Instabilities in Combustion Systems",
    image: "",
    summary:
      "Developing control strategies that prevent structural failure in advanced combustion systems by managing the transition from safe operation to harmful pressure oscillations",
    leadIds: ["tathagat-sarangi", "ashik-lal-krishna"],
    longDescription: "Confined combustion systems, such as rocket engines and gas turbine engines, operating under lean fuel conditions, develop self-sustaining, high-amplitude pressure oscillations due to positive feedback between the acoustic field and the heat release rate of the flame. The system transitions from low-amplitude aperiodic oscillations, known as combustion noise, to high-amplitude periodic oscillations, known as limit-cycle oscillations (LCO), as we change system parameters such as the fuel-to-air mixture equivalence ratio. This transition occurs through a state of intermittency, characterised by randomly distributed bursts of high-amplitude periodic oscillations interspersed with low-amplitude aperiodic oscillations. The dynamical regime of limit cycle oscillation is known as thermoacoustic instability, as the sustained high-amplitude periodic oscillation contributes to wear and tear and even structural failure of the combustor. For the reliable operation of the combustor, it is necessary to develop control strategies to mitigate instability and restrict the system dynamics from reaching instability.",
    links: [
      { label: "Optimized Control of Thermoacoustic Instability Through Active Phase Space Confinement", url: "https://arc.aiaa.org/doi/abs/10.2514/6.2026-4029" },
      // { label: "Project code", url: "https://github.com/DysCo-lab" },
    ],
  },
  {
    slug: "learn-to-fly",
    title: "Learn to Fly",
    image: "LTF.png",
    summary:
      "Experimental platforms and data-driven methods for flight dynamics and control validation.",
    leadIds: ["yashwanth", "neeraj-balachandar"],
    longDescription: "",
    links: [
      { label: "Project paper", url: "https://example.com/learn-to-fly-paper" },
      { label: "Project code", url: "https://github.com/DysCo-lab" },
      { label: "Project video", url: "https://www.youtube.com/" },
    ],
  },

  {
    slug: "wind-wall",
    title: "Wind Wall",
    shortTitle: "Wind Wall",
    image: "ww1.png",
    summary:
      "An unsteady wind generator for simulating flight-relevant flow conditions for unmanned aerial vehicles.",
    gallery: [
      "ww2.jpg",
      "ww3.png",
      "ww4.png",
      "ww5.png",
    ],
    methodology:
      "The system consists of 400 individually controllable custom-designed Electric Ducted Fans (EDFs), arranged in a square grid covering an area of  2.4 m × 2.4 m. The facility is designed to generate wind speeds of up to 15 m/s in the open configuration and approximately 50 m/s when the flow is converged to a 0.8 m * 0.8 m test section.  The fan array is first characterised through experimental measurements such as Particle Image Velocimetry (PIV) and Hot-wire Anemometry (HWA) to establish the relationship between individual fan operating conditions and the resulting three-dimensional flow field. The generated flows will further be experimentally calibrated and validated, followed by integration with the existing wind-tunnel facility to study scaling effects and higher-speed unsteady flows. A dedicated GUI provides an interface for specifying and reproducing desired wind conditions for UAV testing.",
    methodologyImages: ["ww2.jpg", "ww3.png", "ww4.png", "ww5.png"],
    videoUrl: "",
    videoTitle: "Wind Wall overview",
    results:
      "The facility enables repeatable testing of UAV stability, aerodynamic response, and control under controlled disturbance fields. Results can be added here to describe observed behavior, performance trends, and validation data.",
    resultsImages: ["ww6.png","ww7.png"],
    leadIds: ["misbah-tahir", "mandar-mane"],
    memberIds: [
      "misbah-tahir",
      "mandar-mane",
      "manthan-suryvanshi",
      "akash-mavurapu",
      "ravula-siri-reddy",
      "akhila-shibu",
      "nitish-kashyap",
      "mirzapur-naresh",
      "m-madhusudhan-reddy",
      "kranthikiran",
      "abhinav-tj",
    ],
    longDescription:
      "The project aims to develop an Unsteady Wind Generator for producing controlled, spatially non-uniform, and time-varying airflow fields for flight-relevant disturbance testing of micro and nano UAVs. Using an array of 400 individually controlled fans, the system can generate prescribed wind profiles with controlled spatial and temporal characteristics, enabling repeatable simulation of complex atmospheric disturbances in a laboratory environment. The objective is to characterize the flow generated by the fan array, develop computational and control methodologies for mapping desired wind conditions to fan operating inputs, and provide a user interface for specifying and reproducing wind profiles. The facility will ultimately enable systematic investigation of UAV stability, aerodynamics, maneuverability, and control under controlled unsteady flow conditions, while providing a basis for the development and scaling of larger unsteady wind-generation facilities.",
    links: [
      // { label: "Project paper", url: "https://example.com/wind-wall-paper" },
      { label: "Mane, M. R., Tahir, M., Sarangi, T., Chandrala, L. D., and Unni, V. R. System and Method for Generating Millimetre-Scale Gas-Filled Soap Bubbles. Indian Patent No. 597519, Indian Patent Office, Government of India, 2025", url: "https://www.linkedin.com/posts/dynamicsandcontrol-iithyderabad-patent-share-7496171866131324928-RlTV/" },
      // { label: "Project video", url: "https://drive.google.com/file/d/1Y8FSQRGFtqzWIFlZASYlGWP88jkusxk-/view/" }
      // { label: "Project video", url: "youtube.com" },
    ],
  },



  {
    slug: "computational-data-driven-fluid-mechanics",
    title: "Computational and Data Driven Fluid Mechanics",
    image: "varflexi.png",
    summary:
      "Scientific machine learning, flow reconstruction, and reduced-order modeling for fluid dynamics.",
    leadIds: ["neeraj-balachandar", "yashwanth"],
    longDescription: "",
    links: [
      { label: "Project paper", url: "https://example.com/cfdm-paper" },
      { label: "Project code", url: "https://github.com/DysCo-lab" },
    ],
  },

  {
    // aeroelasticity project
    slug: "Instabilities",
    title: "Control of Oscillatory Instabilities in Flow-Structure Interactions",
    image: "flutter.png",
    summary:
      "We use nonlinear dynamics and complex systems theory to study how airflow causes damaging vibrations in flexible structures like wings and bridges, so we can design better ways to stop them.",
    leadIds: ["tathagat-sarangi", "ashik-lal-krishna"],
    longDescription: "When a flexible structure is subjected to turbulent flow, unsteady aerodynamic loading can induce structural deformation. This deformation, in turn, influences the surrounding flow field, leading to changes in the aerodynamic forces acting on the structure. Such reciprocal coupling between the fluid and structural dynamics can become unstable above a certain critical flow velocity, resulting in sustained oscillatory motion. These oscillations, commonly referred to as limit-cycle oscillations (LCOs), can persist at finite amplitudes due to nonlinear interactions between the flow and the structure. This phenomenon is of considerable importance in aerospace and civil engineering, where it can affect the structural integrity and operational safety of systems such as aircraft wings, turbine blades, and bridge decks. In severe cases, flow-induced oscillations have caused structural damage and catastrophic failures. Our team is investigating novel control strategies for mitigating flow-induced structural oscillations, drawing inspiration from concepts in complex systems theory and nonlinear dynamics. Rather than treating the fluid and structure as independent systems, our approach focuses on understanding their coupled dynamics and identifying the underlying mechanisms that govern the onset and evolution of oscillatory instabilities. By exploiting insights from nonlinear dynamical systems, we aim to develop control strategies that can influence the system's dynamical behavior, suppress undesirable oscillations, and maintain stable operating conditions.",
    resultsImages: ["timeseries_pp_supe.png"],
    links: [
      { label: "Project video", url: "https://drive.google.com/file/d/1SMrG4YI7imWAKbBAua6LeK2siMrRkBo_/view" },
      // { label: "Project code", url: "https://github.com/DysCo-lab" },
    ],
  },

  
  {
    slug: "network-of-oscillators",
    title: "Network of Oscillators",
    image: "networks.png",
    summary:
      "Markov Processes, Clustering, Recurrence plots, and modelling cyber-physical attacks with Laplacian dynamics.",
    leadIds: ["harishankar-m", "yashwanth"],
    longDescription: "",
    links: [
      { label: "Project paper", url: "https://example.com/network-oscillators-paper" },
      { label: "Project code", url: "https://github.com/DysCo-lab" },
    ],
  },
  {
    slug: "dynamics-optimal-control",
    title: "Dynamics and Optimal Control",
    image: "optimalctrl.png",
    summary:
      "Hardware-in-loop control, Koopman operator control, sequential convex programming, and safe control.",
    leadIds: ["yashwanth", "neeraj-balachandar"],
    longDescription: "",
    links: [
      { label: "Project paper", url: "https://example.com/dynamics-control-paper" },
      { label: "Project code", url: "https://github.com/DysCo-lab" },
    ],
  },
  {
    slug: "fod",
    title: "FOD (Foreign Object Debris)",
    shortName: "FOD",
    image: "FOD Poster.pptx.png",
    summary:
      "Runway foreign object debris monitoring and detection system.",
    gallery: [
      "fod2.jpg",
      "fod3.jpg",
      "fod4.jpg",
    ],
    leadIds: ["akhila-shibu", "m-madhusudhan-reddy"],
    memberIds: ["m-madhusudhan-reddy", "abhinav-tj"],
    longDescription: "",
    links: [],
  },
  {
    slug: "vyom",
    title: "VYOM",
    image: "vyom.png",
    summary:
      "Biomechanical intelligence, physiological signals, and muscle monitoring.",
    gallery: [
      "vyom2.png",
    ],
    leadIds: ["ashik-lal-krishna"],
    longDescription: "",
    links: [
      { label: "Project paper", url: "https://example.com/vyom-paper" },
      { label: "Project code", url: "https://github.com/DysCo-lab" },
      { label: "Project video", url: "https://www.youtube.com/" },
    ],
  },
];



// ------------------------- PUBLICATIONS -------------------------
export type Pub = {
  title: string;
  authors: string;     // plain text – lab members marked with *
  venue: string;
  location?: string;
  year: number;
  month?: string;
  note?: string;       // e.g. "(Accepted)", "(To appear)", "(Submitted)"
  type: "journal" | "conference" | "preprint" | "thesis";
  links?: { label: string; url: string }[];
};

export const publications: Pub[] = [
  {
    title:
      "On development of hardware-in-loop flight control stratergies for aerial-vehicles",
    authors: "M. Yashwanth, B. Neeraj, S.K. Dhinesan, P.A. Akhin",
    venue: "Transactions in Robotics, IEEE",
    year: 2026,
    note: "(In Preparation)",
    type: "preprint",
    links: [
      {
        label: "Journal",
        url: "https://www.ieee-ras.org/publications/t-ro/",
      },
    ],
  },
  {
    title:
      "Koopman operator based system idendification of nonlinear FSI system",
    authors: "Yashwanth M., Tathagat Sarangi, Ashik Lal Krishna",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science",
    year: 2026,
    note: "(In preparation)",
    type: "preprint",
    links: [
      {
        label: "Journal",
        url: "https://pubs.aip.org/aip/cha",
      },
    ],
  },
];

// ------------------------- SCHEDULE -------------------------
export type Colloquium = {
  date: string;  // YYYY-MM-DD — parsed at render
  time: string;  // "4:00 PM – 5:00 PM IST"
  presenter: string;
  affiliation?: string;
  title: string;
  location: string;
};

// Upcoming / recent weekly DysCo colloquia. Past entries are kept for
// archival. This list is what gets mailed to the mailing list.
export const colloquia: Colloquium[] = [
  {
    date: "2026-01-15",
    time: "4:00 – 5:00 PM IST",
    presenter: "[PhD Student 1]",
    affiliation: "DysCo Lab, IIT Hyderabad",
    title: "Ordinal-pattern precursors for thermoacoustic instability",
    location: "MAE Seminar Room + Zoom",
  },
  {
    date: "2026-01-22",
    time: "4:00 – 5:00 PM IST",
    presenter: "[PhD Student 2]",
    affiliation: "DysCo Lab, IIT Hyderabad",
    title: "Geometric adaptive control for quadrotors with unknown inertia",
    location: "MAE Seminar Room + Zoom",
  },
  {
    date: "2026-01-29",
    time: "4:00 – 5:00 PM IST",
    presenter: "[External Speaker Name]",
    affiliation: "[External Institution]",
    title: "Recent advances in data-driven modeling of fluid flows",
    location: "MAE Seminar Room + Zoom",
  },
  {
    date: "2026-02-05",
    time: "4:00 – 5:00 PM IST",
    presenter: "[PhD Student 3]",
    affiliation: "DysCo Lab, IIT Hyderabad",
    title: "Chimera states in networks of Rijke tubes",
    location: "MAE Seminar Room + Zoom",
  },
];

// Additional, non-colloquium events (group meetings, etc.) are kept in the
// shared Google Calendar.

// ------------------------- HOME-PAGE SLIDER -------------------------
// Image files live in public/images/slides/. Filenames are URL-relative; the
// build will serve them from the same base as the page. "lab pic.JPG" keeps
// its original filename from the upstream DysCo-lab GitHub repo (space and
// all — the browser will encode it automatically).
export const sliderSlides: { src: string; caption: string }[] = [
  { src: "images/slides/lab_group.jpeg", caption: "Welcome to the DysCo Lab" },
  { src: "images/slides/lab pic.JPG", caption: "Lab group dinner at restaurant in Hyderabad" },
  { src: "images/slides/colloquium9.jpeg", caption: "Snapshot from weekly colloquiums (10/05/2026)" },
  { src: "images/slides/cleaning.jpeg", caption: "Lab cleaning session organised" },
  { src: "images/slides/russian_prof.jpg", caption: "Invited Guest" },
];

// ------------------------- NEWS -------------------------
export type NewsItem = {
  date: string; // YYYY-MM-DD
  text: string;
};
export const news: NewsItem[] = [
  {
    date: "2026-04-01",
    text: "Neeraj Balachandar received the Najafi Singh Undergraduate Research Excellence Award for contributions advancing Computational Methods, Scientific Machine Learning, and the Control of Dynamical Systems.",
  },
  {
    date: "2026-01-01",
    text: "Best wishes to Harishankar M. who has joined the PhD program at the University of California, Irvine under Prof. Fabio Pasqualetti.",
  },
  {
    date: "2026-01-01",
    text: "Best wishes to Aryam Sharma who has joined the PhD program at the University of California San Diego under Prof. Sutanu Sarkar.",
  },
  {
    date: "2025-08-30",
    text: "Three papers on drone docking, learn to fly, and sky hooking and rendezvous from DysCo lab, accepted for presentation at the AIAA Sci-Tech in Orlando, FL. Congrats to Yashwanth, Neeraj and Harishankar for their contributions.",
  },
  {
    date: "2025-03-01",
    text: "Students won 2nd place in the Swarm Rescue Challenge conducted by ENSTA Ecole Polytechnique de Paris in collaboration with DRDO - Neeraj, Kevin, Shriram, Padmaprabhan (right to left).",
  },
  {
    date: "2025-05-20",
    text: "Our students Tathagat and Aryam presented three papers on Thermoacoustics for the ICSV31 conference, 2025 held in South Korea.",
  },
  {
    date: "2025-08-01",
    text: "Prof. Dr Vishnu R. Unni has been appointed as the faculty-in-charge of the incubation centre for start-ups in IIT Hyderabad.",
  },
];