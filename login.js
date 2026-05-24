const container = document.getElementById("container");
const sign_in = document.getElementById("login");
const sign_up = document.getElementById("register");
sign_up.addEventListener( 'click' , () =>{
    container.classList.add("active");
});
sign_in.addEventListener( 'click',()=>{
    container.classList.remove('active');
});