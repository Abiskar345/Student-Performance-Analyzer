// Starting

const topScorerEl = document.getElementById("topScorer");
const classAverageEl = document.getElementById("classAverage");
const passCountEl = document.getElementById("passCount");
const failCountEl = document.getElementById("failCount");
const bestAttendanceEl = document.getElementById("bestAttendance");
const classPerformanceEl = document.getElementById("classPerformance");

const students = [
  {
    name: "Aman",
    marks: { math: 78, science: 85, english: 74 },
    attendance: 92,
  },
  {
    name: "Rita",
    marks: { math: 45, science: 40, english: 48 },
    attendance: 88,
  },
  {
    name: "Sohan",
    marks: { math: 90, science: 95, english: 89 },
    attendance: 96,
  },
  {
    name: "Neha",
    marks: { math: 35, science: 38, english: 42 },
    attendance: 70,
  },
];

function analyzeStudents(students) {
  let highestScore = 0;
  let topScorerName = "";
  let classTotalScore = 0;
  let passCount = 0;
  let failCount = 0;
  let bestAttendance = 0;
  let bestAttendanceStudent = "";
  let classPerformance = "";

  for (const {
    name,
    marks: { math, science, english },
    attendance,
  } of students) {
    const studentTotal = math + science + english;
    classTotalScore += studentTotal;

    const studentAverage = studentTotal / 3;

    if (studentAverage >= 40) {
      passCount++;
    } else {
      failCount++;
    }

    if (studentTotal > highestScore) {
      highestScore = studentTotal;
      topScorerName = name;
    }

    if (attendance > bestAttendance) {
      bestAttendance = attendance;
      bestAttendanceStudent = name;
    }
  }

  const classAverage = classTotalScore / students.length;

  if (classPerformance >= 75) {
    classPerformance = "Excellent";
  } else if (classAverage >= 50) {
    classPerformance = "Good";
  } else {
    classPerformance - "Needs Improvement";
  }
  return {
    topScorerName,
    classAverage,
    passCount,
    failCount,
    bestAttendanceStudent,
    classPerformance,
  };
}

const result = analyzeStudents(students);

// Update UI
topScorerEl.textContent = result.topScorerName;
classAverageEl.textContent = result.classAverage.toFixed(2);
passCountEl.textContent = result.passCount;
failCountEl.textContent = result.failCount;
bestAttendanceEl.textContent = result.bestAttendanceStudent;
classPerformanceEl.textContent = result.classPerformance;

// End
