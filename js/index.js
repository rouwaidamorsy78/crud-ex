
var productNameInput = document.getElementById('ProductName')
var productPriceInput = document.getElementById('ProductPrice')    
var productCategoryInput = document.getElementById('ProductCategory')
var productDescriptionInput = document.getElementById('ProductDescription')
var searchProductInput = document.getElementById("searchInput")
var productImageInput = document.getElementById("productImage")
   

var productList = [];

if (localStorage.getItem('productList') != null) {productList = JSON.parse(localStorage.getItem('productList'))

displayProducts () 
    
}






function addProduct() {

if (validateName() && validatePrice() && validateCategory()){
    var imgName = productImageInput.files[0] ? productImageInput.files[0].name : 'orange.jpg' ;
var product = {
    name: productNameInput.value ,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescriptionInput.value,
    image: `images/${imgName}`,

}   

productList.push(product)

localStorage.setItem('productList', JSON.stringify(productList))
  
displayProducts ()

clearForm ()
}

    
}


function clearForm () { 
productNameInput.value = "" ;
productPriceInput.value = "" ;
productCategoryInput.value = "" ;
productDescriptionInput.value = "";
productImageInput.value = "";

}

function displayProducts () {
    var box = '' ;

    for (i = 0 ; i < productList.length ; i++ ) { 
        
    box+=  `
         <div class="my-card col-md-6 col-lg-4 col-xl-3">
        <div class="inner overflow-hidden shadow-lg rounded-3">
            <img src="${productList[i].image}" alt="${productList[i].name}" class="w-100" style="height: 300px" >
<div class="img-text p-2">
    <span class="badge text-bg-info">Index: ${i}</span>
<h5>Product Name : ${productList[i].name}</h5>
<p>Price : ${productList[i].price}</p>
<p>Category : ${productList[i].category}</p>
<p>Description : ${productList[i].description}</p>
</div>
<div class="footer border-top bg-body-tertiary d-flex justify-content-center gap-3 p-2">
<button class="btn btn-outline-warning">Update <i class="fa-solid fa-pen-to-square"></i></button>
<button onclick='deleteProduct (${i})' class="btn btn-outline-danger">Delete <i class="fa-solid fa-trash"></i></button>
</div>
        </div>

    </div>
        `

      
        
    }
    document.getElementById('rowData').innerHTML = box  
}

function deleteProduct (index) {
productList.splice(index,1)
localStorage.setItem('productList' , JSON.stringify(productList))
displayProducts () 
}

function searchProduct () {
    var searchValue = searchProductInput.value

    var box = '' ;

    for (i = 0 ; i < productList.length ; i++ ) { 
        if (productList[i].name.toLowerCase().includes(searchValue.toLowerCase())) {
            box+=  `
         <div class="my-card col-md-6 col-lg-4 col-xl-3">
        <div class="inner overflow-hidden shadow-lg rounded-3">
           <img src="${productList[i].image}" alt="${productList[i].name}" class="w-100" style="height: 300px" >
<div class="img-text p-2">
    <span class="badge text-bg-info">Index: ${i}</span>
<h5>Product Name : ${productList[i].name}</h5>
<p>Price : ${productList[i].price}</p>
<p>Category : ${productList[i].category}</p>
<p>Description : ${productList[i].description}</p>
</div>
<div class="footer border-top bg-body-tertiary d-flex justify-content-center gap-3 p-2">
<button class="btn btn-outline-warning">Update <i class="fa-solid fa-pen-to-square"></i></button>
<button onclick='deleteProduct (${i})' class="btn btn-outline-danger">Delete <i class="fa-solid fa-trash"></i></button>
</div>
        </div>

    </div>
        `
        }
        
    
        
    }

    document.getElementById('rowData').innerHTML = box
}

function validateName (){

    var regexName = /^[A-Z][a-z]{2,9}$/
    var alertName = document.getElementById('alert-name')

    if (regexName.test(productNameInput.value)){
        productNameInput.classList.add('is-valid')
        productNameInput.classList.remove('is-invalid')
        alertName.classList.add('d-none')

        return true
    }
    else {
         productNameInput.classList.add('is-invalid')
        productNameInput.classList.remove('is-valid')
        alertName.classList.remove('d-none')

        return false
    }
}

function validatePrice(){
    var alertPrice = document.getElementById('alert-price')
    var regexPrice = /^[1-9][0-9]$/
    if (regexPrice.test(productPriceInput.value)) {

 productPriceInput.classList.add('is-valid')
        productPriceInput.classList.remove('is-invalid')
        alertPrice.classList.add('d-none')
return true
    }
    else {
         productPriceInput.classList.add('is-invalid')
        productPriceInput.classList.remove('is-valid')
        alertPrice.classList.remove('d-none')
        return false
    }
}

function validateCategory(){
var alertCategory = document.getElementById('alert-category')
    var regexCategory= /^[a-z]{5,8}$/
    if (regexCategory.test(productCategoryInput.value)){
         productCategoryInput.classList.add('is-valid')
        productCategoryInput.classList.remove('is-invalid')
        alertCategory.classList.add('d-none')
return true
    }
    else {
             productCategoryInput.classList.add('is-invalid')
        productCategoryInput.classList.remove('is-valid')
        alertCategory.classList.remove('d-none')
return false
    }
}