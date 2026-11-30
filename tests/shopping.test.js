const assert = require('assert');

const {
    calculateAmount,
    calculateCartTotal
} = require('../business-logic');

try {
    assert.strictEqual(
        calculateAmount(120, 2),
        240
    );
    console.log("✅ TC01 Passed");

    assert.strictEqual(
        calculateCartTotal([240, 120, 60]),
        420
    );
    console.log("✅ TC02 Passed");

    let errorThrown = false;

    try {
        calculateAmount(100, 0);
    } catch (err) {
        errorThrown = true;
    }

    assert.strictEqual(errorThrown, true);
    console.log("✅ TC03 Passed");

    console.log("\n All Tests Passed");

} catch (err) {
    console.error("❌ Test Failed");
    console.error(err);
    process.exit(1);
}