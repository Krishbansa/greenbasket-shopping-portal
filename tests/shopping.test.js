const assert = require('assert');

const {
    calculateAmount,
    calculateCartTotal,
    calculateFinalPayable
} = require('../business-logic');

try {

    assert.strictEqual(
        calculateAmount(120, 2),
        240
    );
    console.log("✅ TC-01 Passed");

    assert.strictEqual(
        calculateCartTotal([240, 60, 120]),
        420
    );
    console.log("✅ TC-02 Passed");

    assert.strictEqual(
        calculateCartTotal([]),
        0
    );
    console.log("✅ TC-03 Passed");

    assert.strictEqual(
        calculateFinalPayable(600),
        540
    );
    console.log("✅ TC-04 Passed");

    console.log("\n All Tests Passed");

} catch (err) {

    console.error("❌ Test Failed");

    console.error(err);

    process.exit(1);
}