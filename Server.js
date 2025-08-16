const express = require('express')
const mongoose = require('mongoose')
const path = require('path') 
const port = 4200

const app = express();
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/login_data')

const db = mongoose.connection
db.once('open', () => {
    console.log('Connected to MongoDB'); 
})

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    username: String,
    password: String,
    confirmPassword: String    
})   

const Users = mongoose.model("data",userSchema) 

app.get('/', (req, res) => { 
    res.sendFile(path.join(__dirname + '/form.html'))
})

app.post('/post', async (req, res) => {
    const { name, email, username, password, confirmPassword } = req.body;
    const user = new Users({
        name,
        email,
        username,
        password,
        confirmPassword
    }) 
    user.save()
    console.log(user) 
    res.send("Registeration successful")
})

app.listen(port, () => { 
    console.log(`Server is running on port ${port}`);
})