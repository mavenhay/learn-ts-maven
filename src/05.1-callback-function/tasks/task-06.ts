/**
 * A company has employee salary data below.
 * The HR department wants to process the same employee data using different rules.
 * For example:
 * - Calculate final salary.
 * - Determine bonus eligibility.
 * - Generate employee performance status.
 * 
 * Bonus rules:
 * - Performance ≥ 90 → 15% of salary and status is "Exceeds Expectations"
 * - Performance ≥ 80 → 10% of salary and status is "Meets Expectations"
 * - Performance ≥ 70 → 5% of salary and status is "Needs Improvement"
 * - Below 70 → no bonus and status is "Unsatisfactory"
 * 
 * TASK:
 * Create a reusable function that accepts:
 * - employee array
 * - callback function
 * 
 * The callback should determine what operation is performed on each employee.
 * Students should create at least three callbacks below.
 * The processing function should not contain the HR business rules.
 */
type Employee = {
    name: string
    salary: number
    performance: number
}
type PERFORMANCE_STATUS = "Exceeds Expectations" | "Meets Expectations" | "Needs Improvement" | "Unsatisfactory"
type EMPLOYEE_BONUS = Employee & { bonus: number }
type EMPLOYEE_PERFORMANCE = Employee & { status: PERFORMANCE_STATUS }

const employees: Employee[] = [
    { name: "Alya", salary: 5000000, performance: 92 },
    { name: "Budi", salary: 6500000, performance: 78 },
    { name: "Citra", salary: 7200000, performance: 88 },
    { name: "Dimas", salary: 4500000, performance: 95 },
    { name: "Eka", salary: 8000000, performance: 69 }
];

function logic<T>(selectedEmployee: Employee,...args:T[]):T {
    let a:T;
    if (selectedEmployee.performance>=90) a=args[0];
    else if (selectedEmployee.performance>=80) a=args[1];
    else if (selectedEmployee.performance>=70) a=args[2];
    else a=args[3];
    return a
}

function calculateFinalSalary(selectedEmployee: Employee,func: (emp:Employee, ...args:number[])=>number): EMPLOYEE_BONUS {
    // implementation: this function return employee data with bonus and updated final salary
    return {...selectedEmployee, bonus:func(selectedEmployee, 0.15*selectedEmployee.salary,0.10*selectedEmployee.salary,0.05*selectedEmployee.salary,0)};
}
function getPerformanceStatus(selectedEmployee: Employee, func: (emp:Employee, ...args:PERFORMANCE_STATUS[])=>PERFORMANCE_STATUS): EMPLOYEE_PERFORMANCE {
    return {...selectedEmployee, status:func(selectedEmployee, "Exceeds Expectations","Meets Expectations","Needs Improvement","Unsatisfactory")};
}

function employeeProcess<T,U>(
    arr: Employee[],
    callback: (employee: Employee,func: (emp:Employee, ...args:T[])=>T) => U
): U[] {
    let a:U[] = [];
    arr.forEach((e)=>a.push(callback(e, logic)));
    return a;
}

const employeeWithFinalSalary = employeeProcess(employees, calculateFinalSalary)
const employeeWithPerformanceStatus = employeeProcess(employees, getPerformanceStatus)

console.log(`====== EMPLOYEES WITH FINAL SALARY + BONUS ======`);
console.log({ employees: employeeWithFinalSalary })
console.log(`====== EMPLOYEES WITH PERFORMANCE STATUS ======`);
console.log({ employees: employeeWithPerformanceStatus })

