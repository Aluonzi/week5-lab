// ========================================
// WEEK 5 LAB - ARRAYS, LOOPS & OBJECTS
// ========================================

console.log("Week 5 Lab is running!\n");

// ========================================
// PART A — ARRAYS BASICS
// ========================================

console.log("=== PART A: ARRAYS ===\n");

// A1. Create & Access
const fruits = ["mango", "banana", "pineapple", "orange", "guava"];
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// Change 3rd item
fruits[2] = "watermelon";
console.log("After change:", fruits);

// A2. Add & Remove
fruits.push("apple");
console.log("After push:", fruits);

fruits.pop();
console.log("After pop:", fruits);

fruits.unshift("lemon");
console.log("After unshift:", fruits);

fruits.shift();
console.log("After shift:", fruits);

// A3. Copy vs. Cut
const top3 = fruits.slice(0, 3);
console.log("Top 3 (slice):", top3);
console.log("Original:", fruits);

const removed = fruits.splice(2, 1);
console.log("Removed (splice):", removed);
console.log("Now:", fruits);

// A4. Challenge: Normalize
const messy = [" Tea ", "COFFEE", "Milo ", "Juice "];
const clean = messy.map(d => d.trim().toLowerCase());
console.log("Clean drinks:", clean);

// ========================================
// PART B — LOOPS
// ========================================

console.log("\n=== PART B: LOOPS ===\n");

// B1. Classic for
console.log("B1 - Classic for:");
for (let i = 0; i < fruits.length; i++) {
  console.log(`#${i + 1} ${fruits[i]}`);
}

// B2. for...of
console.log("\nB2 - for...of:");
for (const f of fruits) {
  console.log("Fruit:", f);
}

// B3. while
console.log("\nB3 - Countdown:");
let n = 10;
while (n > 0) {
  console.log(n);
  n--;
}
console.log("Lift off!");

// B4. Sum with a Loop
const nums = [2, 7, 3, 9, 4];
let total = 0;
for (const x of nums) total += x;
console.log("\nB4 - Total:", total);

// B5. Challenge: Count Evens
const countEvens = arr => {
  let c = 0;
  for (const n of arr) {
    if (n % 2 === 0) c++;
  }
  return c;
};
console.log("B5 - Count evens [1,2,3,4,6]:", countEvens([1, 2, 3, 4, 6]));

// ========================================
// PART C — HIGHER-ORDER ARRAY METHODS
// ========================================

console.log("\n=== PART C: HIGHER-ORDER METHODS ===\n");

// C1. map (Transform)
const scores = [50, 70, 90];
const perc = scores.map(s => `${s}%`);
console.log("C1 - Percentages:", perc);

// C2. filter (Select)
const passed = scores.filter(s => s >= 60);
console.log("C2 - Passed scores:", passed);

// C3. reduce (Accumulate)
const sum = scores.reduce((acc, s) => acc + s, 0);
const avg = sum / scores.length;
console.log("C3 - Average:", avg);

// C4. Challenge: Pipeline
const temps = ["30", " 27 ", "31c", "29 "];
const tempOut = temps
  .map(t => parseInt(t, 10))
  .filter(n => !Number.isNaN(n))
  .filter(n => n >= 29)
  .map(n => `${n}°C`);
console.log("C4 - Temps ≥29:", tempOut);

// ========================================
// PART D — OBJECTS
// ========================================

console.log("\n=== PART D: OBJECTS ===\n");

// D1. Create & Access
const student = {
  id: "stu-1001",
  name: "Asha",
  program: "DIT",
  year: 2,
  contact: { email: "asha@example.com", phone: "+256700000" },
  courses: ["WMD101", "DBS102", "PROG201"],
  gpa: 3.48
};

console.log("Student name:", student.name);
console.log("Email:", student.contact.email);
console.log("Second course:", student.courses[1]);

// D2. Mutate
student.year = 3;
student.active = true;
student.courses.push("MATH301");
console.log("Updated student:", student);

// D3. Loop Through Properties
console.log("\nD3 - Object properties:");
for (const key in student) {
  if (Object.hasOwn(student, key)) {
    console.log(key, ":", student[key]);
  }
}

// D4. Array of Objects
const inventory = [
  { sku: "A1", name: "USB Cable", price: 7000, qty: 12 },
  { sku: "B2", name: "HDMI Cable", price: 18000, qty: 6 },
  { sku: "C3", name: "Flash Disk", price: 35000, qty: 20 }
];

// Total stock value
const totalValue = inventory.reduce((acc, item) => acc + item.price * item.qty, 0);
console.log("\nD4 - Total stock value:", totalValue);

// Uppercase names
const upperNames = inventory.map(item => ({ ...item, name: item.name.toUpperCase() }));
console.log("Uppercase names:", upperNames);

// Filter qty < 10
const lowStock = inventory.filter(item => item.qty < 10);
console.log("Low stock items:", lowStock);

// D5. Challenge: Index by SKU
const bySku = inventory.reduce((acc, { sku, ...rest }) => {
  acc[sku] = rest;
  return acc;
}, {});
console.log("D5 - Indexed by SKU:", bySku);

// ========================================
// MINI-PROJECT — STUDENT GRADES REPORT
// ========================================

console.log("\n=== MINI-PROJECT: STUDENT GRADES ===\n");

const students = [
  { id: 1, name: "Asha", scores: { web: 78, db: 66, prog: 82 } },
  { id: 2, name: "Brian", scores: { web: 55, db: 49, prog: 61 } },
  { id: 3, name: "Cathy", scores: { web: 92, db: 88, prog: 95 } },
  { id: 4, name: "Derrick", scores: { web: 40, db: 51, prog: 47 } }
];

// 1. Compute averages
const withAvg = students.map(s => {
  const vals = Object.values(s.scores);
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return { ...s, avg };
});

// 2. Add grade letters
const gradeOf = a => a >= 80 ? 'A' : a >= 70 ? 'B' : a >= 60 ? 'C' : a >= 50 ? 'D' : 'F';
const graded = withAvg.map(s => ({ ...s, grade: gradeOf(s.avg) }));

// 3. Filter passed students
const passedStudents = graded.filter(s => s.avg >= 60);

// 4. Compute class average
const classAvg = graded.reduce((a, s) => a + s.avg, 0) / graded.length;

// 5. Print formatted report
console.log("STUDENT GRADES REPORT");
console.log("=====================");
graded.forEach(s => {
  console.log(`${s.name} — avg: ${s.avg.toFixed(1)} (${s.grade})`);
});
console.log("=====================");
console.log(`Class Avg: ${classAvg.toFixed(1)}`);
console.log(`Passed: ${passedStudents.length}/${graded.length}`);

console.log("\n✅ Lab Complete!");