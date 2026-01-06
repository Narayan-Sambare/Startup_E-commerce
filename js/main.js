document.addEventListener('DOMContentLoaded',function(){
  // Year
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  // Nav toggle
  var btn=document.getElementById('nav-toggle'), nav=document.getElementById('main-nav');
  if(btn && nav){
    btn.addEventListener('click',function(){nav.classList.toggle('show')});
  }
});
