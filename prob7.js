




// 7. find() with object 
// িনেচর product array থেক প্রথম যই product 
// এর দাম 500 টাকার বিশ, সটােক খু ঁেজ বর কেরা: 


const products = [
    { id: 1, name: "Mouse", price: 300 },
    { id: 2, name: "Keyboard", price: 700 },
    { id: 3, name: "Monitor", price: 1200 }
];


let BG = products.find(numb => numb.price > 500)

console.log(BG)




