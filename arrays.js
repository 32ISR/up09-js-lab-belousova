const grades=[4, 5, 3, 5, 2, 4, 5, 3]
const sum=grades.reduce((acc, current)=>acc+current,0)
const average=sum/grades.length
console.log(average.toFixed(2)) 

const hightGrades=grades.filter(grade=>grade>3)
const gradeStrings=hightGrades.map(grade=>`${grade}`)
console.log(gradeStrings) 

const fruits=["банан", "яблоко", "вишня", "абрикос", "груша"]
const sort=fruits.sort()
console.log(sort.join(", "))

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const cheapProducts=products.filter(product=>product.price<10000)
console.log(cheapProducts)

const productsNames=products.map(product=>product.name)
console.log(productsNames)

const total=products.reduce((total,product)=>total+product.price,0)
console.log(total)

const numbers=[12, 45, 7, 33, 18]
const numOver40=numbers.some(num=>num>40)
const numOver5=numbers.every(num=>num>5)
console.log(numOver40)
console.log(numOver5)