//-------------------

//dom lines

// row
const rowData = document.getElementById('rowData');

// offcanvas
const offcanvasEl = document.getElementById('offcanvasWithHandle');
const offcanvasHandle = document.getElementById('offcanvasHandle');
const offCanvasHandleContainer = document.querySelector('.offcanvas-handle');
const offCanvasInnerbtns = document.querySelectorAll('li');
const bsOffcanvas = new bootstrap.Offcanvas(offcanvasEl);
const delayFactor = 100;

//lazy loading
const lazyLoading = document.getElementById('lazyLoading');

//buttons to navigate 
const searchBtn = document.getElementById('searchBtn');
const categoryBtn = document.getElementById('categoryBtn');
const areaBtn = document.getElementById('areaBtn');
const ingBtn = document.getElementById('ingBtn');
const contactBtn = document.getElementById('contactBtn');

//search and contact form
const contactForm = document.getElementById('contactForm');
const searchForm = document.getElementById('searchForm');

// search 
const mealNameSearch = document.getElementById('mealNameSearch');
const mealLetterSearch = document.getElementById('mealLetterSearch');

// contact form 
const userInputs = document.querySelectorAll('.contact-form .col-md-5 input');
const submitBtn = document.getElementById('submitBtn');


// arrays 

let mealsCont = [];
let categoryCont = [];
let ingrediantCont = [];
let areaCont = [];
let mealDetails = {};

let mealMapIngredient = new Map();
let mealMapMeasure = new Map();

let mealMapIngArr = [];
let mealMapMesArr = [];

// regex
const myRegex = {
    userName: /^[A-Za-z\s'-]{2,}$/,
    userMail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    userPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+={}\[\]:;"'<>,.?/\\|~`-])[A-Za-z\d!@#$%^&*()_+={}\[\]:;"'<>,.?/\\|~`-]{8,}$/,
    userAge: /^[1-9][0-9]$/,
    userPhone: /^01\d{9}$/,
    userRePass: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+={}\[\]:;"'<>,.?/\\|~`-])[A-Za-z\d!@#$%^&*()_+={}\[\]:;"'<>,.?/\\|~`-]{8,}$/,
}
// checker for submit button

const finalRes = {
    userMailRes: false,
    userNameRes: false,
    userAgeRes: false,
    userPasswordRes: false,
    userRePassRes: false,
    userPhoneRes: false,
}

// default and home page

getAllMealsMain();

// events

categoryBtn.addEventListener('click', function () {
    getAllCategories();
    bsOffcanvas.hide();
});

ingBtn.addEventListener('click', function () {
    getAllIngrediants();
    bsOffcanvas.hide();
});

areaBtn.addEventListener('click', function () {
    getAllAreas();
    bsOffcanvas.hide();

});

searchBtn.addEventListener('click', function () {
    if (!rowData.classList.contains('d-none')) {
        rowData.classList.add('d-none');
    } else if (!contactForm.classList.contains('d-none')) {
        contactForm.classList.add('d-none');
    }
    searchForm.classList.remove('d-none');
    bsOffcanvas.hide();

});

contactBtn.addEventListener('click', function () {
    if (!rowData.classList.contains('d-none')) {
        rowData.classList.add('d-none');
        if (!searchForm.classList.contains('d-none')) {
            searchForm.classList.add('d-none');
        }
    } else if (!searchForm.classList.contains('d-none')) {
        searchForm.classList.add('d-none');
    }
    contactForm.classList.remove('d-none');
    bsOffcanvas.hide();

});

for (let i = 0; i < userInputs.length; i++) {
    userInputs[i].addEventListener('input', function (e) {
        let finalTestRes = testFormInput(e.target);
        if (e.target.getAttribute('id') === "userMail") {
            finalRes.userMailRes = finalTestRes;
        } else if (e.target.getAttribute('id') === "userAge") {
            finalRes.userAgeRes = finalTestRes;
        } else if (e.target.getAttribute('id') === "userName") {
            finalRes.userNameRes = finalTestRes;
        } else if (e.target.getAttribute('id') === "userPassword") {
            finalRes.userPasswordRes = finalTestRes;
        } else if (e.target.getAttribute('id') === "userRePass") {
            finalRes.userRePassRes = finalTestRes;
        } else if (e.target.getAttribute('id') === "userPhone") {
            finalRes.userPhoneRes = finalTestRes;
        }
        const finalResEntries = new Map(Object.entries(finalRes));
        const finalResValues = Array.from(finalResEntries).flat().filter(x => x === true);
        if (finalResValues.length === 6) {
            submitBtn.removeAttribute('disabled');
        }else { 
            submitBtn.setAttribute('disabled', 'true');
        }
    })
};

mealNameSearch.addEventListener('input', function (e) {

    let searchArr = mealsCont.slice();

    let finalSearchArr = searchArr.filter(meal => meal.strMeal.toLowerCase().includes(e.target.value.toLowerCase()));


    if (finalSearchArr) {
        rowData.innerHTML = ``;
        displayMeals(finalSearchArr);
    } else {
        rowData.innerHTML = ``;
    }

});

mealLetterSearch.addEventListener('input', function (e) {

    let searchArr = mealsCont.slice();

    let finalSearchArr = searchArr.filter(meal => meal.strMeal.toLowerCase().startsWith(e.target.value.toLowerCase()));


    if (finalSearchArr) {
        rowData.innerHTML = ``;
        displayMeals(finalSearchArr);
    } else {
        rowData.innerHTML = ``;
    }


});

// ----------------


// offcanvas

offcanvasEl.addEventListener('show.bs.offcanvas', function () {
    offCanvasHandleContainer.classList.add('is-open');
    offcanvasHandle.firstElementChild.classList.replace('fa-burger', 'fa-xmark');
    for (let i = 0; i < offCanvasInnerbtns.length; i++) {
        const element = offCanvasInnerbtns[i];
        element.classList.remove('visually-hidden');
        const animationDelay = i * delayFactor;
        element.animate(
            [
                { opacity: 0, transform: 'translateY(1000%)' },
                { opacity: 1, transform: 'translateY(0)' }
            ],
            {
                duration: 1000,
                delay: animationDelay,
                easing: 'ease-in-out',
                fill: 'backwards'
            }
        );
    }
});

offcanvasEl.addEventListener('hide.bs.offcanvas', function () {
    for (element of offCanvasInnerbtns) {
        element.classList.add('visually-hidden');
    }
    offcanvasHandle.firstElementChild.classList.replace('fa-xmark', 'fa-burger');
    offCanvasHandleContainer.classList.remove('is-open');
});

// end of offcanvas


// functions and api calling 

async function getAllMealsMain() {
    try {
        lazyLoading.classList.replace('d-none', 'd-flex');
        let res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');

        let data = await res.json();

        mealsCont = data.meals;
        displayMeals(mealsCont);
        lazyLoading.classList.replace('d-flex', 'd-none');


    } catch (err) {
        console.log('Error : ', err);
    }
}

function displayMeals(arr) {
    let displayMealsArray = arr.slice();
    rowData.classList.remove('d-none');
    if (displayMealsArray.length > 20) {
        displayMealsArray.length = 20;
    }
    for (let i = 0; i < displayMealsArray.length; i++) {
        rowData.innerHTML += `
        
    <div class="col-md-3">
     <div id="${displayMealsArray[i].strMeal}" class="meal-container rounded rounded-4">
         <img class="meal-image w-100 h-100" src="${displayMealsArray[i].strMealThumb}" alt="">
         <div class="meal-name-container d-flex justify-content-center align-items-center">
             <p class="meal-name text-black fs-3 fw-medium">${displayMealsArray[i].strMeal}</p>
    </div>
     </div>
     </div>
        
        `
    }

    let mealDetailsContainer = document.querySelectorAll('.meal-container');

    for (let j = 0; j < mealDetailsContainer.length; j++) {

        mealDetailsContainer[j].addEventListener('click', async function (e) {

            lazyLoading.classList.replace('d-none', 'd-flex');
            rowData.innerHTML = ``;
            let specificMeal = e.currentTarget.getAttribute('id');
            await getMealDetails(specificMeal);

            let cartona = ``;

            for (i = 0; i < mealMapIngArr.length; i++) {
                cartona += `

        <span class="rounded rounded-2 p-2 mx-2 mb-2 d-inline-flex bg-info text-primary-emphasis">${mealMapMesArr[i]} ${mealMapIngArr[i]}</span>
        
        `

            }

            rowData.innerHTML = `
            
            <div class="col-md-4">
     <div class="image-container rounded rounded-2">
         <img id="mealShowImg" src="${mealDetails.strMealThumb}"
             class="w-100 h-100 rounded rounded-2 d-block" alt="">
     </div>
     <h2 id="mealShowName" class="text-white">${mealDetails.strMeal}</h2>
    </div>
    <div class="col-md-8">
     <h2 class="text-white fw-bolder">instructions :</h2>
     <p class="text-white d-block" id="mealShowInstructions">${mealDetails.strInstructions}</p>
     <p class="d-block fs-2 text-white fw-bolder">Area : <span class="fs-2 text-white fw-medium"
             id="mealShowArea">${mealDetails.strArea}</span></p>
     <p class="d-block fs-2 text-white fw-bolder">Category : <span class="fs-2 text-white fw-medium"
             id="mealShowCategory">${mealDetails.strCategory}</span></p>
     <h2 class="text-white fw-bolder">Recieps :</h2>
     <div class="my-3 d-flex flex-wrap" id="mealShowRecieps">${cartona}</div>
     <h2 class="text-white fw-bolder">Tags :</h2>
     <div class="tags-area">
         <a href="${mealDetails.strSource}" target="_blank" class="btn btn-success" id="mealShowSource">Source</a>
         <a href="${mealDetails.strYoutube}" target="_blank" class="btn btn-danger" id="mealShowYoutube"><i
         class="fa-brands fa-youtube text-white"></i> Youtube</a>
     </div>
     </div>

            
            
            
            
            `


            lazyLoading.classList.replace('d-flex', 'd-none');


        })


    }


}

async function getAllCategories() {
    try {

        lazyLoading.classList.replace('d-none', 'd-flex');
        let res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');

        let data = await res.json();
        categoryCont = data.categories;
        displayMainCategories();

        lazyLoading.classList.replace('d-flex', 'd-none');

    } catch (err) {
        console.log('Error : ', err);
    }
}

function displayMainCategories() {
    if (!searchForm.classList.contains('d-none')) {
        searchForm.classList.add('d-none');
    } else if (!contactForm.classList.contains('d-none')) {
        contactForm.classList.add('d-none');
    };
    rowData.classList.remove('d-none');
    rowData.innerHTML = ``;
    if (categoryCont.length > 20) {
        categoryCont.length = 20;
    }
    for (let i = 0; i < categoryCont.length; i++) {
        rowData.innerHTML += `
        
        <div class="col-md-3">
        <div class="category-container rounded rounded-4" id="${categoryCont[i].strCategory}">
        <img class="category-image w-100 h-100" src="${categoryCont[i].strCategoryThumb}" alt="">
        <div
        class="category-name-container flex-column d-flex justify-content-center align-items-center">
            <h2 class="category-name text-black fs-3 fw-medium">${categoryCont[i].strCategory}</h2>
            <p class="category-desc text-black fs-6 fw-light text-center">${categoryCont[i].strCategoryDescription.substring(0, 100)}</p>
        </div>
        </div>
        </div>
        
        
        `
    }
    let categoryContainer = document.querySelectorAll('.category-container');

    for (let i = 0; i < categoryContainer.length; i++) {
        categoryContainer[i].addEventListener('click', async function (e) {
            let categoryString = e.currentTarget.getAttribute('id');
            lazyLoading.classList.replace('d-none', 'd-flex');
            mealsByCat = await getMealsByCategory(categoryString)
            rowData.innerHTML = ``;
            displayMeals(mealsByCat);
            lazyLoading.classList.replace('d-flex', 'd-none');

        })

    }
}

async function getAllIngrediants() {
    try {

        lazyLoading.classList.replace('d-none', 'd-flex');

        let res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
        let data = await res.json();

        ingrediantCont = data.meals;
        displayMainIngrediants();

        lazyLoading.classList.replace('d-flex', 'd-none');




    } catch (err) {
        console.log('Error ', err)
    }
}

function displayMainIngrediants() {
    if (!searchForm.classList.contains('d-none')) {
        searchForm.classList.add('d-none');
    } else if (!contactForm.classList.contains('d-none')) {
        contactForm.classList.add('d-none');
    };
    rowData.classList.remove('d-none');
    rowData.innerHTML = ``;
    if (ingrediantCont.length > 20) {
        ingrediantCont.length = 20;
    }
    for (let i = 0; i < ingrediantCont.length; i++) {
        rowData.innerHTML += `
        
          <div class="col-md-3">
          <div id="${ingrediantCont[i].strIngredient.replace(" ", "_")}" class="ingrediant-container rounded rounded-4">
          <img class="ingrediant-image w-100 h-100" src="${ingrediantCont[i].strThumb}" alt="">
          <div
          class="ingrediant-name-container flex-column d-flex justify-content-center align-items-center">
          <h2 class="ingrediant-name text-black fs-3 fw-medium">${ingrediantCont[i].strIngredient}</h2>
         </div>
         </div>
         </div>

        
        `
    }
    let ingrediantContainer = document.querySelectorAll('.ingrediant-container');

    for (let i = 0; i < ingrediantContainer.length; i++) {
        ingrediantContainer[i].addEventListener('click', async function (e) {
            let ingrediantString = e.currentTarget.getAttribute('id');
            lazyLoading.classList.replace('d-none', 'd-flex');
            mealsByIng = await getMealsByIngrediant(ingrediantString)
            rowData.innerHTML = ``;
            displayMeals(mealsByIng);
            lazyLoading.classList.replace('d-flex', 'd-none');

        })
    }

}

async function getAllAreas() {
    try {
        lazyLoading.classList.replace('d-none', 'd-flex');
        let res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
        let data = await res.json();
        areaCont = data.meals;
        displayAreas();
        lazyLoading.classList.replace('d-flex', 'd-none');


    } catch (err) {
        console.log('Error ', err)
    }
}

function displayAreas() {
    if (!searchForm.classList.contains('d-none')) {
        searchForm.classList.add('d-none');
    } else if (!contactForm.classList.contains('d-none')) {
        contactForm.classList.add('d-none');
    };
    rowData.classList.remove('d-none');
    rowData.innerHTML = ``;
    if (areaCont.length > 20) {
        areaCont.length = 20;
    }
    for (let i = 0; i < areaCont.length; i++) {
        rowData.innerHTML += `
        
        <div class="col-md-3">
        <div id="${areaCont[i].strArea}" class="area-container d-flex flex-column justify-content-center align-items-center p-5">
         <i class="fa-solid fa-flag d-block fs-2 my-2" style="color: #ffffff;"></i>
         <h2 class="area-name text-white fw-bold">${areaCont[i].strArea}</h2>
        </div>
        </div>
        
        `
    }
    let areaContainer = document.querySelectorAll('.area-container');

    for (let i = 0; i < areaContainer.length; i++) {
        areaContainer[i].addEventListener('click', async function (e) {
            let areaString = e.currentTarget.getAttribute('id');
            lazyLoading.classList.replace('d-none', 'd-flex');
            mealsByAr = await getMealsByArea(areaString)
            rowData.innerHTML = ``;
            displayMeals(mealsByAr);
            lazyLoading.classList.replace('d-flex', 'd-none');

        })
    }
}

async function getMealsByIngrediant(value) {

    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${value}`);

        let data = await res.json();

        let mealsByIngrediant = data.meals;
        return mealsByIngrediant;
    } catch (error) {
        console.log('Error : ', error)
    }

}

async function getMealsByCategory(value) {

    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${value}`);

        let data = await res.json();

        let mealsByCategory = data.meals;
        return mealsByCategory;
    } catch (error) {
        console.log('Error : ', error)
    }

}

async function getMealsByArea(value) {

    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${value}`);

        let data = await res.json();

        let mealsByArea = data.meals;
        return mealsByArea;
    } catch (error) {
        console.log('Error : ', error)
    }

}

async function getMealDetails(value) {


    try {

        lazyLoading.classList.replace('d-none', 'd-flex');

        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`);

        let data = await res.json();
        mealDetails = data.meals[0];
        for (key in mealDetails) {
            if (key.startsWith("strIngredient")) {
                if (mealDetails[key]) {
                    mealMapIngredient.set(key, mealDetails[key]);
                }
            } else if (key.startsWith("strMeasure")) {
                if (mealDetails[key]) {
                    mealMapMeasure.set(key, mealDetails[key]);
                }
            }
        }

        mealMapIngArr = Array.from(mealMapIngredient).flat().filter(x => !x.startsWith("strIngredient"));
        mealMapMesArr = Array.from(mealMapMeasure).flat().filter(x => !x.startsWith("strMeasure"));



    } catch (error) {
        console.log(error)
    }



}


function testFormInput(element) {
    let testRes = false;
    if (!myRegex[element.getAttribute('id')].test(element.value)) {
        element.nextElementSibling.classList.remove('d-none');

    } else {
        element.nextElementSibling.classList.add('d-none');
        testRes = true;
    }
    return testRes;
}





