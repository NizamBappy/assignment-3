/*function signature/sample */
function finalScore (omr) {
    // console.log(omr);
     if(typeof omr !== 'object'||
        typeof omr.right !== 'number'||
        typeof omr.wrong !== 'number'||
        typeof omr.skip !== 'number'
     ){
        return 'Invalid';
    }
    
    const rightMark = 1;
    const wrongMark = 0.5;
    const skipMark = 0;
    const rightValue = omr.right;
    const wrongValue = omr.wrong;
    const skipValue = omr.skip;

    const sumValue = rightValue + wrongValue + skipValue
    // console.log(sumValue);
    if(sumValue > 100){
        return 'Invalid';
    }

    const rightScore = rightMark * rightValue;
    const wrongScore = wrongMark * wrongValue;
    const skipScore = skipMark * skipValue;

    const totalScore = Math.round(rightScore + skipScore - wrongScore);

    return totalScore;
}

const score ={};
const result = finalScore(score)
console.log(result);

