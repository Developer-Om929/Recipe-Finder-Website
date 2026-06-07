const Mealname=document.getElementById("meal-input");
const Mealbtn=document.getElementById("meal-btn");
const Mealcontainer=document.querySelector(".meal-container");
const RecipeDetailContainer=document.getElementById("Recipe-DetailContainer");
let savedScrollPosition = 0;//to save the position of the scroll


Mealbtn.addEventListener("click",()=>{
    const Mealval=Mealname.value.trim();
    if(Mealname.value===""){
        alert("Enter Something!");
        return;
    }
    Mealcontainer.innerHTML=`
    <p id="fetching-reci"> Fetching Recipes....`;
    fetchRecipes(Mealval);
    Mealname.value="";
    
});

async function fetchRecipes(name){
    const data=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    const reponse=await data.json();
    Mealcontainer.innerHTML="";
     if (reponse.meals === null) {
            Mealcontainer.innerHTML = `
                <p id="fetching-reci">
                    No recipes found for "${name}". Try another dish!
                </p>`;
            return;
        }
    reponse.meals.forEach(meal=>{
        const recipeDiv=document.createElement("div");
        recipeDiv.classList.add("recipe");
        const mealName = meal.strMeal ?? "Unknown Recipe";
        const mealArea = (meal.strArea && meal.strArea !== "Unknown") ? meal.strArea : "International";
        const mealCategory = meal.strCategory ?? "General Food";
        recipeDiv.innerHTML=`
        <img src="${meal.strMealThumb}">
        <h3>${mealName}</h3>
        <p><span>${mealArea}</span> Dish</p>
        <p>Belongs to <span>${mealCategory}</span> Category</p>
        `
        const recipebtn=document.createElement("button");
        recipebtn.innerText="View Recipe";
        recipeDiv.appendChild(recipebtn);
        Mealcontainer.appendChild(recipeDiv);
        recipebtn.addEventListener("click",()=>{
            savedScrollPosition = window.scrollY;//saves scrolled location in pixels(vertically)
            Mealcontainer.classList.add("hidden");
            RecipeDetailContainer.classList.remove("hidden"); 
            ViewRecipe(mealName,meal);
            window.scrollTo({
                top: 0,
                behavior: "smooth" //scrolls to the top of the recipe
            });
        });
    });
}

const ViewRecipe=(mealname,meal)=>{
    RecipeDetailContainer.innerHTML = "";
    const recipeContainer=document.createElement("div");
    recipeContainer.classList.add("recipe-container");
    let ingredientsList="";
    for(let i=1;i<=20;i++){
        const ingredient=meal[`strIngredient${i}`];
        const measure=meal[`strMeasure${i}`];
        if(ingredient && ingredient.trim()!=""){
            ingredientsList+=`<li><span>${measure}</span>    ${ingredient}</li>`
        }else{
            break;
        }
    }
    recipeContainer.innerHTML=`
    <button id="close-btn">⬅ Back</button>
    <h2>Recipe for: <span>${meal.strMeal}</span></h2>
    <div class="recipe-content">
        <img src="${meal.strMealThumb}">
        <div class="recipe-details">
            <h3>Ingredients:</h3>
            <ul>${ingredientsList}</ul>
            <h3>Instructions:</h3>
            <p>${meal.strInstructions}</p>
        </div>
    </div>`;
    RecipeDetailContainer.appendChild(recipeContainer);
    document.getElementById("close-btn").addEventListener("click",()=>{
        RecipeDetailContainer.classList.add("hidden");
        Mealcontainer.classList.remove("hidden");
        window.scrollTo({
                top:savedScrollPosition,
                behavior: "smooth" 
            });
    });
}