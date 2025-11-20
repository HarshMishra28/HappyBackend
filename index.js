require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/facebook', (req ,res) => {
    res.send('Sundaram Mishra')
})
app.get('/login', (req, res) => {
    res.send('My Name is Sundaram Mishra and this is to clarify the conceppt of HotReloading')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
}) 
