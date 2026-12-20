products = [
    {id: '1', title: 'Mobiles', price: 11400, quantity: 300, category: 'Electronics'},
    {id: '2', title: 'Headphones', price: 4000, quantity: 250, category: 'Electronics'},
    {id: '3', title: 'T-Shirt', price: 350, quantity: 500, category: 'Apparels'}
]

const render_prod_element = document.querySelector("#render_products")
const frm_prd_el = document.querySelector("#title")
const frm_cat_el = document.querySelector("#category")
const frm_qty_el = document.querySelector("#quantity")
const frm_prc_el = document.querySelector("#price")

function update_local(prod_list = products){
    localStorage.setItem('mycart-prodlist',JSON.stringify(prod_list))
}

function get_local(prod_list){
    return JSON.parse(localStorage.getItem('mycart-prodlist'))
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
                        <button type="button" class="btn btn-secondary">Add to cart</button>
                        <button type="button" class="btn btn-danger" onclick = del_prod(${p.id})>Delete</button>
                        <button type="button" class="btn btn-success" onclick = update_prd(${p.id})>Edit</button>
                        </div>
                    </div>
                </div>

    `)
}

function update_prd(ID){
    if (ID){
        document.getElementById("submit_button" ).textContent = "Update Product"
        products = get_local()
        edit_prod = products.find((p)=> p.id == ID)
        frm_prd_el.value = edit_prod.title
        frm_qty_el.value = edit_prod.quantity
        frm_prc_el.value = edit_prod.price
        frm_cat_el.value = edit_prod.category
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

function del_prod(ID){
    products = get_local()
    index = products.findIndex((p) => p.id == ID)
    products.splice(index,1)
    update_local(products)
    render_products()

}

window.addEventListener('DOMContentLoaded',() => {

    p_list = get_local()
    if (!p_list){
        update_local()
    }
    if(render_prod_element){
        render_products()
    }
})