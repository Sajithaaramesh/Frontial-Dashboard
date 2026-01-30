let projects = JSON.parse(localStorage.getItem("projects")) || [];
let filteredProjects = [];
let currentPage = 1;
const rowsPerPage = 10;
let editIndex = null;
let deleteIndex = null;
let taskSortAsc = true;
let chartRef = null;

/* ===== ELEMENTS ===== */
const tableBody = document.getElementById("projectTable");
const pageInfo = document.getElementById("pageInfo");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const statusFilter = document.getElementById("statusFilter");

const profileImg = document.getElementById("profileImg");
const dropdown = document.getElementById("profileDropdown");
const signOutBtn = document.getElementById("signOutBtn");

const logoutModal = document.getElementById("logoutModal");
const confirmLogout = document.getElementById("confirmLogout");
const cancelLogout = document.getElementById("cancelLogout");

const projectModal = document.getElementById("projectModal");
const addBtn = document.getElementById("addBtn");
const saveProjectBtn = document.getElementById("saveProjectBtn");

const deleteModal = document.getElementById("deleteModal");
const confirmDelete = document.getElementById("confirmDelete");

/* ===== PROFILE DROPDOWN ===== */
profileImg.onclick = () =>
dropdown.style.display =
dropdown.style.display === "block" ? "none" : "block";

document.onclick = e => {
if (!e.target.closest(".profile"))
dropdown.style.display = "none";
};

/* ===== LOGOUT MODAL ===== */
signOutBtn.onclick = e => {
e.preventDefault();
logoutModal.style.display = "flex";
};

confirmLogout.onclick = () => {
localStorage.clear();
sessionStorage.clear();
location.href = "login.html";
};

cancelLogout.onclick = () =>
logoutModal.style.display = "none";

/* ===== STORAGE ===== */
function saveStorage(){
localStorage.setItem("projects", JSON.stringify(projects));
}

/* ===== FILTER ===== */
function applyFilter(){
const v = statusFilter.value;
filteredProjects = v==="All"
? projects
: projects.filter(p=>p.status===v);
}

statusFilter.onchange = ()=>{
currentPage=1;
refreshAll();
};

/* ===== TABLE ===== */
function displayTable(){
tableBody.innerHTML="";
const start=(currentPage-1)*rowsPerPage;
const end=start+rowsPerPage;

filteredProjects.slice(start,end).forEach((p,i)=>{
let cls =
p.status==="Completed"?"completed":
p.status==="Pending"?"pending":"in-progress";

tableBody.innerHTML+=`
<tr>
<td>${p.id}</td>
<td>${p.project}</td>
<td><span class="status ${cls}">${p.status}</span></td>
<td>${p.task}</td>
<td>
<button onclick="editProject(${start+i})">Edit</button>
<button onclick="askDelete(${start+i})">Delete</button>
</td>
</tr>`;
});
updatePagination();
}

/* ===== PAGINATION ===== */
function updatePagination(){
const total=Math.ceil(filteredProjects.length/rowsPerPage)||1;
pageInfo.textContent=`Page ${currentPage} of ${total}`;
prevBtn.disabled=currentPage===1;
nextBtn.disabled=currentPage===total;
}

prevBtn.onclick=()=>{
if(currentPage>1){currentPage--;displayTable();}
};
nextBtn.onclick=()=>{
if(currentPage<Math.ceil(filteredProjects.length/rowsPerPage)){
currentPage++;displayTable();}
};

/* ===== SORT ===== */
function sortByTask(){
filteredProjects.sort((a,b)=>
taskSortAsc? a.task-b.task : b.task-a.task);
taskSortAsc=!taskSortAsc;
displayTable();
}

/* ===== ADD / EDIT ===== */
addBtn.onclick=()=>{
editIndex=null;
projectModal.style.display="flex";
};

function editProject(i){
editIndex=i;
const p=filteredProjects[i];
projectName.value=p.project;
taskCount.value=p.task;
statusInput.value=p.status;
projectModal.style.display="flex";
}

saveProjectBtn.onclick=()=>{
const name=projectName.value;
const task=Number(taskCount.value);
const status=statusInput.value;

if(editIndex!==null){
filteredProjects[editIndex].project=name;
filteredProjects[editIndex].task=task;
filteredProjects[editIndex].status=status;
}else{
projects.push({
id: projects.length+1,
project:name,
task:task,
status:status
});
}

saveStorage();
closeModal();
refreshAll();
};

function closeModal(){
projectModal.style.display="none";
projectName.value="";
taskCount.value="";
}

/* ===== DELETE ===== */
function askDelete(i){
deleteIndex=i;
deleteModal.style.display="flex";
}

confirmDelete.onclick=()=>{
projects.splice(deleteIndex,1);
saveStorage();
deleteModal.style.display="none";
refreshAll();
};

/* ===== CHART ===== */
function createBarChart(){
if(chartRef) chartRef.destroy();

const names=[], totals=[];
projects.forEach(p=>{
const idx=names.indexOf(p.project);
if(idx===-1){
names.push(p.project);
totals.push(p.task);
}else totals[idx]+=p.task;
});

chartRef=new Chart(taskBarChart,{
type:"bar",
data:{labels:names,
datasets:[{label:"Total Tasks",data:totals}]},
options:{responsive:true,maintainAspectRatio:false}
});
}

/* ===== REFRESH ALL ===== */
function refreshAll(){
applyFilter();
displayTable();
createBarChart();
}

/* ===== INIT ===== */
refreshAll();
