const randomString = Math.random().toString(36).substring(2)

const logString = () => {
  console.log(new Date().toISOString() + ': ' + randomString)
}

setInterval(logString, 5000)
