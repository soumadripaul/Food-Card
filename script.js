const countryInput = document.getElementById('country-input');
const searchBtn = document.getElementById('search-btn');
const cardsGrid = document.getElementById('cards-grid');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?a=';

searchBtn.addEventListener('click', searchMeals);
countryInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchMeals();
    }
});

async function searchMeals() {
    const country = countryInput.value.trim();
    
    if (!country) {
        alert('Please enter a country name');
        return;
    }
    
    showLoading();
    clearCards();
    hideError();
    
    try {
        const response = await fetch(`${API_BASE_URL}${country}`);
        const data = await response.json();
        
        hideLoading();
        
        if (data.meals && data.meals.length > 0) {
            displayMeals(data.meals);
        } else {
            showError();
        }
    } catch (error) {
        console.error('Error fetching meals:', error);
        hideLoading();
        showError();
    }
}

function displayMeals(meals) {
    cardsGrid.innerHTML = '';
    
    meals.forEach(meal => {
        const card = createMealCard(meal);
        cardsGrid.appendChild(card);
    });
}

function createMealCard(meal) {
    const card = document.createElement('div');
    card.className = 'meal-card';
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy">
        </div>
        <div class="card-content">
            <h3 class="card-title">${meal.strMeal}</h3>
        </div>
    `;
    return card;
}

function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError() {
    errorMessage.style.display = 'block';
}

function hideError() {
    errorMessage.style.display = 'none';
}

function clearCards() {
    cardsGrid.innerHTML = '';
}