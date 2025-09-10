const notesContainer = document.querySelector(".notes-container"); 
const createBtn = document.querySelector(".btn"); 
let notes = document.querySelectorAll(".input-box"); 

function showNotes() { 
    let savedNotes = localStorage.getItem("notes"); 
    if (savedNotes) { 
        notesContainer.innerHTML = savedNotes; 
    } 
} 
showNotes(); 

function updateStorage() { 
    let notes = document.querySelectorAll(".input-box"); 
    let data = ""; 
    notes.forEach(note => { 
        if (note.textContent.trim() !== "") { 
            data += note.outerHTML; 
        } 
    }); 
    localStorage.setItem("notes", data); 
} 

createBtn.addEventListener("click", () => { 
    let inputBox = document.createElement("p"); 
    let img = document.createElement("img"); 
    inputBox.className = "input-box"; 
    inputBox.setAttribute("contenteditable", "true"); 
    img.src = "images/delete.png"; 
    inputBox.appendChild(img); 
    notesContainer.appendChild(inputBox); 
    updateStorage(); 
}); 

notesContainer.addEventListener("click", function (e) { 
    if (e.target.tagName === "IMG") { 
        e.target.parentElement.remove(); 
        updateStorage(); 
    } else if (e.target.tagName === "P") { 
        notes = document.querySelectorAll(".input-box"); 
        notes.forEach(nt => { 
            nt.onkeyup = function () { 
                updateStorage(); 
            } 
        }); 
    } 
}); 

document.addEventListener("keydown", event => { 
    if (event.key === "Enter") { 
        document.execCommand("insertLineBreak"); 
        event.preventDefault(); 
    } 
}); 
