const PORT=process.env.PORT || 3000

const http = require('http')
const fs = require('fs')
const path = require('path')

const filePath = path.join('/', 'usr', 'src', 'app', 'files', 'hash.txt')

const server = http.createServer((req, res) => {    
    let content
    try {
        content = fs.readFileSync(filePath, 'utf-8')
    } catch (err) {
        content = 'No data yet, try again in few seconds'
    }
    res.writeHead(200, {'Content-Type': 'text/plain'})
    res.end(content)
})

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`)
})
    
