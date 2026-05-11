function getInfo(){

  //alert("Testing GetInfo");
  let name = prompt("Enter Name: ");
  let favFood = prompt("Fav Food: ");

  if(name == "" || favFood == ""){
    document.getElementById("secId").innerHTML= 
    `<h2>Input Empty</h2>`
  }else{
    document.getElementById("secId").innerHTML= 
    `<h2>My name is ${name}. I like ${favFood}</h2>`

  }
}