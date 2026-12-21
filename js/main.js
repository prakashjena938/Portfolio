/* Navbar: profile photo glides into the bar when the big photo scrolls away; highlight current section */
(function () {
  var bar = document.querySelector(".top");
  var photo = document.querySelector(".photo img");
  if (bar && photo && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      bar.classList.toggle("scrolled", !e[0].isIntersecting);
    }, { rootMargin: "-70px 0px 0px 0px" }).observe(photo);
  }

  var links = document.querySelectorAll(".top nav a");
  if (!("IntersectionObserver" in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && map[en.target.id]) {
        links.forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
        map[en.target.id].classList.add("active");
        map[en.target.id].setAttribute("aria-current", "true");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
})();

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
