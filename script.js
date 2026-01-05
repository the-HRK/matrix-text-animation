let p  = document.querySelector('p');
let text = p.innerText;
 let charaters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+{}|:<>?-=[];',./`~";
let iterations = 0;

function randomText(){
    let str = text.split("").map((char, index) => {
        if(index < iterations){
            return char;
        }
       return charaters.split("")[Math.floor(Math.random() * charaters.length)];
       
    }).join("");
    iterations += 1/3;
    p.innerText = str;

}

p.addEventListener('click', () => {
    setInterval(randomText, 30);
});

