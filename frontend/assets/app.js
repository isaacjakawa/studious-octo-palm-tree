
const products=[
{name:'Luxury Bag',price:120},
{name:'Premium Hoodie',price:80},
{name:'Signature Cap',price:40}
];
document.getElementById('products').innerHTML=products.map(
p=>`<div class="card"><h3>${p.name}</h3><p>$${p.price}</p><button>Add to Cart</button></div>`
).join('');
