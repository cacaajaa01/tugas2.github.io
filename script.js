let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks(){

let list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

let span=document.createElement("span");
span.textContent=task.text;

if(task.done){
span.classList.add("completed");
}

span.onclick=function(){
task.done=!task.done;
saveTasks();
renderTasks();
};

let del=document.createElement("button");
del.textContent="🗑";
del.className="delete";

del.onclick=function(){
tasks.splice(index,1);
saveTasks();
renderTasks();
};

li.appendChild(span);
li.appendChild(del);

list.appendChild(li);

});

updateProgress(); // update progress setiap render

}

function addTask(){

let input=document.getElementById("taskInput");
let text=input.value;

if(text===""){
alert("Tugas tidak boleh kosong");
return;
}

tasks.push({text:text,done:false});

input.value="";

saveTasks();
renderTasks();

}

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateProgress(){

let total = tasks.length;
let selesai = tasks.filter(task => task.done).length;

let persen = 0;

if(total > 0){
persen = (selesai / total) * 100;
}

document.getElementById("progressBar").style.width = persen + "%";

}

function toggleDarkMode(){
document.body.classList.toggle("dark");
}

renderTasks();
