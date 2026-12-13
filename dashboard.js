
const profile = JSON.parse(localStorage.getItem("calTrackerProfile"));

const dailyTargetDisplay = document.getElementById("DailyTarget");

if (profile) {
  dailyTargetDisplay.textContent = profile.dailyCalories;
  
}
const foodEntries = JSON.parse(localStorage.getItem("calTrackerfoodEntries")) || [];

const today = new Date ();

const todayDate = today.getFullYear() + "-"+
 String(today.getMonth() +1).padStart (2, "0") + "-" +
 String(today.getDate()).padStart(2, "0");
 
const todaysEntries = foodEntries.filter(function(food)
  {
    return food.date === todayDate;
  }
);
let caloriesConsumed = 0;

todaysEntries.forEach(function(food)
  {
    caloriesConsumed += Number(food.calories);
  }
);

const foodEntryCount = todaysEntries.length;

const caloriesConsumedToday = document.getElementById("caloriesConsumed");

if (profile) {
  caloriesConsumedToday.textContent =
   caloriesConsumed + "/" + profile.dailyCalories + "Kcal";
}

const remainingCalories = profile.dailyCalories - caloriesConsumed;

const progressBar = document.getElementById("progress")

const progressPercentage = (caloriesConsumed / profile.dailyCalories) * 100 ;

progressBar.style.width = Math.min(progressPercentage, 100) + "%";

const remainingCaloriesDisplay = document.getElementById("remainingCalories");

if (profile) {
  remainingCaloriesDisplay.textContent= remainingCalories + "Kcal remaining";
}

const foodEntryCountDisplay = document.getElementById("foodEntryCount");

foodEntryCountDisplay.textContent = foodEntryCount;

const currentDateDisplay = document.getElementById("currentDate")

currentDateDisplay.textContent = today.toDateString();
