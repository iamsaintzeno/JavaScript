const todoList = [
] ;
function renderTodoList() {

    let todoListHtml = '';
    for (let i = 0; i < todoList.length; i++) {
        const todoObject = todoList[i];
        // const name = todoObject.name ;
        // const dueDate = todoObject.dueDate ;
        const {name , dueDate} = todoObject ;
        
        const html = 
            `<div>${name}</div>
        <div>${dueDate}</div>  
        <button onclick="
            todoList.splice(${i},1) ;
            renderTodoList() ;
        "
        >Delete</button>
        `;
        todoListHtml += html;
    }

    

    document.querySelector('.js-todo-list').innerHTML = todoListHtml;
}

function addTodo(){
    const InputElement = document.querySelector('.js-name-input');
    const dateInputElement = document.querySelector('.js-due-date') ;
    const name = InputElement.value ;
    const dueDate = dateInputElement.value ;
    todoList.push({name , dueDate});
    InputElement.value = '' ;
    renderTodoList();
}