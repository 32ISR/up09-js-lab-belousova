const sentence = "  javascript — это просто!  "
console.log(sentence.trim().toUpperCase().slice(0,1)+sentence.trim().slice(1) ) 

const name = "Иван Иванов"
const group = "ИСР-21"
const sr_bal = 4.75
console.log(`Студентка ${name}, группа ${group}, средний бал: ${sr_bal}`)

const date="2025-03-15"
const parts= date.split("-")
console.log(`${parts[2]}.${parts[1]}.${parts[0]}`)

const dev="Node.js разработчик"
console.log("Начинается с:", dev.startsWith("Node")) 
console.log("Заканчивается на:", dev.endsWith("разработчик")) 

const account=42
const format=String(account).padStart(8, "0")
console.log(format) 