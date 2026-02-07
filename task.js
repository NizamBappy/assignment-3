function stringCount(str){
    const string = str.split(' ').join('');
    console.log(string);
    // let count = 0;
    // for(let str of string){
    //     count++;
    // }
    // console.log(count);
}
const sentence = 'I am a little honest person';
const result = stringCount(sentence);
console.log(result);