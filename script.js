
const time = document.querySelector('h2')
const btn = document.querySelector('button')
var seconds = 0
var minutes = 0
var hours = 0
var flag = false

btn.addEventListener('click', () => {
    flag = 1
    if (flag) {
        setInterval(() => {
            time.innerHTML = `${hours} : ${minutes} : ${seconds}`
            if (seconds < 59) seconds++
            else seconds = 0
        }, 100)

        setInterval(() => {
            if (minutes < 59) minutes++
            else minutes = 0
        }, 6000)
    }
})









