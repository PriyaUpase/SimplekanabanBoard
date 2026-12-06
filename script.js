

const taskbutton= document.getElementById("taskbutton")
const head1 = document.getElementById("head");
const td1 = document.getElementById("td1");
const td2 = document.getElementById("td2");
const td3 = document.getElementById("td3");
const list1 =document.getElementById("list1");
const addinput =document.getElementById("addinput");
const lists = document.querySelectorAll(".list");

//template literls
let heading ="Simple KanBan Board";
 head1.textContent =`${heading}`
//displating heading through array
 let process =[{p1:"To Do"}, {p2:"In Process"}, {p3:"Done"}];
 td1.textContent= process[0].p1;
 td2.textContent=process[1].p2;
  td3.textContent=process[2].p3;

taskbutton.addEventListener("click", addtask);

function addtask(){
if (addinput.value.trim()!=""){

     let card = document.createElement("div");
card.className ="card";
card.draggable= true;
card.textContent =  addinput.value;
addinput.value=  "" ;
//creating delete button by js
let dltbutton = document.createElement("button");
dltbutton.className= "delete" ;
dltbutton.textContent ="DELETE"//will be shown<h1></h1>
dltbutton.addEventListener("click",function(){
card.remove();
})

list1.appendChild(card);
card.appendChild(dltbutton);
}


}




// to find wchich card is picking
let pickcard ;
lists.forEach(function(list){
list.addEventListener("dragstart", function(event){
     pickcard = event.target.closest(".card");// finds the complete card containing that text.
})
})
//to drop card
let dropcard;
lists.forEach(function(list){
list.addEventListener("drop", function(event){
       event.preventDefault();//browswer will nor allow drag default so to make it 
list.appendChild(pickcard);
})
})

//to identify coloumn
lists.forEach(function(list){
    list.addEventListener("dragover", function(event){
        event.preventDefault();
    });
});



  




