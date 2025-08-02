const { readFile,writeFile } = require("fs")

readFile('.\\selamu\\first.txt','utf8', (err,result1)=>{
    if (err){
        console.log(err)
        return
    }
    console.log(result1);
     readFile('.\\selamu\\second.txt', 'utf8', (err, result) => {
    if (err) {
      console.log(err)
      return}
      console.log(result);
       writeFile(
      '.\\selamu\\result-async.txt',
      `Here is the final result : ${result1}, ${result}`,
      (err, result3) => {
        if (err) {
          console.log(err)
          return}
          console.log(result3)
        })
    })
    }
)