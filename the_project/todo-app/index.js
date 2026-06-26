const PORT=process.env.PORT || 3000

const http = require('http')

const server = http.createServer((req, res) => {
    res.end('Hello')
})

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`)
})
    
