const {readFileSync, writeFileSync, unlinkSync} = require('fs');
const { writeFile } = require('fs/promises');
const first=readFileSync('.\\selamu\\first.txt', 'utf8')
    

writeFileSync('.\\selamu\\last.txt',`hi ${first}`)
// unlinkSync('.\\selamu\\last.text')