var add = document.querySelector(".add")
var type= document.querySelector(".type")
var overlay = document.querySelector(".overlay")
var cancel =document.getElementById("cancel")

add.addEventListener("click",function(){
  type.style.display="block"
  overlay.style.display="block"

})
cancel.addEventListener("click",function(){
  type.style.display="none"
  overlay.style.display="none"

})
var task = document.querySelector(".task")
var enter= document.getElementById("enter")
var title= document.getElementById("title")
var author= document.getElementById("author")
var discription= document.getElementById("discription")

enter.addEventListener("click",function(){
  if(title.value || author.value ||discription.value ){
    var ff= document.createElement("div")
    ff.setAttribute('class',"output")
    ff.innerHTML=`<h2>${title.value}</h2><h5>${author.value}</h5><p>${discription.value}</p><button class="delete" onclick="delete1(event)">delete</button>`
    task.append(ff)
    type.style.display="none"
    overlay.style.display="none"
  }
})
function delete1(event){
  event.target.parentElement.remove()
}