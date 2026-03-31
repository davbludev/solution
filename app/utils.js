const fs = require("fs");
const readline = require("readline");

function countSafeLines(reportInput) {
    let safeLinesNum = 0;

    let num = 0;
    let hasDigits = false;
    let count = 0;
    let prev = 0;
    let direction = 0; // 1 = increase, -1 = decrease
    let isSafe = true;

    function reset() {
        num = 0;
        hasDigits = false;
        count = 0;
        prev = 0;
        direction = 0;
        isSafe = true;
    }

    function finalizeNumber() {
        if (!hasDigits) return;

        if (count === 0) {
            prev = num;
            count = 1;
        } else {
            const diff = num - prev;
            const absDiff = diff < 0 ? -diff : diff;

            if (absDiff < 1 || absDiff > 3) {
                isSafe = false;
            } else {
                const currentDirection = diff > 0 ? 1 : -1;

                if (direction === 0) {
                    direction = currentDirection;
                } else if (direction !== currentDirection) {
                    isSafe = false;
                }
            }

            prev = num;
            count++;
        }

        num = 0;
        hasDigits = false;
    }

    function finalizeLine() {
        finalizeNumber();

        if (isSafe) {
            safeLinesNum++;
        }

        reset();
    }

    for (let i = 0; i < reportInput.length; ++i) {
        const ch = reportInput[i];

        if (ch >= '0' && ch <= '9') {
            num = num * 10 + (ch.charCodeAt(0) - 48);
            hasDigits = true;
            continue;
        }

        if (ch === ' ') {
            finalizeNumber();
            continue;
        }

        if (ch === '\n' || ch === '\r') {
            if (i + 1 < reportInput.length && reportInput[i + 1] === '\n') {
                i++;
            }
            finalizeLine();
            continue;
        }

        finalizeLine();
    }

    finalizeLine();

    return safeLinesNum;
}

module.exports = {
    countSafeLines
};
