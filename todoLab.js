function addTask(){
    const input=document.getElementById("taskInput")
    const taskText=input.value.trim()
    if (taskText!==""){
        const ul=document.getElementById("todoList")
        const li=document.createElement("li")
        const task=document.createElement("span")
        task.textContent=taskText
        const editButton=document.createElement("button")
        editButton.textContent="Edit"
        const deleteButton=document.createElement("button")
        deleteButton.textContent="Delete"
        editButton.onclick = () => editTask(task);
        deleteButton.onclick = () => deleteTask(li);
        li.appendChild(task)
        li.appendChild(editButton)
        li.appendChild(deleteButton)
        ul.appendChild(li)
    }
    else{
        alert("the text is empty!!")
    }
    input.value=""
}
function editTask(task){
    const userInput=prompt("Enter the new version of the task",task.textContent)
    const edit=userInput.trim()
    if (edit!=="" && userInput!= null){
        task.textContent=edit
    }
}
function deleteTask(li){
    const wholeList=document.getElementById("todoList")
    wholeList.removeChild(li)
}

