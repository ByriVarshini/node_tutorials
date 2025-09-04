const express = require('express')
const path = require('path')
const app = express()
const port = 8000

app.use(express.static(path.join(__dirname, "public")))//takes defaultly index.html page from public folder but if it is other than index it shows error

app.get('/hello', (req, res) => {
  res.send('Hello World!')
})
   
app.get('/api/posts/:year/:month', (req, res) => {
    res.send(req.params)
    res.send(req.query)//req.query is used to get the data from the url
  })
  app.get('/about',(req,res)=> {
    res.sendFile(path.join(__dirname,'about.html'))
    res.status(500);
})
app.get('/json', (req, res) => {
    res.json({name: 'varshu', age: 20, city: 'Warangal'})
  })
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})