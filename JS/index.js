// HTML Elements

var nameInput = document.getElementById("nameInput");
var autherInput = document.getElementById("autherInput");
var priceInput = document.getElementById("priceInput");
var categoryInput = document.getElementById("categoryInput");
var descriptionInput = document.getElementById("descriptionInput");
var rateInput = document.getElementById("rateInput");
var gallery = document.getElementById("gallery");
var search = document.getElementById("searchInput");
var dataSection = document.getElementById("dataInput");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var nameRegex = /^[a-zA-Z0-9_-\s]{3,25}$/;
var priceRegex = /^[0-9]{1,4}$/;
var categoryRegex = /^[a-zA-Z\s]{3,35}$/;
var rateRegex = /^[0-5]$/;
var descriptionRegex = /^[a-zA-Z\s0-9]{20,500}$/;
var searchRegex = /^[a-z0-9_-]{3,15}$/;


// App Variables
var updateIndex ;
var books = JSON.parse(localStorage.getItem("books")) || [];
displayAllBooks();


// Functions

function newBook() {
    dataSection.classList.remove("d-none")
}
function addBook() {
    if (validation()) {
            var book = {
            name:nameInput.value,
            auther:autherInput.value,
            price:priceInput.value,
            category:categoryInput.value,
            description:descriptionInput.value,
            rate:rateInput.value
        }
    books.push(book);
    localStorage.setItem("books", JSON.stringify(books));
    console.log(books);
    displayBook(books.length - 1);
    clearInput();
    dataSection.classList.add("d-none")
    }
}
function displayBook(index) {
    var stars = "";
    for (var i = 0; i<books[index].rate; i++){
        stars += `<i class="fa-solid fa-star"></i>`
    }
    gallery.innerHTML += `
        <div class="Card p-3">
                    <div class="card px-3 py-1">
                        <div class="card-img">
                            <img src="" alt="">
                        </div>
                        <h2 class="h5">${books[index].name}</h2>
                        <div class="card-cont d-flex gap-3">
                            <h2 class="h6">${books[index].auther}</h2>
                            <h2 id="stars" class="h6">${stars}</h2>
                        </div>
                        <div class="card-cont d-flex justify-content-between">
                            <p>${books[index].price}$ <i class="fa-solid fa-money-check-dollar dollar"></i></p>
                            <p>${books[index].category}</p>
                        </div>
                        <p class="description">${books[index].description}</p>
                        <div class="btns d-flex gap-3">
                        <button onclick="updateBook(${index})" class="btn btn-outline-warning">Update</button>
                        <button onclick="deleteBook(${index})" class="btn btn-outline-danger">Delete</button>
                        </div>
                    </div>
        </div>
    `
}
function displayAllBooks() {
    for(var i = 0 ; i < books.length ; i++){
        displayBook(i);
    }
}
function clearInput() {
    nameInput.value="";
    nameInput.classList.remove("is-valid");
    autherInput.value="";
    autherInput.classList.remove("is-valid");
    priceInput.value="";
    priceInput.classList.remove("is-valid");
    categoryInput.value="";
    categoryInput.classList.remove("is-valid");
    rateInput.value="";
    rateInput.classList.remove("is-valid");
    descriptionInput.value="";
    descriptionInput.classList.remove("is-valid");
}
function restoreInput (index) {
    nameInput.value = books[index].name;
    autherInput.value = books[index].auther;
    priceInput.value = books[index].price;
    categoryInput.value = books[index].category;
    descriptionInput.value = books[index].description;
    rateInput.value = books[index].rate;
}
function deleteBook(index) {
    books.splice(index,1);
    localStorage.setItem("books", JSON.stringify(books));
    clearGallery();
    displayAllBooks();
}
function clearGallery() {
    gallery.innerHTML = "";
}
function SearchBook() {
    clearGallery();
    for(var i = 0 ; i < books.length ; i++){
        if(books[i].name.toLowerCase().includes(search.value.toLowerCase())){
            displayBook(i);
        }
    }
}
function validate(element, regex){
    if(regex.test(element.value)){
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        return true;
    }
    
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        return false;
}
function validation () {
    return validate(nameInput, nameRegex) && validate(autherInput, nameRegex) && validate(priceInput, priceRegex) && validate(categoryInput, categoryRegex) && validate(descriptionInput, descriptionRegex) && validate(rateInput, rateRegex);
}
function updateBook(index) {
    updateIndex = index;
    newBook();
    restoreInput(index);
    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    
}
function updateeBtn() {
if(validation()){
        books[updateIndex].name = nameInput.value;
    books[updateIndex].auther = autherInput.value;
    books[updateIndex].price = priceInput.value;
    books[updateIndex].category = categoryInput.value;
    books[updateIndex].description = descriptionInput.value;
    books[updateIndex].rate = rateInput.value;
    localStorage.removeItem("books");
    localStorage.setItem("books", JSON.stringify(books));
    clearInput();
    dataSection.classList.add("d-none");
    clearGallery();
    displayAllBooks();
    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
}
}
function exitForm() {
    dataSection.classList.add("d-none");
    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
    clearInput();

}
