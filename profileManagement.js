function updateDashboard() {
const savedProfile = JSON.parse(localStorage.getItem("calTrackerProfile"));

if (savedProfile) {
 
 document.getElementById("firstName").value = savedProfile.firstName; 
 document.getElementById("surname").value = savedProfile.surname;
 document.getElementById("age").value = savedProfile.age;
 document.getElementById("sex").value = savedProfile.sex;
 document.getElementById("height").value = savedProfile.height;
 document.getElementById("weight").value = savedProfile.weight;
 document.getElementById("activityLevel").value = savedProfile.activityLevel;
 document.getElementById("goal").value = savedProfile.goal; 

}
// This is to get the form from the HTML
const profileForm = document.getElementById("profileForm");

// This is to run the code when the user submits the form
 
 profileForm.addEventListener("submit", function(event) {
 
 // This prevents the page from refreshing 
 
  event.preventDefault();
 
 // This retreives the values entered by the user
 const firstName = document.getElementById("firstName").value.trim();
 
 const surname = document.getElementById("surname").value.trim();
 
  const age = Number(document.getElementById("age").value);
 const sex = document.getElementById("sex").value;
 
 const height = Number(document.getElementById("height").value);
 const weight = Number(document.getElementById("weight").value);
  const activityLevel = document.getElementById("activityLevel").value;
 const goal = document.getElementById("goal").value;
 
 // This gets the message elements
 const successMessage = document.getElementById("successMessage");
 const errorMessage = document.getElementById("errorMessage");
 
 
 
 
 // This clears the previous message
 successMessage.textContent = "";
  
  errorMessage.textContent = "";
 
 // This is to check wheter the first name is entered or not
 if (firstName === "") {
  errorMessage.textContent   =  "Please enter your first name.";
  return;
 }
 
 
 
 // This is to check wheter the age is withing the allowed range or not
 if (age < 1 || age > 120 || isNaN(age)) {
  errorMessage.textContent =   "Please enter an age between 1 and 120.";
  return;
 }

 
 // This checks wheter the biological sex is selected or not
 if (sex === "") {
  errorMessage.textContent  = "Please select your biological sex.";
  return;
 }
 
 
 
 
 // This checks wether height is greater than zero
 if (height <= 0 || isNaN(height)) {
  errorMessage.textContent  = "Please enter a valid height.";
  return;
 }
 
 
 // This checks wether weight is greater than zero
 if (weight <= 0 || isNaN(weight)) {
  errorMessage.textContent  = "Please enter a valid weight.";
  return;
 }


 
 // This checks whether an activity level is selected or not
 if (activityLevel === "") {
  errorMessage.textContent  = "Please select your activity level.";
  return;

 }
 
 // This checks whether a fitness goal has been selected or not
 if (goal === "") {
  errorMessage.textContent =  "Please select your fitness goal.";
  return;
 }
 
  
 let  rmr ;
 
 if  (sex ==="Male") {
   rmr = (10 * weight ) + ( 6.25 * height ) - ( 5 * age ) +5 ;
 }
 else  if (sex === "Female" ) {
  rmr = ( 10 * weight) + ( 6.25 * height) - ( 5 * age )- 161;
 }
 
 const dailyEnergyEstimate  = rmr*activityLevel ;
 
 
   const roundedDailyEnergy  =Math.round ( dailyEnergyEstimate ) ;
   console.log(roundedDailyEnergy);  
   
 
const profile = {
 firstName: firstName,
 surname: surname,
 age: age,
 sex: sex,
 height: height,
 weight: weight,
 activityLevel: activityLevel,
 goal: goal, 
 dailyCalories : roundedDailyEnergy
};
// This is to save the profile in local storage
localStorage.setItem("calTrackerProfile", JSON.stringify(profile));
console.log("Profile:", profile);
 console.log("RMR:", rmr);
 console.log("Daily energy  estimate:", roundedDailyEnergy);


 
 successMessage.textContent =   "Profile Updated successfully!";
  
  
});
console.log(savedProfile);
}
window.addEventListener("pageshow", updateDashboard)