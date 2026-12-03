const marks = [78, 45, 32, 90, 65];

// 2. Use forEach() to display the marks of all students
const originalMarksList = [];
marks.forEach((mark) => {
  originalMarksList.push(mark);
});

// 3. Use filter() to create a new array of students who passed (marks >= 40)
const passedStudents = marks.filter((mark) => mark >= 40);

// 4. Use map() to add 5 grace marks to every student
const updatedMarks = marks.map((mark) => mark + 5);

// 5. Function calculateAverage() using reduce()
function calculateAverage(studentMarks) {
  const total = studentMarks.reduce((sum, mark) => sum + mark, 0);
  return total / studentMarks.length;
}

const averageMarks = calculateAverage(marks);

// 6. Display all results in the expected format
console.log(`Original Marks: ${originalMarksList.join(", ")}\n`);
console.log(`Passed Students: ${passedStudents.join(", ")}\n`);
console.log(`Updated Marks: ${updatedMarks.join(", ")}\n`);
console.log(`Average Marks: ${averageMarks}`);
