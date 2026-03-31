const test = require("node:test");
const assert = require("node:assert/strict");
const {countSafeLines} = require("../app/utils");

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomReport(safeLinesNum, unsafeLinesNum, lineEnding) {
    lineEnding = lineEnding || "\n";

    const LINE_CODE_SAFE = 0;
    const LINE_CODE_UNSAFE = 1;

    const seed = [];
    if (safeLinesNum > 0) seed.push(...Array(safeLinesNum).fill(LINE_CODE_SAFE));
    if (unsafeLinesNum > 0) seed.push(...Array(unsafeLinesNum).fill(LINE_CODE_UNSAFE));
    seed.sort(() => Math.random() - 0.5);

    let safeLineCaseIndex = 0;
    const safeLinesCases = [
        "1 2 3 4 5",
        "1 2 3 4 7",
        "1 4 5 7 10",
        "10 7 5 4 1",
        "10 9 8 7 6"
    ];

    const report = [];
    for (let i = 0; i < seed.length; ++i) {
        const lineCode = seed[i];
        let line = "";

        if (lineCode === LINE_CODE_SAFE) {
            if (safeLineCaseIndex !== safeLinesCases.length) {
                line = safeLinesCases[safeLineCaseIndex++];
            } else {
                const safeLineNums = [];
                let prevNum;
                for (let j = 0; j < 5; ++j) {
                    if (safeLineNums.length === 0) {
                        prevNum = randomInt(1, 100);
                        safeLineNums.push(prevNum.toString());
                        continue;
                    }

                    prevNum = prevNum + randomInt(1, 3);
                    safeLineNums.push(prevNum.toString());
                }

                const direction = randomInt(0, 1);
                if (direction === 0) {
                    safeLineNums.reverse();
                }

                line = safeLineNums.join(" ");
            }
        } else if (lineCode === LINE_CODE_UNSAFE) {
            const unsafeLineNums = Array(randomInt(1, 10)).fill(0);
            let direction = 1;
            for (let j = 0; j < unsafeLineNums.length; ++j) {
                if (unsafeLineNums[0] > 0) {
                    unsafeLineNums[j] = Math.max(1, unsafeLineNums[j - 1] + (randomInt(1, 100) * direction));
                    direction *= -1;
                    continue;
                }

                unsafeLineNums[j] = randomInt(1, 100);
            }

            line = unsafeLineNums.join(" ");
        }

        report.push(line);
    }

    return report.join(lineEnding);
}

const safeLinesNum = 3;
const unsafeLinesNum = 3;

test(`expected ${safeLinesNum} safe lines with \\n endline`, () => {
    const report = generateRandomReport(safeLinesNum, unsafeLinesNum, "\n");
    assert.equal(countSafeLines(report), safeLinesNum);
});

test(`expected ${safeLinesNum} safe lines with \\r endline`, () => {
    const report = generateRandomReport(safeLinesNum, unsafeLinesNum, "\r");
    assert.equal(countSafeLines(report), safeLinesNum);
});

test(`expected ${safeLinesNum} safe lines with \\n\\r endline`, () => {
    const report = generateRandomReport(safeLinesNum, unsafeLinesNum, "\n\r");
    assert.equal(countSafeLines(report), safeLinesNum);
});
