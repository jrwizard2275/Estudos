const menu = document.getElementById("menu")
const cartbtn = document.getElementById("cart-btn")
const cartmodal = document.getElementById("cart-modal")
const cartItemsContainer = document.getElementById("cart-items")
const cartTotal = document.getElementById("cart-total")
const checkoutBtn = document.getElementById("checkout-btn")
const closeModalBtn = document.getElementById("close-modal-btn")
const cartCounter = document.getElementById("cart-count")
const adressInput = document.getElementById("adress")
const addressWarn = document.getElementById("address-warn")

//ABRIR O MODAL DO CARRINHO
cartbtn.addEventListener("click", function(){
cartmodal.style.display = "flex"
})
//FECHAR O MODAL]
cartmodal.addEventListener("click", function(event){
if(event.target===cartmodal){
    cartmodal.style.display ="none"
}
})