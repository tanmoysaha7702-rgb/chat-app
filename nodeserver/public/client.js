const socket = io();
const form = document.getElementById('send-container')
const messageInput = document.getElementById('messageInp')
const messageContainer = document.querySelector(".container")
const nameInp = document.getElementById('nameInp')
const joinBtn = document.getElementById('joinBtn');
var audio = new Audio('ting.mp3')
let username= '';

const append = (message,position)=>{
   const messageElement = document.createElement('div')
   messageElement.innerHTML = message;
   messageElement.classList.add('message')
    messageElement.classList.add(position)
    messageContainer.append(messageElement)
    if(position=='left'){
      audio.play();
    }
}

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const message = messageInput.value;
    append(`<strong>You:</strong> ${message}`, 'right');
    socket.emit('send', message)
    messageInput.value = ''
})
joinBtn.addEventListener('click', ()=>{
    username = nameInp.value.trim();
    if(!username) return;
    socket.emit('new-user-joined', username);
    document.getElementById('join-container').style.display = 'none';
    form.style.display = 'flex';
      append(`You joined the chat`, 'right')
})
socket.on('user-joined', name=>{
   append(`<strong>${name}</strong> joined the chat` ,'left')
})

socket.on('recieve', data=>{
    append(`<strong>${data.name}</strong>: ${data.message}`, 'left')
})

socket.on('left', name=>{
    append(`<strong>${name}</strong> left the chat`, 'left')
})