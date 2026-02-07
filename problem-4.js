

/*function signature/sample */
function gonoVote(array) {
    // console.log(array);
    // console.log(Array.isArray(array));
    if(!Array.isArray(array) ){
        return "Invalid";
    }
    let haCount = 0;
    let naCount = 0;

    for(let arr of array){
        console.log(arr);
        if(arr === 'ha'){
            haCount++;
        }
        else{
            naCount++;
        }

        // arr ==='ha' ? haCount++ : naCount++;
    }
    if(haCount > naCount){
        return true;
    }
    else if(haCount === naCount){
        return 'equal';
    }
    else{
        return false;
    }

    // return haCount > naCount ? true : haCount === naCount ? 'equal':false;
}

const vote =['ha', 'na','ha'];
const result = gonoVote(vote);
console.log(result);




