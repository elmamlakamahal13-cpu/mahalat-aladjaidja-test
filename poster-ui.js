(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const home = $("home");
  const listing = $("listing");
  const projectsArea = $("projectsArea");

  if (!home || !listing || !projectsArea) return;
  if (window.posterUIStarted) return;
  window.posterUIStarted = true;

  let cameFromProjects = false;

  const css = `
    #posterHome,#posterProjects{
      position:relative;
      display:block;
      width:100%;
      max-width:760px;
      margin:8px auto 20px;
      line-height:0;
      overflow:hidden;
    }

    #posterHome img,#posterProjects img{
      display:block;
      width:100%;
      height:auto;
      max-height:none!important;
      object-fit:contain;
      margin:0;
      border:1px solid #80612e;
      border-radius:17px;
      box-shadow:0 8px 25px #0008;
    }

    .poster-hit{
      position:absolute;
      display:block;
      border:0!important;
      border-radius:0!important;
      padding:0!important;
      margin:0!important;
      background:transparent!important;
      box-shadow:none!important;
      min-width:0!important;
      min-height:0!important;
      line-height:normal!important;
      z-index:20;
      cursor:pointer;
      -webkit-tap-highlight-color:transparent;
    }

    /* الأقسام الرئيسية */
    #posterHome .barber{left:2%;top:22.5%;width:31%;height:13%}
    #posterHome .food{left:34%;top:22.5%;width:32%;height:13%}
    #posterHome .clothes{left:67%;top:22.5%;width:31%;height:13%}

    #posterHome .building{left:2%;top:36.5%;width:31%;height:12.5%}
    #posterHome .groceries{left:34%;top:36.5%;width:32%;height:12.5%}
    #posterHome .pharmacy{left:67%;top:36.5%;width:31%;height:12.5%}

    #posterHome .services{left:2%;top:50%;width:31%;height:12.5%}
    #posterHome .produce{left:34%;top:50%;width:32%;height:12.5%}
    #posterHome .electronics{left:67%;top:50%;width:31%;height:12.5%}

    #posterHome .sweets{left:2%;top:63.5%;width:31%;height:12.5%}
    #posterHome .delivery{left:34%;top:63.5%;width:32%;height:12.5%}
    #posterHome .home-projects{left:67%;top:63.5%;width:31%;height:12.5%}

    #posterHome .contact-hit{left:4%;top:89%;width:46%;height:8%}
    #posterHome .admin-hit{left:51%;top:89%;width:46%;height:8%}

    /* تصحيح أماكن أزرار المشاريع المنزلية */
    #posterProjects .projects-back{
      left:1%;top:.5%;width:17%;height:10%;
    }

    #posterProjects .sub-sweets{
      left:2%;top:16%;width:47%;height:23%;
    }

    #posterProjects .sub-sewing{
      left:51%;top:16%;width:47%;height:23%;
    }

    #posterProjects .sub-gifts{
      left:2%;top:40%;width:47%;height:23%;
    }

    #posterProjects .sub-perfumes{
      left:51%;top:40%;width:47%;height:23%;
    }

    #posterProjects .sub-traditional{
      left:2%;top:64%;width:47%;height:23%;
    }

    #posterProjects .sub-handmade{
      left:51%;top:64%;width:47%;height:23%;
    }

    body>header{display:none!important}

    #home h2,#home p,#home #homeCats,#home .banner{
      display:none!important;
    }

    #projectsArea h3,#projectsArea #homeSubButtons{
      display:none!important;
    }

    #adminPanel{display:none!important}
    #adminPanel.poster-admin-open{display:block!important}

    body>footer{display:none!important}

    #posterProjects[hidden],#posterHome[hidden]{
      display:none!important;
    }

    #projectsArea.poster-project-mode{
      display:block!important;
    }

    #listing.poster-project-mode #listingTitle,
    #listing.poster-project-mode #listingHint,
    #listing.poster-project-mode .toolbar,
    #listing.poster-project-mode #status,
    #listing.poster-project-mode #shops{
      display:none!important;
    }
  `;

  if (!$("poster-ui-style")) {
    const style = document.createElement("style");
    style.id = "poster-ui-style";
    style.textContent = css;
    document.head.appendChild(style);
  }

  const homeImage = home.querySelector("img.poster");
  const projectImage = projectsArea.querySelector("img.poster-project");

  if (!homeImage || !projectImage) {
    console.error("لم يتم العثور على صور الواجهتين.");
    window.posterUIStarted = false;
    return;
  }

  function createWrapper(id, image) {
    const wrapper = document.createElement("div");
    wrapper.id = id;
    image.parentNode.insertBefore(wrapper, image);
    wrapper.appendChild(image);
    return wrapper;
  }

  const homePoster = createWrapper("posterHome", homeImage);
  const projectPoster = createWrapper("posterProjects", projectImage);

  function makeHit(parent, cls, label, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "poster-hit " + cls;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.addEventListener("click", action);
    parent.appendChild(button);
  }

  function clickCategory(id) {
    const button = home.querySelector(
      '#homeCats [data-cat="' + id + '"]'
    );

    if (!button) {
      console.error("القسم غير موجود:", id);
      return false;
    }

    button.click();
    return true;
  }

  /* الصفحة الرئيسية */
  function showMainHome() {
    cameFromProjects = false;

    listing.classList.add("hidden");
    home.classList.remove("hidden");

    homePoster.hidden = false;
    projectPoster.hidden = true;

    listing.classList.remove("poster-project-mode");
    projectsArea.classList.remove("poster-project-mode");

    const admin = $("adminPanel");
    if (admin) admin.classList.remove("poster-admin-open");

    window.scrollTo(0, 0);
  }

  /* صورة المشاريع المنزلية */
  function showProjects() {
    if (!clickCategory("home")) return;

    cameFromProjects = true;

    home.classList.add("hidden");
    listing.classList.remove("hidden");

    listing.classList.add("poster-project-mode");
    projectsArea.classList.add("poster-project-mode");

    homePoster.hidden = true;
    projectPoster.hidden = false;

    window.scrollTo(0, 0);
  }

  /* نتائج النشاط المنزلي */
  function showProjectResults(subcategory) {
    const button = projectsArea.querySelector(
      '#homeSubButtons [data-sub="' + subcategory + '"]'
    );

    if (!button) {
      console.error("النشاط غير موجود:", subcategory);
      return;
    }

    cameFromProjects = true;

    button.click();

    projectPoster.hidden = true;

    listing.classList.remove("poster-project-mode");
    projectsArea.classList.remove("poster-project-mode");

    const filter = $("subFilter");

    if (filter) {
      filter.value = subcategory;
      filter.dispatchEvent(new Event("change", {bubbles:true}));
    }

    window.scrollTo(0, 0);
  }

  /* الأقسام الرئيسية */
  const categories = [
    ["barber", "حلاقة وتجميل"],
    ["food", "مطاعم ومقاهي"],
    ["clothes", "ملابس وأحذية"],
    ["building", "مواد البناء"],
    ["groceries", "مواد غذائية"],
    ["pharmacy", "صيدليات"],
    ["services", "خدمات مختلفة"],
    ["produce", "خضر وفواكه"],
    ["electronics", "أجهزة إلكترونية"],
    ["sweets", "حلويات ومخابز"],
    ["delivery", "نقل وتوصيل"]
  ];

  categories.forEach(([id, label]) => {
    makeHit(homePoster, id, label, () => clickCategory(id));
  });

  makeHit(
    homePoster,
    "home-projects",
    "مشاريع منزلية",
    showProjects
  );

  /* التواصل مع المدير */
  makeHit(
    homePoster,
    "contact-hit",
    "التواصل مع المدير",
    () => {
      const contact = $("contactAdmin");
      if (contact && contact.href) {
        window.open(contact.href, "_blank", "noopener");
      }
    }
  );

  /* دخول المدير */
  makeHit(
    homePoster,
    "admin-hit",
    "دخول المدير",
    () => {
      const admin = $("adminPanel");
      const toggle = $("adminToggle");

      if (admin) {
        admin.classList.add("poster-admin-open");
        admin.scrollIntoView({behavior:"smooth",block:"start"});
      }

      if (toggle) {
        setTimeout(() => {
          const login = $("loginBox");
          if (login && login.classList.contains("hidden")) {
            toggle.click();
          }
        }, 350);
      }
    }
  );

  /* الرجوع من صورة المشاريع إلى الرئيسية */
  makeHit(
    projectPoster,
    "projects-back",
    "الرجوع إلى الرئيسية",
    showMainHome
  );

  /* الأنشطة المنزلية الستة */
  const subs = [
    ["sub-sweets", "حلويات ومأكولات منزلية"],
    ["sub-sewing", "خياطة وتطريز"],
    ["sub-gifts", "هدايا وصناعات يدوية"],
    ["sub-perfumes", "عطور ومستحضرات تجميل"],
    ["sub-traditional", "أطباق تقليدية ومناسبات"],
    ["sub-handmade", "أشغال يدوية وإبداعية"]
  ];

  subs.forEach(([cls, label]) => {
    makeHit(
      projectPoster,
      cls,
      label,
      () => showProjectResults(label)
    );
  });

  /* زر الرجوع من النتائج */
  const backButton = $("backHome");

  if (backButton) {
    backButton.addEventListener("click", event => {
      if (cameFromProjects) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showProjects();
      }
    }, true);
  }

  console.log("تم تشغيل واجهات الصور وأزرارها.");
})();
