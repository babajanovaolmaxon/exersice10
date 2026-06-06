// Foydalanuvchidan sonni kiritishni so'raymiz (Brauzer uchun)
let son = prompt("Sonni kiriting:");

// Kiritilgan qiymatni songa o'giramiz
son = Number(son);

// Sonning juft yoki toqligini tekshiramiz
if (son % 2 === 0) {
    console.log(`${son} - juft son`);
    alert(`${son} - juft son`);
} else {
    console.log(`${son} - toq son`);
    alert(`${son} - toq son`);
}
