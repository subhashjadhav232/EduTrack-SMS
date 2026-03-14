const K='sms2';

function ld(){
return JSON.parse(localStorage.getItem(K)||'[]')
}

function sv(d){
localStorage.setItem(K,JSON.stringify(d))
}

if(!localStorage.getItem(K)){
sv([
{id:1,name:'Rahul Sharma',roll:'2024001',cls:'11-A',grade:88,email:'rahul@mail.com'},
{id:2,name:'Priya Desai',roll:'2024002',cls:'10-B',grade:74,email:'priya@mail.com'},
{id:3,name:'Arjun Patil',roll:'2024003',cls:'12-A',grade:92,email:'arjun@mail.com'},
{id:4,name:'Sneha Kulkarni',roll:'2024004',cls:'10-A',grade:61,email:'sneha@mail.com'}
])
}

function badge(g){
if(g>=80)return`<span class="badge ga">${g}%</span>`
if(g>=60)return`<span class="badge gb">${g}%</span>`
return`<span class="badge gc">${g}%</span>`
}

function go(id,i){
document.querySelectorAll('.sec').forEach(s=>s.classList.remove('on'))
document.getElementById(id).classList.add('on')

document.querySelectorAll('.nb').forEach((b,j)=>b.classList.toggle('on',j===i))

if(id==='dash')dash()
if(id==='list')render()
if(id==='add'){clr()}
}

function dash(){
const s=ld()

document.getElementById('dTotal').textContent=s.length

if(!s.length)return

const avg=(s.reduce((a,x)=>a+ +x.grade,0)/s.length).toFixed(1)
const top=s.reduce((a,b)=>+a.grade>+b.grade?a:b)

document.getElementById('dAvg').textContent=avg+'%'
document.getElementById('dTop').textContent=top.name

document.getElementById('dTbody').innerHTML=
[...s].reverse().slice(0,5)
.map(x=>`<tr>
<td>${x.name}</td>
<td>${x.cls}</td>
<td>${badge(x.grade)}</td>
</tr>`).join('')
}

function render(){
let s=ld()

const q=(document.getElementById('srch').value||'').toLowerCase()
const fc=document.getElementById('fcls').value

if(q)s=s.filter(x=>x.name.toLowerCase().includes(q))
if(fc)s=s.filter(x=>x.cls===fc)

const tb=document.getElementById('lTbody')
const em=document.getElementById('emptyMsg')

if(!s.length){
tb.innerHTML=''
em.style.display='block'
return
}

em.style.display='none'

tb.innerHTML=s.map((x,i)=>`
<tr>
<td>${i+1}</td>
<td>${x.name}</td>
<td>${x.roll}</td>
<td>${x.cls}</td>
<td>${badge(x.grade)}</td>
<td>
<button onclick="edit(${x.id})">Edit</button>
<button onclick="del(${x.id})">Delete</button>
</td>
</tr>
`).join('')
}

function save(){
const name=fn.value.trim()
const roll=fr.value.trim()
const cls=fc.value
const grade=+fg.value
const email=fe.value.trim()

let s=ld()

s.push({
id:Date.now(),
name,roll,cls,grade,email
})

sv(s)
clr()
}

function clr(){
fn.value=''
fr.value=''
fg.value=''
fe.value=''
}

function edit(id){
const x=ld().find(s=>s.id===id)

fn.value=x.name
fr.value=x.roll
fc.value=x.cls
fg.value=x.grade
fe.value=x.email
}

function del(id){
sv(ld().filter(s=>s.id!==id))
render()
dash()
}

dash()