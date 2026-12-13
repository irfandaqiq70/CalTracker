
const foodEntries = JSON.parse(localStorage.getItem("calTrackerfoodEntries")) || [];

const historyList = document.getElementById("historyList");

const dailyTotal = document.getElementById("dailyTotal");

const selectedWeek = document.getElementById("selectedWeek");

const weekRange = document.getElementById("weekRange");
const weeklyHistoryList = document.getElementById("weeklyHistoryList");

const dailyButton = document.getElementById("dailyButton");

const weeklyButton = document.getElementById("weeklyButton");

const dailySection = document.getElementById("dailySection");

const weeklySection = document.getElementById("weeklySection");

const weeklyDailyTotals = document.getElementById("weeklyDailyTotals");

const weeklyTotalDisplay = document.getElementById("weeklyTotal");


dailyButton.addEventListener("click", function () {
  dailySection.style.display = "block";
  weeklySection.style.display = "none";
  
});

weeklyButton.addEventListener("click", function () {
  dailySection.style.display = "none";
  weeklySection.style.display = "block";
  
});



 
const selectedDate = document.getElementById("selectedDate");

selectedDate.addEventListener("change", function() {
  
  const chosenDate = selectedDate.value;
  
  const foodEntries = JSON.parse(localStorage.getItem( "calTrackerfoodEntries" ))  || [] ;
  
 
  let totalCalories = 0 ;
  historyList.innerHTML = "";
  
    foodEntries.forEach( function( food )  {
  
   if ( food.date === chosenDate ) {
     const foodItem = document.createElement("li");
     
     foodItem.textContent = 
      food.name + "-" +
      food.weight + "-"+
      food.calories + "Calories";
      
    historyList.appendChild(foodItem);
    
    totalCalories += Number(food.calories);
    
    
  }
  dailyTotal.textContent = totalCalories + " calories";
}
      
    );
  
}
  
  
);
selectedWeek.addEventListener("change", function () {

const chosenDate = new Date(selectedWeek.value);
const day = chosenDate.getDay() ;


 const monday = new Date(chosenDate);
  monday.setDate(chosenDate.getDate() - (day === 0 ? 6 : day - 1));
  
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate()+6);
  
  const foodEntries = JSON.parse(localStorage.getItem("calTrackerfoodEntries")) || [];
  
  const mondayDate = monday.getFullYear()+"-" +
   String(monday.getMonth()+ 1).padStart(2, "0") + "-"+
   String(monday.getDate()).padStart(2,"0");
   
  const sundayDate = sunday.getFullYear() + "-" +
    String(sunday.getMonth() + 1).padStart(2, "0") + "-" +
    String(sunday.getDate()).padStart(2, "0");
   
   

  
  const weeklyEntries = foodEntries.filter(function(food)
    
    {
      return food.date >= mondayDate && food.date <= sundayDate;
      
    }
  );
  
  const dailyTotals = {};
  
  weeklyEntries.forEach(function(food) {
    
    if (dailyTotals[food.date]) {
      dailyTotals[food.date] += Number(food.calories);
    }
  
  else {
    dailyTotals[food.date] = Number(food.calories);
  }  
    
  }
  );
 

weeklyDailyTotals.innerHTML = "" ;

let weeklyTotal = 0 ;

for (let i = 0; i < 7; i++ ) {
  
  const currentDay = new Date(monday);
  
  currentDay.setDate(monday.getDate() + i);
  
  const dateString = currentDay.getFullYear() + "-" +
     String(currentDay.getMonth() + 1).padStart(2, "0") + "-" +
    String(currentDay.getDate()).padStart(2, "0");
    
    
  
  const calories = dailyTotals[dateString]  || 0 ;
  
  weeklyTotal += calories ;
  
  
  const dayItem = document.createElement("li") ;
  
  dayItem.textContent =
     currentDay.toDateString() + " - " +
    calories + " calories";
  
  weeklyDailyTotals.appendChild(dayItem);
}

weeklyTotalDisplay.textContent = weeklyTotal + " calories";
  
  
  weeklyHistoryList.innerHTML = "" ;
  
  
  weeklyEntries.forEach(function(food)
    {
      const foodItem = document.createElement("li");
      
      
       foodItem.textContent = 
      
        food.name + "-" +
        food.weight + "-" +
         food.calories + "calories - " +
        food.date;
        
        
      weeklyHistoryList.appendChild(foodItem);  
      
    }
    
  );
  
  
  
  weekRange.textContent =
  monday.toDateString() + " - " + sunday.toDateString();
  


}
  
);
