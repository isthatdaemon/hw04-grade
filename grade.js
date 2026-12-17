// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 71) {
    grade = "B";
} else if (score >= 51) {
    grade = "C";
} else {
    grade = "D";
};

const hasPassed = score >= 51 ? "passed!" : "not passed!";

switch (grade) {
    case "A":
        console.log(`Congratulations! You received an ${grade} and ${hasPassed}`);
        break;
    case "B":
        console.log(`Great job! You received a ${grade} and ${hasPassed}`);
        break;
    case "C":
        console.log(`Good job! You received a ${grade} and ${hasPassed}`);
        break;
    case "D":
        console.log(`We regret to inform you that you have received ${grade} and ${hasPassed}`);
        break;
    default:
        console.log(`You haven't received a score yet.`);
}