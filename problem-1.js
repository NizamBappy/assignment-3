function newPrice(currentPrice, discount) {

    if(typeof currentPrice !== 'number' ||
       typeof discount !== 'number' ||
       discount < 0 || discount > 100 ){
        return 'Invalid';
    }
    
        const discountAmount = (currentPrice * discount)/100;
        const discountPrice = (currentPrice - discountAmount).toFixed(3);
        return discountPrice;
}

// const price = '1200';
// const discount = 7;
const result = newPrice(1500, 20);
console.log(result)
