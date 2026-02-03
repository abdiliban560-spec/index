// let username = document.getElementById("username");
// let nameHint = document.getElementById("nameHint");
// let voteBtn = document.getElementById("voteBtn");
// let candidate = document.getElementById("candidate");
// let message = document.getElementById("message");
// let connector = document.getElementById("connector");
// let candate = document.getElementById("candate");

// let votedUsers = [];

// username.addEventListener("focus", function () {
//   nameHint.innerText = "You must enter a name with a maximum of 8 letters.";
// });

// username.addEventListener("blur", function () {
//   nameHint.innerText = "";
// });

// voteBtn.addEventListener("click", function () {

//   if (username.value === "") {
//     message.innerText = "Name is required.";
//     message.style.color = "red";

//   } else if (username.value.length < 6) {
//     message.innerText = "Name must be at least 6 letters.";
//     message.style.color = "blue";

//   } else if (candidate.value === "") {
//     message.innerText = "Please select a candidate.";
//     message.style.color = "red";
//   }
//     else if (connector.value === "") {
//     message.innerText = "Please select a connector.";
//     message.style.color = "red";
//     }
//     else if (candate.value === "") {
//     message.innerText = "Please select a condate.";
//     message.style.color = "red";

//   } else if (votedUsers.includes(username.value)) {
//     message.innerText = "You have already voted.";
//     message.style.color = "red";

//   } else {
//     // ✅ Vote sax ah
//     let count = document.getElementById(candidate.value);
//     count.innerText = parseInt(count.innerText) + 1;

//     votedUsers.push(username.value);

//     message.innerText = "Your vote has been recorded successfully.";
//     message.style.color = "green";

//     username.value = "";
//     candidate.value = "";
//   }

// });
let username = document.getElementById("username");
let candidate = document.getElementById("candidate");
let age = document.getElementById("age");
let gender = document.getElementById("gender");
let voteBtn = document.getElementById("voteBtn");
let message = document.getElementById("message");

let votedUsers = [];

voteBtn.addEventListener("click", function(){

  let name = username.value.trim().toLowerCase();
  let cand = candidate.value.trim().toLowerCase();
  let userAge = parseInt(age.value);
  let gen = gender.value.trim().toLowerCase();

  // name
  if(name === ""){
    showMsg("Name is required","red");
    return;
  }

  if(name.length < 6 || name.length > 8){
    showMsg("Name must be 6-8 letters","blue");
    return;
  }

  // candidate
  let validCandidates = ["hasan","farmaajo","dani"];

  if(!validCandidates.includes(cand)){
    showMsg("Write: hasan / farmaajo / dani","red");
    return;
  }

  // age
  if(isNaN(userAge)){
    showMsg("Enter age","red");
    return;
  }

  if(userAge < 15){
    showMsg("Age must be 15 or older","red");
    return;
  }

  // gender
  if(gen !== "male" && gen !== "female"){
    showMsg("Gender must be male or female","red");
    return;
  }

  // already voted
  if(votedUsers.includes(name)){
    showMsg("You already voted","red");
    return;
  }

  // count vote
  let count = document.getElementById(cand);
  count.innerText = parseInt(count.innerText) + 1;

  votedUsers.push(name);

  showMsg("Vote recorded successfully","green");

  // reset
  username.value = "";
  candidate.value = "";
  age.value = "";
  gender.value = "";
});

function showMsg(text,color){
  message.innerText = text;
  message.style.color = color;
}