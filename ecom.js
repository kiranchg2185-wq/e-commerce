products = [
    {id: '1', title: 'Mobiles', price: 11400, quantity: 300, category: 'Electronics'},
    {id: '2', title: 'Headphones', price: 4000, quantity: 250, category: 'Electronics'},
    {id: '3', title: 'T-Shirt', price: 350, quantity: 500, category: 'Apparels'}
]

cart = []

const shipping_charges = 100
const discount = 5

const render_prod_element = document.querySelector("#render_products")
const frm_prd_el = document.querySelector("#title")
const frm_cat_el = document.querySelector("#category")
const frm_qty_el = document.querySelector("#quantity")
const frm_prc_el = document.querySelector("#price")
const addUpdateBTN  = document.getElementById("submit_button")
const cartRenderElmt = document.querySelector("#cartList")

let editID = null

// Get and set local storage details

function update_local(prod_list = products){
    localStorage.setItem('mycart-prodlist',JSON.stringify(prod_list))
}

function get_local(prod_list){
    return JSON.parse(localStorage.getItem('mycart-prodlist'))
}

// Get and set cart details

function saveCartToLocal(cartList = cart){
    localStorage.setItem("mycart-prodlist",JSON.stringify(cartList))
}
function getCArtFromLocal(){
    return JSON.parse(localStorage.getItem("mycart-prodlist"))
}

function render_products(){
    products = get_local()
    render_prod_element.innerHTML = products.map((p,i) => `
                <div class="col">
                    <div class="card text-white bg-primary mb-3" style="max-width: 20rem;">
                        <div class="card-header">${p.title}</div>
                        <div class="card-body">
                        <span class="badge bg-warning mb-2">${p.category}</span>
                        <p>Quantity: ${p.quantity}</p>
                        <p>Price: $ <i>${p.price}</i></p>
                        <button type="button" class="btn btn-secondary" onclick = addToCart(${p.id})>Add to cart</button>
                        <button type="button" class="btn btn-danger" onclick = del_prod(${p.id})>Delete</button>
                        <button type="button" class="btn btn-success" onclick = EditProduct(${p.id})>Edit</button>
                        </div>
                    </div>
                </div>

    `)
}

function EditProduct(ID){
    
        // console.log(ID)
        prods = get_local()
        prodForUpdate = prods.find((p)=>p.id == ID)
        frm_prd_el.value = prodForUpdate.title
        frm_cat_el.value = prodForUpdate.category
        frm_prc_el.value = prodForUpdate.price
        frm_qty_el.value = prodForUpdate.quantity
        editID = ID;
        document.getElementById("submit_button").textContent = "Update Product";
        return editID
}

function update_prd(ID){
    if (editID !== null) {
        // console.log(ID)
        prods = get_local()
        index = prods.findIndex((p)=>p.id == editID)
        prods[index].title = frm_prd_el.value
        prods[index].category = frm_cat_el.value
        prods[index].price = frm_prc_el.value
        prods[index].quantity = frm_qty_el.value
        update_local(prods)
        render_products()
          editID = null;
             document.getElementById("submit_button").textContent = "Add Product";
    }else {

    new_product = {
          id: Date.now(),
          title: frm_prd_el.value,
          price: frm_prc_el.value,
          quantity: frm_qty_el.value,
          category: frm_cat_el.value,
    }
    products = get_local()
    products.push(new_product)
    update_local(products)
    render_products()

    }
}

if(addUpdateBTN){
addUpdateBTN.addEventListener("click",submit_button)
}

function del_prod(ID){
    products = get_local()
    index = products.findIndex((p) => p.id == ID)
    products.splice(index,1)
    update_local(products)
    render_products()

}

function addToCart(ID){
    prodFromLocal = get_local()
    prodForCart = prodFromLocal.find((p)=>p.id == ID)
    if(!prodForCart){
        alert("Product not found")
    }
    if(prodForCart.quantity <1){
        alert("Product Not Available")
    }
    cartFrmLocal = getCArtFromLocal()
    Index = cartFrmLocal.findIndex((p)=>p.prod_id == ID)
    if(Index == -1){
         payload = {
         prod_id:prodForCart.id,
         prod_title:prodForCart.title,
         prod_price:prodForCart.price, 
         prod_quantity:1
        }
        cartFrmLocal.push(payload)
        saveCartToLocal(cartFrmLocal)
    }else{
        cartFrmLocal[Index].prod_quantity += 1 
        saveCartToLocal(cartFrmLocal)
    }
    document.querySelector("#cartLength").textContent = cartFrmLocal.length

   console.log(cartFrmLocal)
}

function renderCart(){
        cartFrmLocal = getCArtFromLocal()
        cartRenderElmt.innerHTML = cartFrmLocal.map((p,i)=>`
                    <tr>
                        <th scope="col">${i+1}</th>
                        <th scope="col">${p.prod_title}</th>
                        <th scope="col">${p.prod_price}</th>
                        <th scope="col">
                            <button>-</button>
                            ${p.prod_quantity}
                            <button>+</button>
                        </th>
                        <th scope="col">${p.prod_quantity*p.prod_price}</th>
                        <th scope="col">
                            <button>Remove</button>
                        </th>
    </tr>
        `).join("")
    
    amtOfAllProducts = cartFrmLocal.reduce((s,p)=>{
        return s = s + p.prod_price * p.prod_quantity 
    },0)
    discountedPrice = amtOfAllProducts * 5 / 100
    TotalAmount = amtOfAllProducts - discountedPrice + shipping_charges 

    amtDetailsElmt.innerHTML = `
    <div>

    <p>Amount Of All Products : &#8377; <i><del>${amtOfAllProducts}</del></i></p>
    <p>discountedPrice : &#8377; <i>${discountedPrice}</i></p>
    <p>Total Amount : &#8377; <i>${TotalAmount}</i></p>


    <p></p>
    <p></p>


    </div>
    `

}

window.addEventListener('DOMContentLoaded',() => {

    p_list = get_local()
    if (!p_list){
        update_local()
    }
    if(render_prod_element){
        render_products()
    }
    cartFrmLocal = getCArtFromLocal()
    document.querySelector("#cartLength").textContent = cartFrmLocal.length
    if(!cartFrmLocal){
        saveCartToLocal()
    }
    if(cartRenderElmt){
        renderCart()
    }
})