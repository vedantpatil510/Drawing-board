const canvas = document.getElementById('paintCanvas')
const ctx = canvas.getContext('2d')
const clearBtn = document.getElementById('clearBtn')

// drawing state
let isDrawing = false
let brushColor = '#f00'
let brushWidth = 5

// mousedown & mouseup
canvas.addEventListener('mousedown',(event)=>{
    isDrawing = true
    ctx.beginPath()
    ctx.moveTo(event.offsetX, event.offsetY)
})

canvas.addEventListener('mouseup',()=>{
    isDrawing = false
    ctx.closePath()
})


// mouse move
canvas.addEventListener('mousemove',(event)=>{
    if(!isDrawing) return  // if mouse is not held
    ctx.lineWidth = brushWidth
    ctx.lineCap = 'round' // for smooth corner
    ctx.strokeStyle = brushColor
    ctx.lineTo(event.offsetX, event.offsetY)
    ctx.stroke() // line visible to screen
})

canvas.addEventListener('mouseleave',()=>{
    isDrawing = false
    ctx.closePath()
})

canvas.addEventListener('mouseenter',()=>{
    console.log('You can draw')
})

// clear board
clearBtn.addEventListener('click',()=>{
    ctx.clearRect(0,0,canvas.width, canvas.height)
})

// double click
canvas.addEventListener('dblclick',()=>{
    const randomBg = `hsl(${Math.random()*360},80%,90%)`
    canvas.style.backgroundColor = randomBg
})

const colors = ['#ff0','#f01','#0ff','#f90']
let n = 0

canvas.addEventListener('contextmenu',(event)=>{
    event.preventDefault()
    brushColor = colors[n]
    alert(`Brush color changed to: ${brushColor}`)
    n += 1
    if(n >= colors.length){
        n = 0
    }
})