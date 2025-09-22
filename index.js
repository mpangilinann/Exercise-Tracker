const express = require('express')
const app = express()
const cors = require('cors')
require('dotenv').config()

// Trust proxy for Replit environment
app.set('trust proxy', true)

app.use(cors())
app.use(express.static('public'))
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

// Request logging for debugging
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) {
    console.log(`${req.method} ${req.path} ${JSON.stringify(req.query)} ${JSON.stringify(req.body)}`)
  }
  next()
})

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
});





// In-memory storage
let nextId = 1;
const users = new Map();

app.post('/api/users', (req,res)=>{const {username}=req.body;if(!username)return res.status(400).json({error:'username required'});const _id=String(nextId++);users.set(_id,{_id,username,log:[]});res.json({username,_id});});

app.get('/api/users',(req,res)=>{res.json(Array.from(users.values()).map(u=>({_id:u._id,username:u.username})));});

app.post('/api/users/:_id/exercises',(req,res)=>{const u=users.get(req.params._id);if(!u)return res.status(404).json({error:'user not found'});let {description,duration,date}=req.body;duration=Number(duration);let d=date?new Date(date+'T00:00:00Z'):new Date();if(isNaN(d))d=new Date();const entry={description,duration,date:d};u.log.push(entry);res.json({_id:u._id,username:u.username,date:d.toDateString(),duration,description});});

app.get('/api/users/:_id/logs',(req,res)=>{const u=users.get(req.params._id);if(!u)return res.status(404).json({error:'user not found'});let {from,to,limit}=req.query;let fd=from?new Date(from+'T00:00:00Z'):null;let td=to?new Date(to+'T23:59:59Z'):null;const filtered=u.log.filter(e=>{const t=e.date.getTime();if(fd&&!isNaN(fd)&&t<fd.getTime())return false;if(td&&!isNaN(td)&&t>td.getTime())return false;return true;});const n=parseInt(limit,10);const logs=!isNaN(n)?filtered.slice(0,n):filtered;res.json({_id:u._id,username:u.username,count:logs.length,log:logs.map(e=>({description:e.description,duration:e.duration,date:e.date.toDateString()}))});});

const PORT = process.env.PORT || 5000
const listener = app.listen(PORT, '0.0.0.0', () => {
  console.log('Your app is listening on port ' + listener.address().port)
})
