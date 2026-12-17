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

let cart = [];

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

closeModalBtn.addEventListener("click", function(){
    cartmodal.style.display ="none"
})

menu.addEventListener("click", function(event){
   // console.log(event.target)

let parentButton = event.target.closest(".add-to-cart-btn")

if(parentButton){
    const name = parentButton.getAttribute("data-name")
    const price = parseFloat(parentButton.getAttribute("data-price"))
   
    addToCart(name, price)
   
}

})
//Função para adicionar no carrinho
function addToCart(name, price){
    const existingItem = cart.find(item => item.name === name)
    if(existingItem){
        existingItem.quantity +=1;
    }else{
        cart.push({
        name,
        price,
        quantity: 1,
    })
    }
updateCartModal()    
}

//ATUALIZAR CARRINHO
function updateCartModal(){
    cartItemsContainer.innerHTML ="";
    let total =0;

cart.forEach(item =>{
    const cartItemsElement = document.createElement("div");

    cartItemsElement.innerHTML = `
    <div>
    <div>
    <p>${item.name}</p>
    <p>${item.quantity}</p>
    <p>${item.price}</p>
    </div> 
    <div>
    <button>
    Remover
    </button>
    </div>

    </div>
    `
    
})
}