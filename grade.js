// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;

//grade calculation based on score
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

//pass/fail status based on score
const status = score >= 51 ? "passed" : "not passed";

//message based on grade
let message;
switch (grade) {
  case "A":
    message = "შესანიშნავი შედეგია!";
    break;
  case "B":
    message = "ძალიან კარგი შედეგია.";
    break;
  case "C":
    message = "კარგი შედეგია.";
    break;
  case "D":
    message = "დამაკმაყოფილებელი შედეგია.";
    break;
  case "E":
    message = "მინიმალური გამსვლელი შედეგია.";
    break;
  case "F":
    message = "საჭიროა თავიდან ჩაბარება.";
    break;
  default:
    message = "უცნობი შეფასება.";
    break;
}
//output the result
console.log(`Score: ${score} | Grade: ${grade} | Status: ${status} | ${message}`);