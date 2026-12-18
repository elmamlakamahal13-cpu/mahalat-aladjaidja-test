(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const home = $("home");
  const listing = $("listing");
  const projectsArea = $("projectsArea");

  if (!home || !listing || !projectsArea) return;
  if (window.posterUIStarted) return;
  window.posterUIStarted = true;

  const css = `
    #posterHome,
    #posterProjects {
      position:relative;
      display:block;
      width:100%;
      max-width:760px;
      margin:8px auto 20px;
      line-height:0;
      overflow:hidden;
    }

    #posterHome img,
    #posterProjects img {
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

    .poster-hit {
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

    .poster-hit:focus-visible {
      outline:3px solid white!important;
      background:#ffffff22!important;
    }

    #posterHome .barber {left:2%;top:22.5%;width:31%;height:13%}
    #posterHome .food {left:34%;top:22.5%;width:32%;height:13%}
    #posterHome .clothes {left:67%;top:22.5%;width:31%;height:13%}

    #posterHome .building {left:2%;top:36.5%;width:31%;height:12.5%}
    #posterHome .groceries {left:34%;top:36.5%;width:32%;height:12.
