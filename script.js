function btn(x){
    document.getElementById("display").innerHTML += x
    
}
function clr(){
    document.getElementById('display').innerHTML =""
}
function back(){
    let value = document.getElementById('display').innerHTML
    let len = value.length
    value = value.slice(0,len-1)
    document.getElementById('display').innerHTML = value
}
function eql(){
    let value =document.getElementById('display').innerHTML
document.getElementById('display').innerHTML =(eval(value))
}

a = "10+20"

console.log(eval(a))