const utenti = ["ciccioGamer", "icardi", "khaby", "rocco", "anna"];
const password = ["ciccio1", "wandanara", "tiktok", "siffredi33" , "tatangelo"];

function showPassword(){
    let but = document.getElementById("passwordVisibility");
    let pw = document.getElementById("passwordInput");
    but.classList.toggle("bi-eye");
    but.classList.toggle("bi-eye-slash-fill");
    if(pw.type == "text"){
        pw.type = "password";
    }else pw.type = "text";
}

function login(){
    let un = document.getElementById("usernameInput");
    let pw = document.getElementById("passwordInput");
    
}

function loginOutcome(){
    
}