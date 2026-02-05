const students = [
  {roll: 1, name: "Ali", subjects: [
    {subject:"Math", marks:[85,90,88,92,87], pass:40},
    {subject:"Physics", marks:[80,82,85,88,86], pass:40},
    {subject:"Chemistry", marks:[75,78,74,80,77], pass:40},
    {subject:"English", marks:[90,92,94,89,95], pass:40},
    {subject:"Computer", marks:[88,84,86,90,85], pass:40},
  ]},
  {roll: 2, name: "Sara", subjects: [
    {subject:"Math", marks:[78,85,80,82,88], pass:40},
    {subject:"Physics", marks:[70,72,74,76,78], pass:40},
    {subject:"Chemistry", marks:[65,68,70,72,74], pass:40},
    {subject:"English", marks:[82,85,88,84,86], pass:40},
    {subject:"Computer", marks:[88,86,85,87,90], pass:40},
  ]},
  {roll: 3, name: "Ahmed", subjects: [
    {subject:"Math", marks:[90,92,94,89,95], pass:40},
    {subject:"Physics", marks:[88,90,85,87,92], pass:40},
    {subject:"Chemistry", marks:[85,87,82,84,88], pass:40},
    {subject:"English", marks:[92,94,90,91,95], pass:40},
    {subject:"Computer", marks:[90,92,94,89,93], pass:40},
  ]},
  {roll: 4, name: "Fatima", subjects: [
    {subject:"Math", marks:[70,75,72,78,74], pass:40},
    {subject:"Physics", marks:[68,70,72,69,71], pass:40},
    {subject:"Chemistry", marks:[65,68,70,66,67], pass:40},
    {subject:"English", marks:[75,78,72,74,76], pass:40},
    {subject:"Computer", marks:[80,82,78,79,81], pass:40},
  ]},
  {roll: 5, name: "Hassan", subjects: [
    {subject:"Math", marks:[88,84,86,90,85], pass:40},
    {subject:"Physics", marks:[82,80,85,87,83], pass:40},
    {subject:"Chemistry", marks:[78,75,80,82,79], pass:40},
    {subject:"English", marks:[85,88,86,84,87], pass:40},
    {subject:"Computer", marks:[90,92,88,89,91], pass:40},
  ]},
  {roll: 6, name: "Ayesha", subjects: [
    {subject:"Math", marks:[92,90,95,93,96], pass:40},
    {subject:"Physics", marks:[88,90,92,89,91], pass:40},
    {subject:"Chemistry", marks:[85,87,88,86,90], pass:40},
    {subject:"English", marks:[90,92,94,91,93], pass:40},
    {subject:"Computer", marks:[95,96,94,92,97], pass:40},
  ]},
  {roll: 7, name: "Usman", subjects: [
    {subject:"Math", marks:[65,70,68,72,69], pass:40},
    {subject:"Physics", marks:[60,62,65,61,63], pass:40},
    {subject:"Chemistry", marks:[58,60,62,59,61], pass:40},
    {subject:"English", marks:[70,72,68,69,71], pass:40},
    {subject:"Computer", marks:[75,78,72,74,76], pass:40},
  ]},
  {roll: 8, name: "Zainab", subjects: [
    {subject:"Math", marks:[80,82,85,88,86], pass:40},
    {subject:"Physics", marks:[78,80,82,79,81], pass:40},
    {subject:"Chemistry", marks:[75,78,76,77,79], pass:40},
    {subject:"English", marks:[85,87,86,88,84], pass:40},
    {subject:"Computer", marks:[88,90,87,89,91], pass:40},
  ]},
  {roll: 9, name: "Bilal", subjects: [
    {subject:"Math", marks:[75,78,74,80,77], pass:40},
    {subject:"Physics", marks:[70,72,68,74,71], pass:40},
    {subject:"Chemistry", marks:[65,68,66,70,67], pass:40},
    {subject:"English", marks:[80,82,78,79,81], pass:40},
    {subject:"Computer", marks:[85,87,82,84,86], pass:40},
  ]},
  {roll: 10, name: "Noor", subjects: [
    {subject:"Math", marks:[85,87,88,90,89], pass:40},
    {subject:"Physics", marks:[80,82,85,83,86], pass:40},
    {subject:"Chemistry", marks:[78,80,82,79,81], pass:40},
    {subject:"English", marks:[88,90,87,89,91], pass:40},
    {subject:"Computer", marks:[92,94,90,91,95], pass:40},
  ]},
];

const tableBody = document.getElementById('student-table');
const rollInput = document.getElementById('rollInput');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');
const studentInfo = document.getElementById('student-info');

function calculateGrade(percentage){
  if(percentage >= 90) return 'A+';
  if(percentage >= 80) return 'A';
  if(percentage >= 70) return 'B';
  if(percentage >= 60) return 'C';
  if(percentage >= 50) return 'D';
  return 'F';
}

function displayStudent(student){
  tableBody.innerHTML = '';
  studentInfo.innerHTML = `Name: ${student.name} | Roll No: ${student.roll}`;
  
  student.subjects.forEach(sub => {
    const total = sub.marks.reduce((a,b)=>a+b,0);
    const percentage = (total / (sub.marks.length*100) * 100).toFixed(2);
    const grade = calculateGrade(percentage);
    const status = sub.marks.every(m => m >= sub.pass) ? 'Pass' : 'Fail';

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${sub.subject}</td>
      <td>${sub.marks[0]}</td>
      <td>${sub.marks[1]}</td>
      <td>${sub.marks[2]}</td>
      <td>${sub.marks[3]}</td>
      <td>${sub.marks[4]}</td>
      <td class="passing">${sub.pass}</td>
      <td>${grade}</td>
      <td>${percentage}%</td>
      <td class="${status==='Pass' ? 'status-pass':'status-fail'}">${status}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Search
searchBtn.addEventListener('click',()=>{
  const roll = rollInput.value;
  const student = students.find(s => s.roll == roll);

  if(student){
    displayStudent(student);
  }else{
    tableBody.innerHTML = '<tr><td colspan="10">No student found</td></tr>';
    studentInfo.innerHTML = '';
  }
});

// Reset
resetBtn.addEventListener('click',()=>{
  rollInput.value='';
  tableBody.innerHTML='';
  studentInfo.innerHTML='';
});
