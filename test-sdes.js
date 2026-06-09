// Test SDES key generation
const fs = require('fs');

// Read and evaluate SDES module
const sdesCode = fs.readFileSync('./modules/sdes.js', 'utf8');
const moduleScope = {};
eval(`(function() { ${sdesCode} return SDES; }).call(moduleScope)`);
const SDES = moduleScope.SDES;

console.log('Testing SDES Key Generation:');
console.log('Input key: 1010000010');

try {
    const result = SDES.generateRoundKeys('1010000010');
    console.log('Success:', result.success);
    console.log('Round Keys:', result.roundKeys);
    console.log('K1:', result.roundKeys[0], 'Length:', result.roundKeys[0].length);
    console.log('K2:', result.roundKeys[1], 'Length:', result.roundKeys[1].length);
    
    console.log('\nSteps:');
    result.steps.forEach((step, i) => {
        console.log('Step ' + (i+1) + ': ' + step.title);
        console.log('  Left: ' + (step.left || 'N/A'));
        console.log('  Right: ' + (step.right || 'N/A'));
        console.log('  Output: ' + (step.output || 'N/A'));
        console.log('');
    });
} catch (error) {
    console.error('Error:', error.message);
}
