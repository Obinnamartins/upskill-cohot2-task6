const interns = [
  { name: "Austen", scores: [80.3, 55, 90, 75, 88] },
  { name: "Obinna", scores: [70, 60, 65, 68.01, 72] },
  { name: "Chizzy", scores: [95, 70, 92.1, 88, 63] },
  { name: "Davido", scores: [60, 75, 70, 65, 68] },
  { name: "Martins", scores: [65, 80.2, 83, 52, 84] }
];

// Step 2: Function to calculate average score
function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return (total / scores.length).toFixed(2);
}

// Step 3: Loop through interns and log results
interns.forEach(intern => {
  const average = calculateAverage(intern.scores);
  console.log(`${intern.name}'s average score: ${average}`);
});