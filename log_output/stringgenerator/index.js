const randomString = Math.random().toString(36).substring(2)
const fs = require('fs')
const path = require('path')

const directory = path.join('/', 'usr', 'src', 'app', 'files')
const filePath=path.join(directory, 'hash.txt')


const logString = () => {
  const line = new Date().toISOString() + ': ' + randomString
  fs.writeFileSync(filePath, line+'\n')
  console.log(line)
}

setInterval(logString, 5000)



