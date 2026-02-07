/*function signature/sample */
function validOtp(otp) {
    // console.log(otp);
    const otpLength = 8;
     if(typeof otp !== 'string'){
        return 'Invalid';
    }
    let length = otp.length;
    // console.log(length);
    let startWith = otp.startsWith('ph-');
    // console.log(startWith);

    if(length >= otpLength && startWith === true){
        return true;
    }
    else{
        return false;
    }
    // return length >= otpLength && startWith === true? true : false; 
}
const otp = "ph-10985";
const result = validOtp(otp);
console.log(result);