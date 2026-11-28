const book = {
  title: "Мастер и Маргарита",
  author: "Булгаков М.А.",
  year: 1967,
  pages: 480,
  available: true,
  info() {
    return `Название ${this.title}, Автор ${this.author}, ${this.year} г., ${this.pages} стр.`  
  }
}  
console.log(book.info())   

const {title, author, rating=0}=book
console.log(title, "|", author, "|", rating)  

const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]
const names=students.filter(student=>student.passed).map(student=>student.name)
console.log(names.join(", ")) 

const best=students.find(student=>student.grade>4.5)
console.log(best.name,best.grade) 

const avg=students.reduce((acc,student)=>acc+student.grade,0)/students.length
console.log(avg.toFixed(2)) 

function mergUsers(user1, user2){
    return{...user1, ...user2}
}
const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
console.log(mergUsers(u1, u2)) 

function countByField(arr, field){
    return arr.reduce((acc,obj)=>{
        const key=obj[field]
        acc[key]=(acc[key]||0)+1
        return acc
    },{})
}
console.log(countByField(students, "passed")) 