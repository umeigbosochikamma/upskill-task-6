// Array of 5 intern objects
const interns = [
  { name: "Sochi", scores: [85, 90, 88, 92, 87] },
  { name: "Amaka", scores: [78, 82, 80, 76, 79] },
  { name: "David", scores: [90, 94, 92, 88, 96] },
  { name: "Chidi", scores: [70, 65, 75, 68, 72] },
  { name: "Zara", scores: [88, 84, 89, 91, 87] }
];

// Function to calculate average score
function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return (total / scores.length).toFixed(2);
}

// Loop through interns and log their average score
console.log("🎓 Intern Gradebook Results:");
interns.forEach(intern => {
  const avg = calculateAverage(intern.scores);
  console.log(`${intern.name}'s average score: ${avg}`);
});
