(() => {
  "use strict";

  const css = `
    #posterHome,
    #posterProjects {
      position: relative;
      width: 100%;
      max-width: 760px;
      margin: 0 auto;
      line-height: 0;
    }

    #posterHome img,
    #posterProjects img {
      display: block;
      width: 100%;
      height: auto;
    }

    .poster-hit {
      position: absolute;
      display: block;
      border: 0 !important;
      border-radius: 0 !important;
      padding: 0 !important;
      margin: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      min-width: 0 !important;
      line-height: normal !important;
      z-index: 10;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .poster-hit:focus-visible {
      outline: 3px solid white !important;
      background: #ffffff22 !important;
    }

    #posterHome .barber {left:2%;top:22.5%;width:31%;height:13%}
    #posterHome .food {left:34%;top:22.5%;width:32%;height:13%}
    #posterHome .clothes {left:67%;top:22.5%;width:31%;height:13%}

    #posterHome .building {left:2%;top:36.5%;width:31%;height:12.5%}
    #posterHome .groceries {left:34%;top:36.5%;width:32%;height:12.5%}
    #posterHome .pharmacy {left:67%;top:36.5%;width:31%;height:12.5%}

    #posterHome .services {left:2%;top:50%;width:31%;height:12.5%}
    #posterHome .produce {left:34%;top:50%;width:32%;height:12.5%}
    #posterHome .electronics {left:67%;top:50%;width:31%;height:12.5%}

    #posterHome .sweets {left:2%;top:63.5%;width:31%;height:12.5%}
    #posterHome .delivery {left:34%;top:63.5%;width:32%;height:12.5%}
    #posterHome .home-projects {left:67%;top:63.5%;width:31%;height:12.5%}

    #posterHome .contact-hit {left:4%;top:89%;width:46%;height:8%}
    #posterHome .admin-hit {left:51%;top:89%;width:46%;height:8%}

    #posterProjects .projects-back {left:1%;top:.5%;width:17%;height:10%}
    #posterProjects .sub-sweets {left:51%;top:16%;width:47%;height:23%}
    #posterProjects .sub-sewing {left:2%;top:16%;width:47%;height:23%}
    #posterProjects .sub-gifts {left:51%;top:40%;width:47%;height:23%}
    #posterProjects .sub-perfumes {left:2%;top:40%;width:47%;height:23%}
    #posterProjects .sub-traditional {left:51%;top:64%;width:47%;height:23%}
    #posterProjects .sub-handmade {left:2%;top:64%;width:47%;height:23%}

    #posterHome[hidden],
    #posterProjects[hidden] {
      display: none !important;
    }
  `;

  if (!document.getElementById("poster-ui-style")) {
    const style = document.createElement("style");
    style.id = "poster-ui-style";
    style.textContent = css;
    document.head.appendChild(style);
  }

  const home = document.getElementById("home");
  const listing = document.getElementById("listing");
  const admin = document.getElementById("adminPanel");

  if (!home || !listing) return;

  // منع إنشاء الواجهات أكثر من مرة
  if (document.getElementById("posterHome")) return;

  const makeHit = (parent, cls, label, fn) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "poster-hit " + cls;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.addEventListener("click", fn);
    parent.appendChild(button);
  };

  // إنشاء صورة الواجهة الرئيسية دون مسح محتويات التطبيق
  const homePoster = document.createElement("div");
  homePoster.id = "posterHome";
  homePoster.innerHTML =
    '<img src="./home-poster.png" alt="الواجهة الرئيسية لمحلات العجائجة">';

  // إنشاء واجهة المشاريع المنزلية
  const projectPoster = document.createElement("div");
  projectPoster.id = "posterProjects";
  projectPoster.hidden = true;
  projectPoster.innerHTML =
    '<img src="./projects-poster.png" alt="المشاريع المنزلية">';

  // إضافة الواجهتين دون استعمال innerHTML لمسح الصفحة
  home.appendChild(homePoster);
  home.appendChild(projectPoster);

  const clickExistingCategory = (id) => {
    const button = document.querySelector(
      '#homeCats [data-cat="' + id + '"]'
    );

    if (button) {
      button.click();
      return true;
    }

    console.warn("لم يتم العثور على القسم:", id);
    return false;
  };

  const showHome = () => {
    listing.classList.add("hidden");
    home.classList.remove("hidden");

    homePoster.hidden = false;
    projectPoster.hidden = true;

    window.scrollTo(0, 0);
  };

  const openSub = (subcategory) => {
    const opened = clickExistingCategory("home");

    if (!opened) return;

    homePoster.hidden = true;
    projectPoster.hidden = true;

    listing.classList.remove("hidden");
    home.classList.add("hidden");

    setTimeout(() => {
      const select = document.getElementById("subFilter");

      if (select) {
        select.value = subcategory;
        select.dispatchEvent(
          new Event("change", { bubbles: true })
        );
      }

      window.scrollTo(0, 0);
    }, 150);
  };

  // الأقسام الرئيسية
  const mainCats = [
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

  mainCats.forEach(([id, label]) => {
    makeHit(homePoster, id, label, () => {
      clickExistingCategory(id);
    });
  });

  // المشاريع المنزلية
  makeHit(
    homePoster,
    "home-projects",
    "مشاريع منزلية",
    () => {
      homePoster.hidden = true;
      projectPoster.hidden = false;
      window.scrollTo(0, 0);
    }
  );

  // التواصل مع المدير
  makeHit(
    homePoster,
    "contact-hit",
    "التواصل مع المدير",
    () => {
      const contact = document.getElementById("contactAdmin");

      if (contact) {
        contact.click();
      }
    }
  );

  // دخول المدير
  makeHit(
    homePoster,
    "admin-hit",
    "دخول المدير",
    () => {
      if (admin) {
        admin.scrollIntoView({ behavior: "smooth" });
      }

      const toggle = document.getElementById("adminToggle");
      const login = document.getElementById("loginBox");

      if (
        login &&
        login.classList.contains("hidden") &&
        toggle
      ) {
        toggle.click();
      }
    }
  );

  // الرجوع من واجهة المشاريع
  makeHit(
    projectPoster,
    "projects-back",
    "الرجوع للرئيسية",
    showHome
  );

  // الأنشطة المنزلية الستة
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
      () => openSub(label)
    );
  });

  // زر الرجوع من قائمة المحلات
  const back = document.getElementById("backHome");

  if (back) {
    back.addEventListener("click", () => {
      setTimeout(() => {
        if (listing.classList.contains("hidden")) {
          showHome();
        }
      }, 100);
    });
  }

})();
