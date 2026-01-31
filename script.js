function calc(){
let t=document.getElementById('tour').value;
let p=document.getElementById('people').value;
let price=0;
if(t==1){price={4:1200000,8:2200000,12:3000000}[p];}
if(t==2){price={4:2400000,8:4400000,12:6000000}[p];}
if(t==3){price={4:3600000,8:6800000,12:9600000}[p];}
document.getElementById('price').innerText='Giá: '+price+' VND';
}