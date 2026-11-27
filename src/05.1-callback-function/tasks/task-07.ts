/**
 * An LMS stores student performance data below.
 * The school wants to analyze students using different criteria.
 * A student is considered academically successful if:
 * - Score ≥ 75
 * - Attendance ≥ 90%
 * 
 * 
 * The teacher wants to generate:
 *  - Pass/fail status.
 *  - Academic performance category.
 *  - Attendance status.
 *  - Final recommendation.
 * 
 * Recommendation Rules:
 * ----------------------------------------------------------------|
 * | Condition                      | Recommendation               |
 * | ------------------------------ | ---------------------------- |
 * | Score ≥ 90 AND attendance ≥ 90 | Excellent                    |
 * | Score ≥ 75 AND attendance ≥ 90 | Good                         |
 * | Score ≥ 75 BUT attendance < 90 | Improve Attendance           |
 * | Score < 75                     | Improve Academic Performance |
 * ----------------------------------------------------------------|
 * 
 * Challenge:
 * - processStudents() should know nothing about these rules.
 * - It should only process the students and execute the callback.
 */

interface Student {name:string, score:number, attendance:number};
type Recommendation = "Excellent"|"Good"|"Improve Attendance"|"Improve Academic Performance";
type PassStatus = "Pass"|"Fail";
type AcademicCat = "A"|"B"|"C"|"D";
type AttendanceStatus = "Excellent"|"Good"|"Need Improvement";

const students:Student[] = [
    { name: "Alya", score: 92, attendance: 96 },
    { name: "Budi", score: 68, attendance: 88 },
    { name: "Citra", score: 84, attendance: 91 },
    { name: "Dimas", score: 73, attendance: 95 },
    { name: "Eka", score: 95, attendance: 82 },
    { name: "Fajar", score: 79, attendance: 97 }
];

function getAtt(std:Student):AttendanceStatus {
    let a:AttendanceStatus;
    if (std.attendance>=95) a="Excellent";
    else if (std.attendance>=90) a="Good";
    else a="Need Improvement";
    return a;
}

function getAc(std:Student) {
    let a:AcademicCat
    if (std.score>=90) a="A";
    else if (std.score>=80) a="B";
    else if (std.score>=70) a="C";
    else a="D";
    return a;
}

function getRec(std:Student):Recommendation {
    let a:Recommendation
    if (std.score>=90 && std.attendance>=90) a="Excellent";
    else if (std.score>=75 && std.attendance>=90) a="Good";
    else if (std.score>=75 && std.attendance<90) a="Improve Attendance";
    else a="Improve Academic Performance";
    return a;
}

function getPass(std:Student) {
    let a:PassStatus; 
    if (getRec(std)=="Excellent"||getRec(std)=="Good") a="Pass";
    else a="Fail";
    return a;
}

function processStudents<T>(stds:Student[], fn: (std:Student)=>T):T[] {
    let a:T[] = [];
    stds.forEach(s => {a.push(fn(s))});
    return a;
}

console.log(`======= Pass/Fail =======`);
console.log(processStudents(students, getPass));
console.log(`======= Academic Performance =======`);
console.log(processStudents(students, getAc));
console.log(`======= Attendance =======`);
console.log(processStudents(students, getAtt));
console.log(`======= Fianl Recommendation =======`);
console.log(processStudents(students, getRec));