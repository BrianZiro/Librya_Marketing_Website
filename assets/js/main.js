(function(){
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
var b=document.querySelector('.burger'),m=document.getElementById('menu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){b.click();b.focus()}})}
function check(f){var ok=true,first=null;f.querySelectorAll('input[required],select[required],textarea[required]').forEach(function(i){
var e=document.getElementById(i.id+'-e'),msg='';
if(!i.value.trim())msg='Please complete this field.';
else if(i.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))msg='Enter a valid email address, for example name@school.ac.ke.';
else if(i.type==='tel'&&!/^[+\d][\d\s()-]{6,}$/.test(i.value))msg='Enter a valid telephone number.';
else if(i.pattern&&!new RegExp('^'+i.pattern+'$').test(i.value))msg='Use lowercase letters, numbers and hyphens only.';
i.setAttribute('aria-invalid',!!msg);if(e)e.textContent=msg;if(msg){ok=false;first=first||i}});
if(first)first.focus();return ok}
var l=document.getElementById('login-form');
if(l)l.addEventListener('submit',function(e){e.preventDefault();if(check(l))location.href='https://'+document.getElementById('sub').value.trim()+'.librya.co.ke/'});
document.querySelectorAll('form[data-endpoint]').forEach(function(f){f.addEventListener('submit',function(e){
e.preventDefault();var s=f.querySelector('.status');s.className='status';
if(!check(f)){s.textContent='Please fix the highlighted fields.';s.classList.add('bad');return}
var ep=f.getAttribute('data-endpoint');
if(!ep){s.textContent='This form is not yet connected to a processing service, so nothing was sent. Please contact us directly.';s.classList.add('bad');return}
var d=new FormData(f);if(d.get('website'))return;
fetch(ep,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;f.reset();s.textContent='Thank you. Your request has been sent and we will be in touch.';s.classList.add('ok')}).catch(function(){s.textContent='Something went wrong and your request was not sent. Please try again.';s.classList.add('bad')})})});
})();
