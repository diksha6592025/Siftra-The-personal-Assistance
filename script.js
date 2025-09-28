let btn=document.querySelector("#btn")
let content=document.querySelector("#content")

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
  let day=new Date()
  let hours=day.getHours()
  if(hours>=0 && hours<12){
    speak("good morning")
  }
  else if(hours>=12 && hours<16){
  speak("good afternoon")
  }
  else{
  speak("good evening")
  }
}
window.addEventListener('load',()=>{
 wishMe()
})
let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition =new speechRecognition()
recognition.onresult=(event)=>{
let currentIndex=event.resultIndex
let transcript=event.results[currentIndex][0].transcript
content.innerText=transcript
//console.log(event)
takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click",()=>{
    recognition.start()
})
function takeCommand(message){
  if(message.includes("hello")||message.includes("hey")){
    speak("hello,what can i help you?")
  }
  else if(message.includes("who are you")){
    speak("i am virtual assistant,created by Sudiksha")
  }
  else if(message.includes("open youtube")){
    speak("openning youtube....")
    window.open("http://youtube.com/","_blank")
  }
  else if(message.includes("open google")){
    speak("openning google....")
    window.open("http://google.com/","_blank")
  }
  else if(message.includes("open facebook")){
    speak("openning facebook....")
    window.open("http://facebook.com/","_blank")
  }
  else if(message.includes("open instagram")){
    speak("openning instagram....")
    window.open("http://instagram.com/","_blank")
  }
  else if(message.includes("open calculator")){
    speak("openning calculator....")
    window.open("calculator://")
  }
  else if(message.includes("open whatsapp")){
    speak("openning  whatsapp....")
    window.open(" whatsappr://")
  }
  else if(message.includes("open camera")){
    speak("openning camera....")
    window.open("camera://")
  }
  else if(message.includes("time")){
    let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
    speak(time)
  }
  else if(message.includes("time")){
    let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
    speak(date)
  }
  else{
    let finalist="this is what i found on internet regarding" + message.replace("shipra","")|| message.replace("shifra","")
    speak(finalText)
    window.open('http://www.google.com/search?q=${message.replace("shipra","")}',"_blank")
  }
}
