const notesContainer = document.querySelector(".notes-container");
const createNoteBtn = document.querySelector(".create-note-btn");
let notes = document.querySelector(".input-box");

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();

function updatesStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

createNoteBtn.addEventListener("click", ()=> {
    let inputBox = document.createElement("p");
    let img = document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");
    img.src = "./images/delete.png";
    notesContainer.appendChild(inputBox).appendChild(img);
})

notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        updatesStorage();
    } 
    else if(e.target.tagName === "P") {
        notes = document.querySelectorAll(".input-box");
        notes.forEach(nt => {
            nt.onkeyup = function() {
                updatesStorage();
            }
        });
    }
})

document.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        document.execCommand("insertLineBreak");
        e.preventDefault();
    }
})