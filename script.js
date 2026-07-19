const itemInput = document.getElementById("add-list");
const addButton = document.getElementById("add-button");
const shoppingList = document.getElementById("shoppingList");

//Adding Items
addButton.addEventListener('click',() =>{
    const itemText = itemInput.value.trim();
    if(itemText === ""){
        alert("Please enter an item");
        return;
    }
    createListItem(itemText);
    itemInput.value = "";
    itemInput.focus();

});
function createListItem(text){
    const li=document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    //Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    //Remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    
    //Remove Functionality
    removeButton.addEventListener('click',() => {
        shoppingList.removeChild(li);
    });
 
    //Edit functionality
    editButton.addEventListener('click', () => {
        if(editButton.textContent === "Edit")
        {
            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = span.textContent;

            li.replaceChild(editInput,span);

            editButton.textContent = "Save";
        }else{
            const editInput = li.querySelector("input");
            
            span.textContent = editInput.value.trim();
            
            li.replaceChild(span, editInput);

            editButton.textContent = "Edit";
        }

    });
    li.appendChild(span);
    li.appendChild(editButton);
    li.appendChild(removeButton);

    shoppingList.appendChild(li);
}
