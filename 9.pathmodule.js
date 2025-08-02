const path = require ('path')
console.log(path.sep)

const join = path.join('/selamu', 'feleke', 'sugamo')
console.log(join)

const absolutejoin = path.join(__dirname,'/selamu', 'feleke', 'sugamo')
console.log(absolutejoin)

const absolute = path.resolve('selamu', 'feleke', 'sugamo')
console.log(absolute)