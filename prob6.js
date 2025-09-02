


// filter() with condition 
// িনেচর student array থেক 
// যােদর marks ≥ 40, শুধু তােদর নাম িরটান কেরা: 

const students = [
    { name: "Rafi", marks: 35 },
    { name: "Nusrat", marks: 50 },
    { name: "Jamil", marks: 42 }
];


let BG = students.filter(numb => numb.marks >= 40).map(m=>m.name)

console.log(BG)


