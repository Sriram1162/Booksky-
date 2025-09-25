var addbtn=document.getElementById("addbtn");
var overlay=document.querySelector(".overlay");
var popupbox=document.querySelector(".popupbox");
addbtn.addEventListener("click",()=>{
    overlay.style.display="block";
    popupbox.style.display="block";

});
const popupaddbtn=document.getElementById("popup-addbtn");
const popupremovebtn=document.getElementById("popup-removebtn");
popupremovebtn.addEventListener("click",(event)=>{
    event.preventDefault();
    overlay.style.display="none";
    popupbox.style.display="none";

});
var bookname=document.getElementById("bookname");
var bookauthor=document.getElementById("bookauthor");
var description=document.getElementById("description");
var container=document.querySelector(".container");
popupaddbtn.addEventListener("click",(event)=>{
    event.preventDefault();
    const div=document.createElement("div");
    div.setAttribute("class","book-container");
    div.innerHTML=`<h2>${bookname.value}</h2>
    <h5>${bookauthor.value}</h5>
    <p>${description.value}</p>
    <button id="delete-btn">Delete</button>`;
    container.append(div);
    overlay.style.display="none";
    popupbox.style.display="none";
});
function dele(e){
    e.target.parentElement.remove();
}

