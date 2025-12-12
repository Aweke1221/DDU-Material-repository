export const schools = [
  { id: 1, name: "School of Engineering & Technology", icon: "fas fa-cogs", materials: 540, courses: 18, color: "#0056b3" },
  { id: 2, name: "School of Health Sciences", icon: "fas fa-user-md", materials: 320, courses: 12, color: "#28a745" },
  { id: 3, name: "School of Business & Economics", icon: "fas fa-chart-line", materials: 280, courses: 10, color: "#ffc107" },
  { id: 4, name: "School of Natural Sciences", icon: "fas fa-flask", materials: 210, courses: 8, color: "#17a2b8" },
  { id: 5, name: "School of Social Sciences & Humanities", icon: "fas fa-users", materials: 190, courses: 7, color: "#6f42c1" },
  { id: 6, name: "School of Law", icon: "fas fa-gavel", materials: 150, courses: 6, color: "#dc3545" }
];

export const materials = [
  { id: 1, title: "OOP Week 1 Lecture Notes", course: "CS-301", courseName: "Object Oriented Programming", teacher: "Dr. Ahmed Mohammed", year: 3, chapter: "Chapter 1", downloads: 210, date: "2024-09-10", size: "4.2 MB", pages: 45 },
  { id: 2, title: "Data Structures Exercises", course: "CS-201", courseName: "Data Structures & Algorithms", teacher: "Prof. Sara Yusuf", year: 2, chapter: "Chapter 3", downloads: 187, date: "2024-09-05", size: "2.1 MB", pages: 28 },
  { id: 3, title: "Database Systems Lab Manual", course: "CS-302", courseName: "Database Systems", teacher: "Dr. Michael Tekle", year: 3, chapter: "Chapter 2", downloads: 156, date: "2024-09-03", size: "3.8 MB", pages: 52 },
  { id: 4, title: "Web Development Project Guide", course: "CS-303", courseName: "Web Development", teacher: "Dr. Ahmed Mohammed", year: 3, chapter: "Chapter 4", downloads: 134, date: "2024-08-28", size: "5.1 MB", pages: 62 },
  { id: 5, title: "Circuit Analysis Problems", course: "EE-101", courseName: "Circuit Analysis", teacher: "Prof. Daniel Haile", year: 1, chapter: "Chapter 1", downloads: 98, date: "2024-08-25", size: "1.8 MB", pages: 22 },
  { id: 6, title: "Software Engineering Methodologies", course: "CS-401", courseName: "Software Engineering", teacher: "Dr. Selamawit Gebre", year: 4, chapter: "Chapter 5", downloads: 76, date: "2024-08-20", size: "3.2 MB", pages: 41 },
  { id: 7, title: "OOP Chapter 1 Exercises", course: "CS-301", courseName: "Object Oriented Programming", teacher: "Dr. Ahmed Mohammed", year: 3, chapter: "Chapter 1", downloads: 156, date: "2024-09-08", size: "2.3 MB", pages: 32 },
  { id: 8, title: "Data Structures Midterm Review", course: "CS-201", courseName: "Data Structures & Algorithms", teacher: "Prof. Sara Yusuf", year: 2, chapter: "Chapter 4", downloads: 123, date: "2024-09-12", size: "3.1 MB", pages: 40 }
];

export const teacherMaterials = {
  "Dr. Ahmed Mohammed": [
    { 
      course: "CS-301", 
      courseName: "Object Oriented Programming",
      chapters: [
        { 
          name: "Chapter 1: Introduction to OOP", 
          materials: [
            { id: 1, title: "OOP-Week1-Lecture.pdf", downloads: 210, date: "2024-09-10", size: "4.2 MB", pages: 45 },
            { id: 7, title: "Chapter1-Exercises-Solutions.pdf", downloads: 187, date: "2024-09-05", size: "2.1 MB", pages: 28 },
            { id: 9, title: "OOP-Lab-Manual-1.pdf", downloads: 134, date: "2024-08-28", size: "3.8 MB", pages: 36 }
          ]
        },
        { 
          name: "Chapter 2: Inheritance & Polymorphism", 
          materials: [
            { id: 10, title: "Lecture-Slides-Chapter2.pdf", downloads: 189, date: "2024-09-12", size: "3.5 MB", pages: 42 },
            { id: 11, title: "Inheritance-Examples.pdf", downloads: 156, date: "2024-09-08", size: "2.8 MB", pages: 35 }
          ]
        },
        { 
          name: "Chapter 3: Exception Handling", 
          materials: [
            { id: 12, title: "Exceptions-Lecture.pdf", downloads: 98, date: "2024-09-15", size: "2.3 MB", pages: 28 }
          ]
        }
      ]
    },
    { 
      course: "CS-303", 
      courseName: "Web Development",
      chapters: [
        { 
          name: "Chapter 1: HTML & CSS Basics", 
          materials: [
            { id: 13, title: "Web-Dev-Introduction.pdf", downloads: 167, date: "2024-09-03", size: "4.1 MB", pages: 48 }
          ]
        }
      ]
    }
  ],
  "Prof. Sara Yusuf": [
    { 
      course: "CS-301", 
      courseName: "Object Oriented Programming",
      chapters: [
        { 
          name: "Chapter 1: Basic Concepts", 
          materials: [
            { id: 14, title: "OOP-Introduction-Notes.pdf", downloads: 167, date: "2024-09-02", size: "3.2 MB", pages: 38 }
          ]
        },
        { 
          name: "Chapter 4: Advanced Topics", 
          materials: [
            { id: 15, title: "Design-Patterns.pdf", downloads: 145, date: "2024-09-10", size: "4.5 MB", pages: 52 },
            { id: 16, title: "UML-Diagrams-Guide.pdf", downloads: 112, date: "2024-09-08", size: "3.7 MB", pages: 44 }
          ]
        }
      ]
    }
  ]
};

export const courses = {
  "Computer Science": [
    { code: "CS-101", name: "Introduction to Programming", year: 1 },
    { code: "CS-102", name: "Discrete Mathematics", year: 1 },
    { code: "CS-201", name: "Data Structures & Algorithms", year: 2 },
    { code: "CS-301", name: "Object Oriented Programming", year: 3 },
    { code: "CS-302", name: "Database Systems", year: 3 },
    { code: "CS-303", name: "Web Development", year: 3 },
    { code: "CS-401", name: "Software Engineering", year: 4 },
    { code: "CS-402", name: "Artificial Intelligence", year: 4 }
  ],
  "Electrical Engineering": [
    { code: "EE-101", name: "Circuit Analysis", year: 1 },
    { code: "EE-201", name: "Electronics", year: 2 },
    { code: "EE-301", name: "Power Systems", year: 3 }
  ]
};