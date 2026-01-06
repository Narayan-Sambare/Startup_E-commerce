document.addEventListener('DOMContentLoaded', function(){
  var tags = document.querySelectorAll('.tag');
  var lists = document.querySelectorAll('.category-list');
  function show(cat){
    lists.forEach(function(s){ s.style.display = (s.id===cat)?'grid':'none' });
    tags.forEach(function(t){ t.classList.toggle('active', t.dataset.cat===cat) });
  }
  tags.forEach(function(t){ t.addEventListener('click', function(){ show(t.dataset.cat) }) });
  // set initial
  if(tags.length) show(document.querySelector('.tag.active')?.dataset.cat || tags[0].dataset.cat);
});
