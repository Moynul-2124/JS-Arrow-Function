



// 10. Chaining (filter + map) 
// িনেচর সংখ্যার array থেক শুধু 
// even numbers বর কেরা, তারপর তােদর double কেরা filter() 
// + map() একসােথ ব্যবহার কের: 



const numbers = [1, 2, 3, 4, 5, 6];


let BG = numbers.filter(numb => numb % 2 == 0).map(numb => numb * 2)

console.log(BG)








