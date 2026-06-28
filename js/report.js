let records = JSON.parse(localStorage.getItem("healthRecords")) || [];

const tableBody = document.getElementById("tableBody");

function loadTable(){

tableBody.innerHTML="";

records.forEach((record,index)=>{

tableBody.innerHTML += `

<tr>

<td>${record.name}</td>

<td>${record.age}</td>

<td>${record.gender}</td>

<td>${record.height} cm</td>

<td>${record.weight} kg</td>

<td>${record.bp}</td>

<td>${record.water} L</td>

<td>${record.sleep} hrs</td>

<td>${record.exercise} min</td>

<td>

<button class="delete-btn"
onclick="deleteRecord(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

function deleteRecord(index){

if(confirm("Delete this record?")){

records.splice(index,1);

localStorage.setItem("healthRecords",JSON.stringify(records));

loadTable();

}

}

function searchRecord(){

let input=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#tableBody tr");

rows.forEach(row=>{

let name=row.cells[0].textContent.toLowerCase();

row.style.display=name.includes(input) ? "" : "none";

});

}

loadTable();