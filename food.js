// This is to get the food form from HTML

const foodForm = document.getElementById("foodForm")

// This is to retreive existing food entries from local storage

const storedfoodEntries = localStorage.getItem("calTrackerfoodEntries");

let foodEntries = storedfoodEntries 
? JSON.parse (storedfoodEntries)

: [] ; 

// This code will run when the user submits the form

foodForm.addEventListener("submit" ,  function(event) {
  
     // This is to prevent the page from refreshing 
     event.preventDefault();
     
     
     //This is to retrieve the values entered by the user
     
     const foodName= document.getElementById("foodName").value;
     
     const foodWeight = Number(document.getElementById("foodWeight").value); 
      const caloriesPer100g = Number(document.getElementById("caloriesPer100g").value);
      
      const foodMessage = document.getElementById ("foodMessage")
      
      
      // Input validation 
      
      if (foodName === ""){
        foodMessage.textContent = "Please enter food name"
        return;
      }
      if (isNaN(foodWeight) || foodWeight <= 0 ) {
        foodMessage.textContent = "Please enter a valid food weight greater than zero "
        foodMessage.className = "error"
        return ;
      }
      
      
      if (isNaN(caloriesPer100g) || caloriesPer100g < 0 ) {
        foodMessage.textContent = "Please enter a valid calorie value"
        foodMessage.className = "error"
        return
      }
      
      // This is to calculate the calories of the food entry 
      
      const foodCalories = Math.round((foodWeight / 100 ) * caloriesPer100g)
      
      // This is to create a food entry object 
      
      const foodEntry = {
        name : foodName, 
        weight : foodWeight, 
        caloriesPer100g : caloriesPer100g, 
        calories : foodCalories,
        date : getTodayString()
         
        
      };
      
      foodEntries.push(foodEntry);
      
      localStorage.setItem(
        "calTrackerfoodEntries" , 
        JSON.stringify(foodEntries)
        
      );
      foodForm.reset();
      
      displayfoodEntries();
      displayremainingCalories();
       displaydailyTotal();
      
     
      
      
      foodMessage.textContent = "Food information is valid"
      foodMessage.className = "success"
      
      
      //This is to display the retreieved values in the console
      
      console.log ("Food Name:", foodName);
      console.log ("Food Weight : " , foodWeight);
      console.log  ("Calories per 100 grams : " ,  caloriesPer100g);
      console.log ("Food calories : " , foodCalories);
      console.log ("Food Entry: " ,foodEntry);
      console.log ("Food Entries: ",  foodEntries);
      
      
      
});

function getTodayString() {
  const now = new Date();
  return now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0");
}

// This is to display the saved food entries on the webpage

function displayfoodEntries () {
  const foodList = document.getElementById ("foodList");
  
  foodList.innerHTML = ""; 
  
  const today = getTodayString();
  
  foodEntries.forEach (function(food) {
    
    if (food.date === today){
    
    const foodItem = document.createElement("div");
    foodItem.className = "food-item";
    
    const foodDetails  = document.createElement("p");
     const foodName = document.createElement("strong");
     
     
     foodName.textContent = food.name;
     
     foodDetails.appendChild(foodName);
     foodDetails.appendChild(
       document.createTextNode(
         "-" + food.weight + "g - " + food.calories + "Kcal"
       )
     );
     
     foodItem.appendChild(foodDetails);
     
     // This is to create the action button
     
     const foodAction = document.createElement("div");
     foodAction.className = "food-Action";
     foodAction.hidden = true;
     
     
     const editButton = document.createElement("button")
     editButton.textContent = "Edit";
     editButton.className = "Food_Action_Button";
     
     const removeButton = document.createElement ("button");
     removeButton.textContent = "Remove";
     removeButton.className = "Food_Action_Button"
     
     
     foodAction.appendChild(editButton);
     foodAction.appendChild(removeButton);
     foodItem.appendChild(foodAction);
     
     
     //This is to reveal the action when the food item is tapped
     
     foodItem.addEventListener("click", function() {
       console.log("Food item clicket")
       foodAction.hidden = !foodAction.hidden;
       console.log("Hidden:", foodAction.hidden)
     }
      
     );
     
     // This is to edit the selected food entry
     
     
     editButton.addEventListener("click", function (event) {
       event.stopPropagation(); 
       
       const editedName = prompt("Food Name : ", food.name );
       if (editedName === null) return ;
       
       const editedWeight = prompt("Weight in grams : ", food.weight);
       if (editedWeight === null )return; 
       
       const editedCalories = prompt("Calories per 100 grams :",  food.caloriesPer100g);
       if (editedCalories === null) return;
       
       
       const newWeight = Number (editedWeight);
       
       const newCaloriesPer100g = Number(editedCalories);
       
       
       
       
       if (
        editedName.trim() === "" ||
         
         editedWeight.trim() === "" ||
        editedCalories.trim() === "" ||
        
        
        !Number.isFinite(newWeight) ||
        !Number.isFinite(newCaloriesPer100g) ||
        
        
         newWeight <= 0 ||
          newCaloriesPer100g < 0
)       {
      alert("Please enter a valid name, positive weight, and valid calories.");
      return;
}

         food.name = editedName.trim();
        
         food.weight = newWeight;
          food.caloriesPer100g = newCaloriesPer100g;
         
         
         food.calories = Math.round(
         (newWeight / 100) * newCaloriesPer100g);
         
         localStorage.setItem("calTrackerfoodEntries" , JSON.stringify ( foodEntries));
         

       
       displayfoodEntries();

        displaydailyTotal();
        displayremainingCalories();
     }
       
     );
     
     // This is to remove the selected food entry
     
     removeButton.addEventListener("click"  ,function (event) { event.stopPropagation () ;
  
      foodEntries = foodEntries.filter(function(entry) {
       return entry !== food; 
      } 
        
      );
  
  localStorage.setItem ( "calTrackerfoodEntries" ,  JSON.stringify (foodEntries) );
  
  
  displayfoodEntries ();
  displaydailyTotal ();
  
   displayremainingCalories();
}
       
     );

foodList.appendChild(foodItem);
}
});
}



  


function calculateDailytotal(){
  let dailytotal = 0
  
  const now = new Date();
  
    today = getTodayString();
  
  foodEntries.forEach(function(food)
    {
      if (food.date === today) {
        dailytotal += food.calories;
      }
    
  
});
return Math.round(dailytotal);
}
function displaydailyTotal () {
  
  const dailytotal = calculateDailytotal();
  
  const dailytotalElement = document.getElementById("dailytotal");
  
  dailytotalElement.textContent = "Total Calories:" + dailytotal +"kcal";
  
  const now = new Date();
  

}  
  

displaydailyTotal();

const storedProfile = localStorage.getItem("calTrackerProfile");


let dailyCalorietarget = 0 ;

if (storedProfile) { 
    const profile = JSON.parse(storedProfile);
    
    dailyCalorietarget= Number(profile.dailyCalories)
    
    
}
console.log("Daily calorie target :" , dailyCalorietarget);

function calculateRemainingcalories (){
  
   const dailyCalories = calculateDailytotal () ;
   
    const remainingCalories = 
         dailyCalorietarget - dailyCalories ;
         
       return Math.round(remainingCalories);
       
}

function displayremainingCalories () {
  
  
  const remainingCalories= calculateRemainingcalories();
  
  const remainingElement = document.getElementById("remainingCalories");
  
   remainingElement.textContent = "Remaining calories : " + remainingCalories + "Kcal";
   
}



let currentDate = getTodayString();

function checkForNewDay() {
  const today = getTodayString();
  if (today !== currentDate) {
    currentDate = today;
    displayfoodEntries();
    displaydailyTotal();
    displayremainingCalories();
  }
}


function checkForNewDay() {
  
  
  const now = new Date();
  
  const today = now.getFullYear() + "- " + 
  String(now.getMonth() + 1 ).padStart(2,"0") + "-" +
  String(now.getDate()).padStart(2 , "0");
  
  if (today !== currentDate) {
    
    currentDate = today;
    
displayremainingCalories();
displayfoodEntries();
displaydailyTotal();
   
  }
}

displayfoodEntries();
displaydailyTotal();
displayremainingCalories();

setInterval(checkForNewDay, 60000);
document.addEventListener("visibilitychange", function() {
  if (!document.hidden) checkForNewDay();
  
});

