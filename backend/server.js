
const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());

let products=[
{id:1,name:'Luxury Bag',price:120,stock:10},
{id:2,name:'Premium Hoodie',price:80,stock:20},
{id:3,name:'Signature Cap',price:40,stock:30}
];

app.get('/',(req,res)=>res.send('BlaqMav API Running'));
app.get('/products',(req,res)=>res.json(products));
app.post('/products',(req,res)=>{
 const p={id:Date.now(),...req.body};
 products.push(p);
 res.json(p);
});

app.listen(process.env.PORT||5000,()=>console.log('Running'));
