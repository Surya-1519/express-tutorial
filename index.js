import express from 'express'
import 'dotenv/config'

const app = express()
app.use(express.json())

const port = process.env.PORT || 3000

// app.get('/',(req,res)=>{
//     res.send("Hi there!")
// });

let teaData = []
let nextID = 1

//create new tea
app.post('/teas',(req,res)=>{
    let {name,price} = req.body
    let newTea = {id:nextID++,name:name,price:price};
    teaData.push(newTea)
    res.status(200).send(newTea);
});

//send all tea
app.get('/teas',(req,res)=>{
    res.status(200).send(teaData)
});

//send tea with ID
app.get('/teas/:id',(req,res)=>{
     const tea = teaData.find(t => t.id === parseInt(req.params.id));
     if(!tea){
        res.status(404).send("Tea not found!")
     }
     res.status(200).send(tea)
});

//update tea with ID

app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((tea) => tea.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("Tea not found");
  }

  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;

  res.status(200).send(tea);
});

// delete tea
app.delete("/teas/:id", (req, res) => {
  const index = teaData.findIndex((tea) => tea.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).send("Tea not found");
  }

  teaData.splice(index, 1);
  res.status(204).send("Deleted");
});

app.listen(port,()=>{
    console.log(`Server is up and running at port ${port}....`)
});

