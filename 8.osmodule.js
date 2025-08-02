const user= require('os')

const info = user.userInfo()
console.log(info)
console.log(`the system uptime is ${user.uptime()}`)
const data={
    name: user.type() ,
    totalmem: user.totalmem(),
    freemem: user.freemem(),

}
console.log(data)