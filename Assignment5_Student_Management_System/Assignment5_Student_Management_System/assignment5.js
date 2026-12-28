// Assignment 5 - Student Management System Using JavaScript Objects
const students = [
 {id:1,name:"Rahul Patil",email:"rahul@gmail.com",course:"MERN Stack",marks:85,city:"Pune",isActive:true},
 {id:2,name:"Priya Sharma",email:"priya@gmail.com",course:"Java",marks:92,city:"Mumbai",isActive:true},
 {id:3,name:"Amit Deshmukh",email:"amit@gmail.com",course:"Python",marks:68,city:"Pune",isActive:false},
 {id:4,name:"Sneha Joshi",email:"sneha@gmail.com",course:"MERN Stack",marks:75,city:"Nashik",isActive:true},
 {id:5,name:"Rohan Shinde",email:"rohan@gmail.com",course:"Java",marks:55,city:"Mumbai",isActive:true},
 {id:6,name:"Neha Pawar",email:"neha@gmail.com",course:"Python",marks:88,city:"Pune",isActive:true}
];

// 1. Display all student records
console.log("1. ALL STUDENT RECORDS");
console.log(students);

// 2. Display name, email and course using map()
console.log("\n2. NAME, EMAIL AND COURSE");
const studentDetails = students.map(student => ({
  name: student.name, email: student.email, course: student.course
}));
console.log(studentDetails);

// 3. Display MERN Stack students using filter()
console.log("\n3. STUDENTS ENROLLED IN MERN STACK");
const mernStudents = students.filter(student => student.course === "MERN Stack");
console.log(mernStudents);

// 4. Display students with marks greater than 75 using filter()
console.log("\n4. STUDENTS WHO SCORED MORE THAN 75 MARKS");
const highScorers = students.filter(student => student.marks > 75);
console.log(highScorers);

// 5. Find student whose ID is 3 using find()
console.log("\n5. STUDENT WITH ID 3");
const studentById = students.find(student => student.id === 3);
console.log(studentById);

// 6. Sort marks in descending order using sort()
console.log("\n6. STUDENTS SORTED BY MARKS (DESCENDING)");
const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.log(sortedStudents);

// 7. Display names in uppercase using map()
console.log("\n7. STUDENT NAMES IN UPPERCASE");
const uppercaseNames = students.map(student => student.name.toUpperCase());
console.log(uppercaseNames);
