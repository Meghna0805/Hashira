const fs = require('fs');
const path = require('path');
const BigNumber = require('bignumber.js'); 


function baseToDecimal(value, base) {

  return new BigNumber(value, base);
}

function lagrangeConstantTerm(data) {
    const xPoints = [];
    const yPoints = [];

    for (const key in data) {
        if (key === 'keys') continue;
        const base = parseInt(data[key].base);
        const value = data[key].value;
        const yDecimal = baseToDecimal(value, base);
        xPoints.push(parseInt(key));
        yPoints.push(yDecimal);
    }

    const n = xPoints.length;
    let c = new BigNumber(0);

    for (let i = 0; i < n; i++) {
        let term = yPoints[i];
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                const numerator = new BigNumber(0).minus(xPoints[j]);
                const denominator = new BigNumber(xPoints[i]).minus(xPoints[j]);
                term = term.multipliedBy(numerator.dividedBy(denominator));
            }
        }
        c = c.plus(term);
    }

    return c;
}

// Load JSON file
const filePath = path.join(__dirname, 'data.json');
const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

const constantTerm = lagrangeConstantTerm(jsonData);
console.log("Constant term (c) =", constantTerm.toFixed());
