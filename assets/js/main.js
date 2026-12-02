document.getElementById('copy').addEventListener('click',function(){var b=this,t='praveenkumarrayani20@gmail.com';
function ok(){b.textContent='Email copied'}
try{navigator.clipboard.writeText(t).then(ok,function(){b.textContent=t})}catch(e){b.textContent=t}});
