
// const base=require('@playwright/test');
// const { expect } = require('./sample');
import {test as base,expect} from '@playwright/test';

export type testdata = {
    username:string,
    password:string
}
export const customtest = base.extend<{testdata:testdata}>(
{

    testdata:{username: "snijarre@gmail.com",
    password:"Kraken_9971"

    }
    

    
}
);

// module.exports = { customtest,base:base.test
// };