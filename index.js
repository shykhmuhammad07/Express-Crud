import express from 'express'

const app = express()
app.use(express.json())

let arr = [];

app.post('/', (req, res) => {
    let abc = req.body;
    abc.map((item) => {
        item.id = Math.floor(Math.random() * 1000)
        return item;
    })
    arr.push(...abc);
    res.send('user added succesfullly');
})

app.get('/', (req, res) => {
    res.send(arr);
})

app.delete('/:id' , (req, res) => {
    let {id} = req.params
    id = Number(id)
    arr = arr.filter(value => value.id !== id)
    res.send('user deleted successfully')
})

app.patch('/:id', (req, res) => {
    const {id} = req.params
    const user = req.body
    const update = arr.find((Value) => {
       return Value.id == id
    })
    Object.assign(update,user)
    res.send('user edited')

})

app.listen(3000, () =>{
    console.log("server is running");
})
