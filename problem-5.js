/*function signature/sample */
function  analyzeText(str) {
    // console.log(typeof str);
    if(typeof str !== 'string' || str.trim() === ""){
        return 'Invalid';
    }
    const words = str.split(' ');
    let longwords = "";
    // console.log(words);
    for(let word of words){
        //  console.log(word);
        if(word.length > longwords.length){
            longwords = word;
        }
    }
    // let token = 0;
    // const string = str.split(' ').join('');
    // for(let word of string){
    //     token++;
    // }
    const token = str.split(' ').join('').length;
    return {
        longwords,
        token,
    }
}

const string = '        ';
const result = analyzeText(string);
console.log(result);