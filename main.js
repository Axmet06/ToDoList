//  События - Events
// События - это сообщение о том что-то произошло(пользователь кликнул, нажал клавишу, загрузил документ)
// DOM - дом элементы генерируют события

// target - источник события
// event - объект события 
// handler - слушатель
// addEventListener - регистрация
// removeEventListener - удаление

const btn = document.getElementById('btn')
function onClick(e){
    alert('Кнопка нажата',e.target)
}
btn.addEventListener('click',onClick)



// Event - содержит информацию: type,target,currentTarget,timeStamp
// Методы - preventDefoult() - отменить действие

const link = document.getElementById('link')
link.addEventListener('click',function(e){
    e.preventDefault()
    alert('Переход отменен')
})


const minus = document.getElementById('mines')
const countElement = document.getElementById('count')
const plus = document.getElementById('plus')

let count = 0

plus.addEventListener('click', ()=>{
    count++
    countElement.textContent = count
})
minus.addEventListener('click', ()=>{
    count--
    countElement.textContent = count
})



// ============== To Do List =====================
const input = document.getElementById('input')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('list')

addBtn?.addEventListener('click', () => {
    const text = input?.value.trim()

    if(text !== "") {
        // Создаем элемент списка
        const li = document.createElement('li')
        li.textContent = text

        // Кнопка удалить
        const del = document.createElement('span')
        del.textContent = '🗑'
        del.className = 'delete'

        del.addEventListener('click', ()=>{
            li.remove()
        })
        li.appendChild(del)
        list?.appendChild(li)
        input.value = "" // очищаем поле

    }
})
