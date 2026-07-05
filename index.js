// console.log("Hello");
// function Name(name = "unknow") {
//     console.log("My name is "+ name);
    
// }
// Name("Arslan")
function student(name = "Unknown",age = 18) {
    console.log(`My name is ${name} and my age is ${age}`);
}
student("Mawiyah", 14)
student("Arslan")

function shop(owner = " No Owner", item = " No item") {
    console.log("Owner :" + owner);
    console.log("Item :" + item);
    
    
}
shop("Arslan","Leptop")
shop("Sami")
shop()