function calculateGrade(){

let m1 = Number(document.getElementById("sub1").value);
let m2 = Number(document.getElementById("sub2").value);
let m3 = Number(document.getElementById("sub3").value);
let m4 = Number(document.getElementById("sub4").value);
let m5 = Number(document.getElementById("sub5").value);

if(
m1<0 || m1>100 ||
m2<0 || m2>100 ||
m3<0 || m3>100 ||
m4<0 || m4>100 ||
m5<0 || m5>100
){
alert("Please enter marks between 0 and 100");
return;
}

let total = m1 + m2 + m3 + m4 + m5;

let average = total / 5;

let grade="";

if(average>=90){
grade="A";
}
else if(average>=75){
grade="B";
}
else if(average>=60){
grade="C";
}
else if(average>=40){
grade="D";
}
else{
grade="Fail";
}

document.getElementById("output").innerHTML=
`
<p><strong>Total :</strong> ${total}</p>
<p><strong>Average :</strong> ${average.toFixed(2)}</p>
<p><strong>Grade :</strong> ${grade}</p>
`;

}