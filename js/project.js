const navbar = document.getElementById("nav-bar");
const list = document.querySelector('.list');
const close = document.getElementById('close');
// navbar.addEventListener("click",()=>{
//     if(trees.classList.contains('toggle') ){
//         trees.classList.remove('toggle')
//     } else{
//         trees.classList.add('toggle')
//     }
// })

// navbar.addEventListener('click', toogle)
// function toogle(){
// if(trees.classList.contains('toggle')){
//     trees.classList.remove('toggle')
// } else{
//     trees.classList.add('toggle')
// }
// }
 navbar.addEventListener("click" , trees)
function trees(){
    if(navbar){
        list.classList.add('toggle')
    }
}
close.addEventListener("click" , remove)
function remove(){
    if(close){
        list.classList.remove('toggle')
    }
}

const counter = document.querySelector('.counter');
const count = document.querySelector('.count');

count.foreee





