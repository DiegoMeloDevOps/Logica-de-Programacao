function hello(tag,texto){
    let ola = document.querySelector(tag);
    ola.innerHTML = texto;
}

hello("h1","Olá Mundo");