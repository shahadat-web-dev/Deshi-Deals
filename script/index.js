// console.log(document);

// document.getElementById('cart-btn-steel').addEventListener('click', function(){
//   alert('steel er hari');

// })


//  function replacesAll(str){
//   return str.replacesAll(" ","").toUpperCase()
//  }

// const titles = document.querySelectorAll('.card-title');
// console.log(titles);

// for(let title of titles){
//   //  title.style.backgroundColor = 'green'
//   // title.classList.remove('card-title')

// }


// image change

// const images = document.getElementsByTagName("img");
// console.log(images);

// for(let img of images){
//   img.addEventListener("mouseenter", function(){
//     img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtiAlrsUM1MLj7-JaVS8SkEPp8-QjA3JWRiPzvOQ6sTyTBx-M0"
//   })
// }


function getElement(id) {
  const element = document.getElementById(id);
  return element;

}

// traverse technique

const cartBtn = document.getElementsByClassName('card-btn');
// console.log(cartBtn);
for (let cartButton of cartBtn) {
  cartButton.addEventListener('click', function () {
    // console.log('button clicked');

    const productImg = cartButton.parentNode.parentNode.childNodes[1].childNodes[1].src;

    const productTitle = cartButton.parentNode.parentNode.children[1].children[0].innerText;

    const productPrice = cartButton.parentNode.parentNode.children[1].children[2].children[0].innerText;

    //  Total Price add
    const totalPrice = getElement('total-price').innerText;
    const currentTotal = Number(productPrice) + Number(totalPrice);
    getElement('total-price').innerText = currentTotal;


    //  cart container add
    const cartContainer = getElement('cart-container');

    const newCart = document.createElement('div');
    newCart.innerHTML = `
               <div class=" bg-gray-200 rounded-xl flex justify-between p-4">
                <img class="w-10" src="${productImg}" alt="">
                <div class="">
                  <h2 class="font-bold">${productTitle}</h2>
                  <h2 class="font-bold">${productPrice} Tk</h2>
                   
                </div>
              </div>`;

        cartContainer.append(newCart);

    const quantity = getElement('total-quantity').innerText;
     console.log(quantity);
     const currentQuantity = Number(quantity) + 1;
     getElement("total-quantity").innerText = currentQuantity;

  });

}

document.getElementById('btn-clear').addEventListener('click',function(){
    const cartContainer = getElement('cart-container');
    cartContainer.innerHTML = "";
     getElement("total-quantity").innerText = 0;
    getElement('total-price').innerText = 0;


})

document.getElementById('make-button').addEventListener('click', function(){
    const cartContainer = getElement('cart-container');
     cartContainer.innerHTML = "";
     alert(" Your Order Booked ✅✅✅")
})












// traditional way

// document.getElementById('cart-btn-steel').addEventListener('click', function () {

//   const title = getElement('card-title-1').innerText;
//   const price = getElement('card-price-1').innerText;
//   console.log(title, price);

//   // total price k dhoro
//   const totalPrice = getElement('total-price').innerText;

//   // calculate

//   currentTotal = Number(price) + Number(totalPrice);

//   // price update koro

//   getElement('total-price').innerText = currentTotal.toFixed(2);

//   // cart-container ka doro

//   const cartContainer = getElement('cart-container');

//   // div create 

//   const newCart = document.createElement("div");
// newCart.innerHTML = ` 
//                <div class=" bg-gray-200 rounded-xl flex justify-between p-4">
//                 <img class="w-10" src="./assets/kitchen-1.png" alt="">
//                 <div class="">
//                   <h2 class="font-bold">${title}</h2>
//                   <h2 class="font-bold">${price} Tk</h2>
                   
//                 </div>
//               </div>`;

//   // cart container a jog korte hobe
//   cartContainer.append(newCart);

// })