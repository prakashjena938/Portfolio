/* Render projects from js/projects.js */
(function () {
  var grid = document.getElementById("project-grid");
  if (!grid || typeof PROJECTS === "undefined") return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  PROJECTS.forEach(function (p) {
    var card = el("article", "card " + (p.color || "white") + (p.wide ? " wide" : ""));
    card.appendChild(el("h3", "", p.title));

    var ul = el("ul");
    (p.points || []).forEach(function (t) { ul.appendChild(el("li", "", t)); });
    card.appendChild(ul);

    var tags = el("ul", "tags");
    (p.tags || []).forEach(function (t) { tags.appendChild(el("li", "", t)); });
    card.appendChild(tags);

    if (p.links && p.links.length) {
      var links = el("div", "links");
      p.links.forEach(function (l) {
        var a = el("a", "go", l.label);
        a.href = l.url; a.target = "_blank"; a.rel = "noopener";
        links.appendChild(a);
      });
      card.appendChild(links);
    }
    grid.appendChild(card);
  });
})();

/* Contact form */
(function(){
  var form=document.getElementById('contact-form'),btn=document.getElementById('cf-btn'),st=document.getElementById('cf-status');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    btn.disabled=true;st.className='';st.textContent='Sending…';
    fetch('https://formsubmit.co/ajax/jenaprakash884@gmail.com',{
      method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)
    }).then(function(r){return r.json();}).then(function(d){
      if(d.success==='true'||d.success===true){st.className='ok';st.textContent='Thanks! Your message was sent.';form.reset();}
      else{throw new Error(d.message||'failed');}
    }).catch(function(){
      st.className='err';st.textContent='Could not send. Please email me directly at jenaprakash884@gmail.com.';
    }).then(function(){btn.disabled=false;});
  });
})();
