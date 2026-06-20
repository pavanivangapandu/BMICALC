



//input elements to use in js using ids in html
let height=document.getElementById("height");
let weight=document.getElementById("weight");
//output elements
let bmi=document.getElementById("BMI");
let category=document.getElementById("category");
//calculation elements
let calculate=document.getElementById("calculate");
let clear=document.getElementById("clear");
//units
let heightUnit=document.getElementById("height-unit");
let weightUnit=document.getElementById("weight-unit");

//logic for calculate button
calculate.addEventListener("click",function(){

  //converting string(input box) to number
  let h=Number(height.value);
  let w=Number(weight.value);
  //validation
  if(h<=0 || w<=0){
    alert("Please enter valid values");
    return;
  }
  //convert height to meter
  if(heightUnit.value=="cm"){
    h=h/100;
  }
  else if(heightUnit.value=="feet"){
    h=h*0.3048;
  }
  //BMI Calculation
  let result = w/(h*h);
  //roundOff and convert into strinng
  result=result.toFixed(2);
  bmi.innerText=result;

  //Category Calculation
  if(result < 18.5){
    category.innerText="Underweight";
    category.style.color = "blue";
  }
  else if(result < 25){
    category.innerText="Normal";
    category.style.color = "green";
  }
  else if(result < 30){
    category.innerText="Overweight";
    category.style.color = "orange";
  }
  else{
    category.innerText="Obese";
    category.style.color = "red";
  }
});

//logic for clear button
clear.addEventListener("click",function(){
  height.value="";
  weight.value="";
  bmi.innerText="";
  category.innerText="";
  category.style.color = "black";
});
