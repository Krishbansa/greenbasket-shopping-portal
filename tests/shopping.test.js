const assert = require('assert');

const {
    calculateAmount,
    calculateCartTotal
} = require('../business-logic');

try {

    assert.equal(
        calculateAmount(120,2),
        240
    );

    console.log("TC01 PASSED");

    assert.equal(
        calculateCartTotal([240,60,120]),
        420
    );

    console.log("TC02 PASSED");

    assert.equal(
        calculateCartTotal([]),
        0
    );

    console.log("TC03 PASSED");

}
catch(err){

    console.error(err);

    process.exit(1);

}