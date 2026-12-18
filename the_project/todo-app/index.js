const PORT=process.env.PORT || 3000

const http = require('http')
const fs = require('fs')
const path = require('path')

const html = fs.readFileSync(path.join(__dirname, 'index.html'))
const server = http.createServer((req, res) => {    
    res.writeHead(200, {'Content-Type': 'text/html'})
    res.end(html)
})

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`)
})
    
