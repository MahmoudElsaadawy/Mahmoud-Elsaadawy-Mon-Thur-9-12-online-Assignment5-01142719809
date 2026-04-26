import express from "express"
import { myReadFile, myWriteFile, findUserIndex, getUserByName} from "./utils.js"

const app = express()
const PORT = 3000

app.use(express.json())

//1
app.post("/user",async (req, res)=> {
  const data = await myReadFile("./users.json")
  const {name, email, age} = req.body
  data[0].idCounter ++

  if (data.find(user => user.email == email)){
    return res.json({message: "Email already exists."})
  }
  data.push(
    {
      id: data[0].idCounter,
      name,
      email,
      age
    })
  myWriteFile("./users.json", data)
  return res.json({message: "User added successfully."})
})

//2
app.patch("/user/:id", async(req, res)=> {
  const data = await myReadFile("./users.json")
  const userID = req.params.id
  const {name, email, age} = req.body
  const userIndex = findUserIndex(data, userID)
  const isEmailExist = data.find(user => user.email == email && user.id != userID)
  data[0].idCounter ++

  if (userIndex == -1){
    return res.json({message: "User ID not found."})
  }

  if (isEmailExist){
    return res.json({message: "Email already exists."})
  }

  if (name) {data[userIndex].name = name}
  if (email) {data[userIndex].email = email}
  if (age) {data[userIndex].age = age}

  myWriteFile("./users.json", data)
  return res.json({message: "User updated successfully."})
})

//3
app.delete("/user{/:id}", async(req, res)=> {
  const data = await myReadFile("./users.json")
  let userID = req.params.id

  if (!userID){
    userID = req.body.id
  }

  const userIndex = findUserIndex(data, userID)
  data[0].idCounter ++

  if (userIndex == -1){
    return res.json({message: "User ID not found."})
  }

  data.splice(userIndex, 1)

  myWriteFile("./users.json", data)
  return res.json({message: "User deleted successfully."})
})

//4
app.get("/user/getByName", async(req, res)=> {
  const data = await myReadFile("./users.json")
  const name = req.query.name
  const userIndex = getUserByName(data, name)

  if (userIndex == -1){
    res.json({message: "User name not found."})
  }

  res.json(data[userIndex])
})

//5
app.get("/user", async(req, res)=> {
  const data = await myReadFile("./users.json")
  res.json(data)
})

//6
app.get("/user/filter", async(req, res)=> {
  const data = await myReadFile("./users.json")
  const minAge = req.query.minAge
  const foundUsers = []

  data.forEach((user)=>{
    if (user.age >= minAge){
      foundUsers.push(user)
    }
  })

  if (foundUsers.length == 0){
    res.json({message: "no user found"})
  }

  res.json(foundUsers)
})

//7
app.get("/user/:id", async(req, res)=> {
  const data = await myReadFile("./users.json")
  const userID = req.params.id
  const userIndex = findUserIndex(data, userID)

  if (userIndex == -1){
    res.json({message: "User not found."})
  }

  res.json(data[userIndex])
})

app.listen(PORT, ()=>{
  console.log(`listening on port ${PORT}`)
})