const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      if(entry.target.id === 'about'){
        document.querySelectorAll('.skill-fill').forEach(el=>{
          el.style.width = el.getAttribute('data-width') + '%';
        });
      }
    }
  });
},{threshold:0.25});

document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));