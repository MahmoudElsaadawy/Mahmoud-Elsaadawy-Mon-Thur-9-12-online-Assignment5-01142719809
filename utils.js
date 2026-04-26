import fs from "fs/promises"

export const myReadFile = async (path)=> JSON.parse(await fs.readFile(path, "utf-8"))
export const myWriteFile = (path, content)=> fs.writeFile(path, JSON.stringify(content))
export const findUserIndex = (data, userID)=> data.findIndex(user=> user.id == userID)
export const getUserByName = (data, name)=> data.findIndex(user=> user.name == name)