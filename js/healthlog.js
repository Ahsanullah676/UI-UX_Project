const form = document.getElementById("healthForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const record = {

name:document.getElementById("name").value,

age:document.getElementById("age").value,

gender:document.getElementById("gender").value,

height:document.getElementById("height").value,

weight:document.getElementById("weight").value,

bp:document.getElementById("bp").value,

water:document.getElementById("water").value,

sleep:document.getElementById("sleep").value,

exercise:document.getElementById("exercise").value,

notes:document.getElementById("notes").value

};

let records = JSON.parse(localStorage.getItem("healthRecords")) || [];

records.push(record);

localStorage.setItem("healthRecords", JSON.stringify(records));

alert("Record Saved Successfully!");

form.reset();

});