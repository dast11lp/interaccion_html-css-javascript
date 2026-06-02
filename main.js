

let texto = document.getElementById("contador");

let btn_add = document.getElementById("btn-add");
let btn_rem = document.getElementById("btn-remove");

let c = 0;

btn_add.addEventListener('click', ()=>{
    c++;
    texto.innerHTML = c;
    changeColor();
});

btn_rem.addEventListener('click',()=>{
    c--;
    texto.innerHTML = c;
    changeColor();
})

function changeColor(){
    if(c < 10){
        texto.style.color = 'black';
    }
    else{
        texto.style.color = 'red';
    }
};