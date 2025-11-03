const workers = [
  { name: "Alice Johnson", status: "Active", department: "Engineering" },
  { name: "Bob Smith", status: "Inactive", department: "Marketing" },
  { name: "Charlie Davis", status: "Active", department: "Finance" },
  { name: "Diana Lee", status: "Active", department: "Human Resources" },
  { name: "Ethan Clark", status: "On Leave", department: "Operations" },
  { name: "Fiona White", status: "Active", department: "Engineering" },
  { name: "George Hall", status: "Inactive", department: "Sales" },
  { name: "Hannah Lewis", status: "Active", department: "Customer Support" },
  { name: "Ian Walker", status: "Active", department: "IT" },
  { name: "Julia Roberts", status: "On Leave", department: "Finance" },
  { name: "Kevin Turner", status: "Active", department: "Marketing" },
  { name: "Laura King", status: "Inactive", department: "Operations" },
  { name: "Michael Young", status: "Active", department: "Engineering" },
  { name: "Nina Scott", status: "Active", department: "Sales" },
  { name: "Oliver Adams", status: "On Leave", department: "Human Resources" }
];
uniqueArray=[...new Set(workers.map(w=>w.department))]
let select=document.querySelector("#departments")
uniqueArray.forEach (department=>{
    let option=document.createElement("option")
    option.value=department
    option.textContent=department
    select.appendChild(option)
})

let workerList=document.querySelector("#workerList")
let selectedDepartment=null;

select.addEventListener("change",function(){
  selectedDepartment=this.value
  let filtered=workers.filter(w=>w.department===selectedDepartment)
    workerList.innerHTML = "";
  filtered.forEach  (worker=>{
    let li=document.createElement("li")
    li.innerHTML  = `Name: ${worker.name}<br>Status: ${worker.status}<br>Department: ${worker.department}`;
    workerList.appendChild(li)
  })
})

////////////////////////////////////////////////////////////////////////////

let input=document.querySelector("input")
input.addEventListener("input",function(ev){
let worker=workers.find(n=>n.name===ev.target.value);
  workerList.innerHTML=""
  let li=document.createElement("li")
    li.innerHTML  = `Name: ${worker.name}<br>Status: ${worker.status}<br>Department: ${worker.department}`;
  workerList.appendChild(li)
})