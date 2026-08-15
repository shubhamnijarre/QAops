
const base=require('@playwright/test');
const { expect } = require('./sample');



const customtest = base.test.extend(
{

    testdata:{username: "snijarre@gmail.com",
    password:"Kraken_9971"

    }
    ,
    abc:async({page},use)=>
    { 
    console.log("abc is running");
    await use();
    console.log("abc is ending");
        
    }

    
}
);

module.exports = { customtest,base:base.test
};