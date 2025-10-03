let passbox = document.getElementById('password')
let lowercase = document.getElementById('lowercase')
let uppercase = document.getElementById('uppercase')
let number = document.getElementById('number')
let symbol = document.getElementById('symbol')
let generate = document.getElementById('generate')
let range = document.getElementById('range')
let rangeVal = document.getElementById('rangeval')
let icon = document.getElementById('icon')

rangeVal.textContent = range.value
range.addEventListener('input',()=>{
    rangeVal.textContent = range.value

})

function showpass(){
    passbox.value = genpass() 
}

let upperchar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerchar = "abcdefghijklmnopqrstuvwxyz"
let num = "0123456789"
let sym = "!@#$%^&*()_+/*-="

function genpass(){
    let pass = ""
    let allChar = ""

    allChar += uppercase.checked ? upperchar : "" ;
    allChar += lowercase.checked ? lowerchar : "" ;
    allChar += number.checked ? num : "" ;
    allChar += symbol.checked ? sym : "" ;

    for (let i = 0; i <= range.value; i++) {
        
        
        pass += allChar.charAt(Math.floor(Math.random()* allChar.length))
    }
    

    return pass
}

function copy() {

    if(passbox.value != "" || passbox.length >= 1){
    navigator.clipboard.writeText(passbox.value)
    icon.title = ('Password copied')
    icon.className = "fa-solid fa-check"


    setTimeout(()=>{
        icon.className = "fa-regular fa-copy"

    },2000)
    }

    
}