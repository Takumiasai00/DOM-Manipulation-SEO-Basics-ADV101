// Function to change the paragraph text
function changeText() {
    document.getElementById("myText").innerText = "Gaming sharpens my mind and improves teamwork skills!";
}

// Function to add a new list item
function addListItem() {
    let ul = document.getElementById("gameList");
    let li = document.createElement("li");
    li.innerText = "Counter-Strike";
    ul.appendChild(li);
}

// Function to remove the last element in the list
function removeElement() {
    let ul = document.getElementById("gameList");
    if (ul.lastChild) {
        ul.removeChild(ul.lastChild);
    }
}
