const fs = require('fs');
const content="html,css,javascript,typescriot,mongodb,expressjs,reactjs";

fs.writeFile('src.txt',content,(err)=>{
    if(err) throw err;
    console.log('src.txt created and content added succesfully');
});