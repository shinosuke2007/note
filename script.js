let btn = document.getElementById("btn");
let form = document.getElementById("form-note");
let notes = document.querySelectorAll(".input-box")

btn.addEventListener("click" ,function(){
    let inputbox = document.createElement("p");
    let img = document.createElement("img")
    img.src = ("trash-bin.png");
    inputbox.setAttribute("contenteditable", "true");
    inputbox.className = ("input-box");
    form.appendChild(inputbox).appendChild(img);
    saveData()

})


form.addEventListener("click",function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
    }
    saveData()
})



function saveData(){
    localStorage.setItem("data", form.innerHTML);
}

function showData(){
    form.innerHTML = localStorage.getItem("data", form.innerHTML);
}


showData()