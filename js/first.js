let display=document.querySelector("#inputBox")
let buttons=document.querySelectorAll("button")
let string=""


buttons.forEach((btn) =>{
    btn.addEventListener("click",(e) => {
        if(e.target.innerHTML=="="){
            string= eval(string);
            display.value=string;
        }else if(e.target.innerHTML=="AC"){
            string="";
            display.value=string;
        }
        else if(e.target.innerHTML=="DEL"){
            string=display.value.pop();
            display.value=string;
        }
        else{
        console.log(e.target);
        string = string+e.target.innerHTML;
        display.value=string;
        }
    });
});







// // let display=document.querySelector("#inputBox")
// // let buttons=document.querySelectorAll("button")
// // let string=""

// // buttons.forEach((btn) => {
// //     btn.addEventListener("click", (e) => {
// //         if(e.target.innerHTML=="="){
// //             string=eval(string);
// //             display.value=string;
// //         }else if(e.target.innerHTML=="AC"){
// //             string="";
// //             display.value=string;
// //         }else{
// //             console.log(e.target);
// //         }
// //     });
// });







