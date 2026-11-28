function UpdateClock(){
    const now=new Date;
    const Hours=now.getHours().toString().padStart(2,0);
    const Minutes=now.getMinutes().toString().padStart(2,0);
    const Seconds=now.getSeconds().toString().padStart(2,0);
    const Year=now.getFullYear()
    const date=now.getDate()
    const Month=now.getMonth()+1
    const dateString=`Datums:${date}.${Month}.${Year}`
    const timeString=`Laiks:${Hours}:${Minutes}:${Seconds}`;
    document.getElementById("Myh1").textContent=timeString;
    document.getElementById("Myh12").textContent=dateString;
}
UpdateClock();
setInterval(UpdateClock,1000);
const display=document.getElementById("Display");
function AppendToDisplay(input){
    display.value+=input;
}
function ClearDisplay(){
    display.value="";
}
function Calculate(){
    try{
        if(display.value==""){
            display.value="";
        }
        else{
            display.value=eval(display.value)
        }
        
    }
    catch(error){
        display.value="Error";
    }
}
let timer=null;
let Starttime=0;
let IsRunning=false;
let ElapsedTime=0;
function Start(){
    if(!IsRunning){
        Starttime=Date.now()-ElapsedTime;
        timer=setInterval(Update,10);
        IsRunning=true;
    }
}
function Update(){
    const currenttime=Date.now();
    ElapsedTime=Date.now()-Starttime;
    let hours=Math.floor(ElapsedTime/3600000);
    let minutes=Math.floor(ElapsedTime/60000)%60;
    let seconds=Math.floor(ElapsedTime/1000)%60;
    let miliseconds=Math.floor(ElapsedTime/10)%100;
    hours=String(hours).padStart(2,"0");
    minutes=String(minutes).padStart(2,"0");
    seconds=String(seconds).padStart(2,"0");
    miliseconds=String(miliseconds).padStart(2,"0");
    document.getElementById("P").textContent=`${hours}:${minutes}:${seconds},${miliseconds}`;
}
function Stop(){
    clearInterval(timer);
    IsRunning=false;
    Starttime=0;
}
function Reset(){
    clearInterval(timer)
    timer=null;
    document.getElementById("P").textContent="00:00:00,00";
    IsRunning=false;
    Starttime=0;
    ElapsedTime=0;
}
const C=document.getElementById("C");
const F=document.getElementById("F");
function Convert(){
    let Temp=Number(document.getElementById("Temp").value);
    let text="";
    if(C.checked){
        text=`Temperatūra fārenheita grādos ir ${Math.round(Temp*9/5+32)}°F`
    }
    else if(F.checked){
        text=`Temperatūra celsija grādos is ${Math.round((Temp-32)*5/9)}°C`;
    }
    else{
        text="Tev ir jāizvēlās opcija";
    }
    document.getElementById("MyP").textContent=`${text}`;
}