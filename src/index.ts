console.log("hello insharah");

console.log("hello");

let btn = document.getElementById("btn") as HTMLButtonElement
let inp = document.getElementById("inp") as HTMLInputElement;
console.log(btn.type);

btn.addEventListener("click", () => {

    let inptValue = parseInt(inp.value)
    console.log(inptValue);

    if (inptValue % 2 === 0) {
        alert("Given Number is Even")
        
    }else{
        alert("Given Number Is Odd.")
    }



})
