/*
  EDIT THIS FILE to change what the website shows.
  - Keep the quotes "" around text.
  - Videos: paste a YouTube link OR the 11-character video ID.
  - Leave a list empty [] to hide that part of the page.
*/
window.CONTENT = {
  name: "Mahadi Hasan Siam",
  tagline: "HR & Compliance · Video Editor · Content Creator",
  intro: "HR & Compliance Officer with 7 years in people operations and EPZ labour-law compliance. Off the clock, I edit video and make explainers and vlogs. Three crafts, one habit: getting the details right.",
  photo: "assets/photo.jpg",
  cv: "assets/cv.pdf",
  email: "dxsiam88@gmail.com",
  whatsapp: "+880 1611-110220",

  // Add more channels the same way, e.g. { label: "LinkedIn", url: "https://www.linkedin.com/in/your-name" },
  socials: [
    { label: "YouTube", url: "https://www.youtube.com/@Siam_Daily_Lens" },
    { label: "Facebook", url: "https://www.facebook.com/siam0000007" },
    { label: "Instagram", url: "https://www.instagram.com/siam_daily_lens/" },
  ],

  // Logos: "domain" fetches the site icon. For your own image, add logo: "assets/logos/name.png".
  // No domain and no logo shows the initials instead.
  // Work photos: put files in assets/work/ and group them by event inside a job, e.g.
  //   events: [{ title: "Cake Fair 2025", photos: [{ src: "assets/work/x.jpg", caption: "optional" }] }],
  // Each event becomes one slideshow. A photo without a caption shows the event title.
  hr: {
    summary: "Seven years in HRM across recruitment and selection, HR administration, compensation and benefits, training and development, and policy making. Today I run HR & Compliance operations for a 4,000-person workforce at Brandix, with a focus on EPZ Labour Law compliance, KPI frameworks, HR & Compliance dashboards (Excel, Power BI), HRIS, training needs analysis, and fair handling of grievances and discipline.",
    jobs: [
      { role: "Human Resource Officer", company: "Brandix", domain: "brandix.com", start: "Nov 2021", end: "Present", note: "HR operations and administration for a workforce of 4,000. EPZ Labour Law compliance, HRIS, dashboards and employee relations.",
        events: [
          { title: "Training on Bangladesh EPZ Labour Law", photos: [
            { src: "assets/work/brandix-epz-training.jpg", caption: "Khandokar T Ahmed Training on Bangladesh EPZ Labour Law" },
          ] },
          { title: "Certified P.A.C.E Trainer from GAP", photos: [
            { src: "assets/work/brandix-pace-trainer.jpg" },
          ] },
          { title: "Supervisory Skills Training, Uniqlo Headquarters", photos: [
            { src: "assets/work/brandix-uniqlo-certificate.jpg", caption: "Certificate of completion" },
            { src: "assets/work/brandix-uniqlo-training.jpg" },
            { src: "assets/work/brandix-uniqlo-2.jpg" },
            { src: "assets/work/brandix-uniqlo-3.jpg" },
            { src: "assets/work/brandix-uniqlo-5.jpg" },
          ] },
          { title: "Gender-Based Violence Awareness Training", photos: [
            { src: "assets/work/brandix-gbv-training.jpg" },
            { src: "assets/work/brandix-gbv-training-2.jpg" },
          ] },
          { title: "Comilla CCN University Visit", photos: [
            { src: "assets/work/brandix-ccn-visit.jpg", caption: "Session at Comilla CCN University" },
            { src: "assets/work/brandix-ccn-visit-team.jpg" },
            { src: "assets/work/brandix-ccn-visit-3.jpg" },
          ] },
          { title: "Cake Fair 2025", photos: [
            { src: "assets/work/brandix-cake-fair.jpg" },
            { src: "assets/work/brandix-cake-fair-opening.jpg", caption: "Opening" },
            { src: "assets/work/brandix-cake-fair-3.jpg" },
            { src: "assets/work/brandix-cake-fair-4.jpg" },
            { src: "assets/work/brandix-cake-fair-5.jpg" },
            { src: "assets/work/brandix-cake-fair-6.jpg" },
          ] },
          { title: "Brandix HR Team", photos: [
            { src: "assets/work/brandix-team.jpg" },
            { src: "assets/work/brandix-team-2.jpg" },
          ] },
        ] },
      { role: "Training and Development Officer (HR)", company: "vivo", domain: "vivo.com", start: "Jun 2020", end: "Oct 2021", note: "Trained 200+ staff across the Comilla Zone. Ran training needs analysis and onboarding.",
        events: [
          { title: "Trainee Development Training Camp 2021", photos: [
            { src: "assets/work/vivo-trainee-camp.jpg", caption: "vivo Bangladesh Headquarters" },
          ] },
          { title: "X70 Pro Trailblazer's Training 2021", photos: [
            { src: "assets/work/vivo-x70-training.jpg" },
          ] },
          { title: "Best Performance Award", photos: [
            { src: "assets/work/vivo-best-performance.jpg", caption: "vivo Bangladesh Headquarters" },
          ] },
          { title: "Best Employee Award Ceremony", photos: [
            { src: "assets/work/vivo-best-employee.jpg" },
            { src: "assets/work/vivo-best-employee-laksam.jpg", caption: "Laksam" },
          ] },
          { title: "Product Briefing for New Employees", photos: [
            { src: "assets/work/vivo-product-briefing.jpg" },
            { src: "assets/work/vivo-product-briefing-1.jpg" },
            { src: "assets/work/vivo-product-briefing-brahmanbaria.jpg", caption: "Brahmanbaria" },
          ] },
          { title: "vivo Y12 Launch Event, Noakhali", photos: [
            { src: "assets/work/vivo-y12-launch.jpg" },
            { src: "assets/work/vivo-y12-launch-2.jpg" },
          ] },
          { title: "Zone Team Meetings", photos: [
            { src: "assets/work/vivo-team-meeting-brahmanbaria.jpg", caption: "Brahmanbaria" },
            { src: "assets/work/vivo-team-meeting-comilla.jpg", caption: "Comilla City Team" },
            { src: "assets/work/vivo-team-meeting-feni.jpg", caption: "Feni" },
            { src: "assets/work/vivo-team-meeting-laksam.jpg", caption: "Laksam" },
            { src: "assets/work/vivo-team-meeting-muradnagar.jpg", caption: "Muradnagar" },
            { src: "assets/work/vivo-team-meeting-noakhali.jpg", caption: "Noakhali" },
          ] },
          { title: "Team Photo, Brahmanbaria", photos: [
            { src: "assets/work/vivo-team-brahmanbaria.jpg" },
          ] },
        ] },
      { role: "Digital Marketing Intern", company: "BASE", logo: "assets/logos/base.png", start: "Jun 2020", end: "Aug 2020" },
      { role: "Brand Promoter", company: "Nokia", domain: "nokia.com", start: "Jul 2017", end: "Dec 2017" },
      { role: "Brand Promoter", company: "Xiaomi Bangladesh", domain: "mi.com", start: "Jan 2017", end: "Jun 2017" },
      { role: "Brand Promoter", company: "OPPO", domain: "oppo.com", start: "Jan 2016", end: "Dec 2016" },
    ],
    education: [
      { name: "PGD in Risk and Compliance Management (PGD-RCM)", issuer: "ABP", domain: "abpbd.org", year: "2023" },
      { name: "PGD in Human Resource Management (PGD-HRM)", issuer: "ABP", domain: "abpbd.org", year: "2022" },
      { name: "BBA in HRM & Marketing (CGPA 3.48)", issuer: "Britannia University", domain: "britannia.edu.bd", year: "2022" },
      { name: "HSC in Business Studies (GPA 4.20)", issuer: "Comilla Commerce College", logo: "assets/logos/ccc.jpg", year: "2014" },
      { name: "SSC in Business Studies (GPA 4.06)", issuer: "Comilla Zilla School", logo: "assets/logos/czs.jpg", year: "2012" },
    ],
    // Certificates show as image cards. Put the certificate image in assets/certs/ and set image: "assets/certs/name.jpg".
    // Without an image the card shows the issuer logo instead. Click a card to view it large.
    certifications: [
      { name: "Labour Rules 2015 (Amendments 2022)", issuer: "SolicitorsBD Associates", logo: "assets/logos/solicitorsbd.jpg", year: "2022", image: "assets/certs/labour-law.jpg" },
      { name: "Industrial Relations, EPZ Labour Law & Office Order", issuer: "Solicitors BD Associates", logo: "assets/logos/solicitorsbd.jpg", year: "2019", image: "" },
      { name: "Conflict Management: How To Deal With Difficult People", issuer: "BYLCx", domain: "bylc.org", year: "2023", image: "assets/certs/conflict-management-bylcx.jpg" },
      { name: "Communication Secrets", issuer: "10 Minute School", domain: "10minuteschool.com", year: "2023", image: "assets/certs/communication-10ms.jpg" },
      { name: "Business Analysis via Power BI (Distinction)", issuer: "Ghoori Learning", domain: "ghoorilearning.com", year: "2022", image: "assets/certs/power-bi-2.jpg" },
      { name: "Power BI for Professionals", issuer: "Ostad", logo: "assets/logos/ostad.jpg", year: "2023", image: "assets/certs/power-bi.jpg" },
      { name: "Emotional Intelligence", issuer: "Thriving Skills & SLSD", domain: "slsdbd.org", year: "2022", image: "assets/certs/emotional-intelligence.jpg" },
      { name: "Magic In MS Excel", issuer: "Bright Skills", year: "2022", image: "assets/certs/cert-76.jpg" },
      { name: "Event Management Guideline", issuer: "Bright Skills", year: "2022", image: "assets/certs/event-management.jpg" },
      { name: "Team Management Guideline", issuer: "Bright Skills", year: "2022", image: "assets/certs/team-management.jpg" },
      { name: "Business Case Solving", issuer: "10 Minute School", domain: "10minuteschool.com", year: "2022", image: "assets/certs/business-case-10ms.jpg" },
      { name: "Microsoft Excel", issuer: "10 Minute School", domain: "10minuteschool.com", year: "2021", image: "assets/certs/excel-10ms.jpg" },
      { name: "Corporate Etiquette", issuer: "10 Minute School", domain: "10minuteschool.com", year: "2021", image: "assets/certs/corporate-etiquette-10ms.jpg" },
      { name: "Email Writing", issuer: "10 Minute School", domain: "10minuteschool.com", year: "2021", image: "assets/certs/email-writing-10ms.jpg" },
    ],
    brands: [
      { name: "Brandix", domain: "brandix.com" },
      { name: "vivo", domain: "vivo.com" },
      { name: "Nokia", domain: "nokia.com" },
      { name: "Xiaomi", domain: "mi.com" },
      { name: "OPPO", domain: "oppo.com" },
      { name: "BASE", logo: "assets/logos/base.png" },
    ],
  },

  // Software toolkit. "badge" is the short label on the coloured tile; "bg"/"fg" are tile colours.
  software: {
    intro: "Day-to-day tools for HR & Compliance reporting, dashboards, and video production.",
    groups: [
      {
        name: "Office & Data",
        tools: [
          { name: "Excel", logo: "assets/logos/tools/excel.svg", badge: "X", bg: "#107C41", fg: "#fff" },
          { name: "Power BI", logo: "assets/logos/tools/powerbi.svg", badge: "BI", bg: "#F2C811", fg: "#1a1a1a" },
          { name: "Word", logo: "assets/logos/tools/word.svg", badge: "W", bg: "#185ABD", fg: "#fff" },
          { name: "PowerPoint", logo: "assets/logos/tools/powerpoint.svg", badge: "P", bg: "#C43E1C", fg: "#fff" },
          { name: "Outlook", logo: "assets/logos/tools/outlook.svg", badge: "O", bg: "#0078D4", fg: "#fff" },
        ],
      },
      {
        name: "Video & Design",
        tools: [
          { name: "Premiere Pro", logo: "assets/logos/tools/premiere.svg", badge: "Pr", bg: "#00005B", fg: "#9999FF" },
          { name: "After Effects", logo: "assets/logos/tools/aftereffects.svg", badge: "Ae", bg: "#00005B", fg: "#D291FF" },
          { name: "DaVinci Resolve", logo: "assets/logos/tools/davinci.svg", badge: "DR", bg: "#1F1F1F", fg: "#F5A623" },
          { name: "CapCut", logo: "assets/logos/tools/capcut.svg", badge: "CC", bg: "#000000", fg: "#fff" },
          { name: "Photoshop", logo: "assets/logos/tools/photoshop.svg", badge: "Ps", bg: "#001E36", fg: "#31A8FF" },
        ],
      },
    ],
    dashboards: [
      { title: "In Time Report", tool: "Power BI", image: "assets/dashboards/in-time-report.jpg" },
      { title: "HR Dashboard — All Carder Info", tool: "Power BI", image: "assets/dashboards/hr-dashboard.jpg" },
      { title: "Absenteeism & Leave", tool: "Power BI", image: "assets/dashboards/absenteeism.jpg" },
      { title: "Daily Morning HR Report", tool: "Excel", image: "assets/dashboards/daily-hr-report-excel.jpg" },
    ],
    certifications: [
      { name: "Power BI for Professionals", issuer: "Ostad", logo: "assets/logos/ostad.jpg", year: "2023" },
      { name: "Business Analysis via Power BI", issuer: "Ghoori Learning", domain: "ghoorilearning.com", year: "2022" },
      { name: "Microsoft Excel", issuer: "10 Minute School", domain: "10minuteschool.com", year: "2021" },
      { name: "Outlook 2016 & MOS Master", issuer: "10 Minute School", domain: "10minuteschool.com" },
    ],
  },

  editing: {
    // Each video takes a YouTube link or 11-character ID.
    showreel: { video: "BgrfqA8Sy8A", title: "Elon Musk: ব্যর্থতা থেকে বিশ্বজয়ের মহাকাব্য" },
    samples: [
      { video: "R-i9TJm0NDY", title: "যুদ্ধ থেকে প্লেট পর্যন্ত — বিরিয়ানির গল্প" },
      { video: "qxSdUFPGKSs", title: "Mandela Effect Explained in Bangla" },
      { video: "ry3o1oj7pRc", title: "What Happens When You Stop Sleeping Forever?" },
      { video: "_3TOhvzP788", title: "The Story Behind Every Cup of Coffee" },
    ],
  },

  creator: {
    intro: "On Siam's Daily Lens I make explainers that make hard topics simple, and vlogs about everyday life.",
    // kind must be "explainer" or "vlog".
    videos: [
      { video: "vva6JewJdjM", title: "যেভাবে জন্ম হলো ChatGPT | ৭ বছরের অবিশ্বাস্য গল্প", kind: "explainer" },
      { video: "qRWFan6i4Ss", title: "বাটি থেকে প্যাকেট: নুডলস কীভাবে বিশ্ব জয় করল", kind: "explainer" },
      { video: "HzQ2pHmwFvU", title: "রামাদা হোটেল ভালো না খারাপ জানতে চান?", kind: "vlog" },
      { video: "JzVPdCjKSdI", title: "The Kitten Alarm: Her Morning Routine Starts at 4:59", kind: "vlog" },
    ],
  },
};
