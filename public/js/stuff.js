// ============================================================================================================
// W3GEO WEBSITE JAVASCRIPT
// (c)2017-20 w3geo GmbH
// ============================================================================================================
jQuery.loadScript = function (url, callback) {
  jQuery.ajax({
    url: url,
    dataType: "script",
    success: callback,
    async: true,
  });
};

var sborig = "";
var curob = null;
var curimages = [];
var curiidx = 0;
var curimax = 0;
var curiratio = 0;
var scrtsave = 0;

var bgCount = 0;
var bgAlternate = 0;
// bgArray (list of background image URLs) is defined in the page

var bgFadeTime = 5000;
var bgFadePause = 7000;

$(window).load(initall);

var bgImg = new Image();
bgImg.onload = function (x) {
  ImageFader(bgImg.src);
};

// ImageFader
function ImageFader(whatImage) {
  switch (bgAlternate) {
    case 0:
      $("#background1").css("background-image", "url('" + whatImage + "')");
      $("#background1").fadeIn(10);
      bgAlternate = 2;
      break;
    case 2:
      $("#background2").css("background-image", "url('" + whatImage + "')");
      $("#background2").fadeIn(bgFadeTime);
      $("#background1").fadeOut(bgFadeTime);
      bgAlternate = 1;
      break;
    case 1:
      $("#background1").css("background-image", "url('" + whatImage + "')");
      $("#background1").fadeIn(bgFadeTime);
      $("#background2").fadeOut(bgFadeTime);
      bgAlternate = 2;
      break;
  }
  window.setTimeout(function () {
    bgCount = (bgCount + 1) % bgArray.length;
    bgImg.src = bgArray[bgCount];
  }, bgFadePause);
}

// Seiteninitialisierung
function initall() {
  // BG Image Fader Init
  $("body").append(
    '<div id="background1" class="bgfaderimage"></div><div id="background2" class="bgfaderimage"></div>',
  );
  bgArray.sort(function (a, b) {
    return Math.random() > Math.random() ? -1 : 1;
  });
  if (bgArray.length) {
    bgImg.src = bgArray[bgCount];
  }

  // Page Transition Effect
  jQuery.easing.def = "easeInExpo";
  $("a").each(function () {
    if ($(this).attr("target") != "_blank") {
      var clink = $(this).attr("href").toString();
      $(this).click(function (event) {
        exitpage(event, clink, $(this).hasClass("active"));
      });
      $(this).attr("href", "");
    }
  });
  //  $(".headernavi").animate({ top: "0px" }, 300);
  $(".curtain").animate(
    { opacity: 0, backgroundSize: "30vh" },
    400,
    function () {
      $(".curtain").css("display", "none");
    },
  );
}

function exitpage(ev, href, forceret) {
  ev.preventDefault();
  if (forceret) {
    return;
  }
  if (
    $(".revealer").css("display") == "block" &&
    $(".navigator").css("display") != "none"
  ) {
    $(".navigator").animate({ height: "1px" }, 100);
  }
  document.location = href;
}

// RESPONSIVE MENU
function revealmenu() {
  if ($(".navigator").css("display") == "none") {
    $(".navigator").css("display", "block");
    $(".navigator").animate({ height: "240px" }, 300);
  } else {
    $(".navigator").animate({ height: "1px" }, 300, function () {
      $(".navigator").css("display", "none");
    });
  }
}

// REFERENZEN
// REFINIT
function refinit() {
  $(".oneproject").on("mouseover", function () {
    onehandler(this, 1);
  });
  $(".oneproject").on("mouseout", function () {
    onehandler(this, -1);
  });
  $(".oneproject").on("click", function () {
    onehandler(this, 2);
  });
}

function videoplay(ob) {
  window.open($(ob).attr("data-video"));
}

function onehandler(ob, mode, ev) {
  if (mode == -2) {
    ob = $(ob).parent();
    $(ob).toggleClass("active");
    curob = null;
    ev.stopPropagation();
    $(window).scrollTo(scrtsave, 200);
  }
  if (mode == 2) {
    if (!$(ob).hasClass("active")) {
      $(".oneproject.active").toggleClass("active");
    } else {
      return;
    }
    $(ob).toggleClass("active");
    curob = ob;
    scrtsave = $(window).scrollTop();
    $(window).scrollTo(ob, 300, { offset: -150 });
  }
}

function zoom(ob, mode, ev) {
  if (mode == 2) // Viewer Init
  {
    var thumbs = $(ob).parent().children("[data-image]");
    curimages = thumbs
      .map(function () {
        return $(this).attr("data-image");
      })
      .get();
    curimax = curimages.length;
    curiidx = thumbs.index(ob) + 1;

    $("body").css("overflow", "hidden");
    $(".backblur").css(
      "background-image",
      'url("' + curimages[0] + '")',
    );
    $(".currentimage").css("width", "50%");
    $(".currentimage").css("height", "4px");
    $(".currentimage").css("left", "25%");
    $(".currentimage").css("top", "calc(50% - 2px)");

    $(".imageviewer").fadeIn(400, function () {
      $(".currentimage").show();
      zoom(null, 5);
    });
  }
  if (mode == -2) {
    var sh = parseInt(($(".imageviewer").height() - 4) / 2);
    $(".currentimage").css("overflow", "hidden");
    $(".imgswitch").hide();
    $(".currentimage").find("img").animate({ opacity: 0.01 }, 200);
    $(".currentimage").animate(
      { width: "50%", height: "4px", left: "25%", top: sh },
      100,
      function () {
        $("body").css("overflow", "auto");
        $(".imageviewer").fadeOut(200);
      },
    );
  }
  if (mode == 5) // Image Box Init
  {
    var h = $('<img style="opacity: .01;" width="100%">')
      .on("load", function () {
        zoom(0, 6);
      })
      .attr("src", curimages[curiidx - 1]);
    $(".currentimage").find("img").replaceWith(h);
  }
  if (mode == 6) // Image Box Init
  {
    var iw = $(".currentimage").find("img").first().width();
    var ih = $(".currentimage").find("img").first().height();
    var rt = iw / ih;

    var sw = $(".imageviewer").width() - 6;
    var sh = $(".imageviewer").height() - 6;

    var niw = sw;
    var nih = parseInt((ih * sw) / iw);
    if (nih > sh) {
      nih = sh;
      niw = parseInt((iw * sh) / ih);
    }

    $(".currentimage").find("img").animate({ opacity: 1 }, 300);
    $(".currentimage").animate(
      {
        width: niw,
        height: nih,
        left: (sw + 6 - niw) / 2,
        top: (sh + 6 - nih) / 2,
      },
      300,
      function () {
        $(".currentimage").css("overflow", "visible");
        $(".imgswitch").show();
        if (curiidx == 1) {
          $(".imgswitch.prev").hide();
        }
        if (curiidx == curimax) {
          $(".imgswitch.next").hide();
        }
      },
    );
  }
  if (mode == -1) // Image Back
  {
    curiidx--;
    if (curiidx == 0) {
      curiidx = curimax;
    }
  }
  if (mode == 1) // Image Back
  {
    curiidx++;
    if (curiidx > curimax) {
      curiidx = 1;
    }
  }
  if (mode == 1 || mode == -1) // Image Switch...
  {
    var sh = parseInt(($(".imageviewer").height() - 4) / 2);
    $(".currentimage").css("overflow", "hidden");
    $(".imgswitch").hide();
    $(".currentimage").find("img").animate({ opacity: 0.01 }, 200);
    $(".currentimage").animate(
      { width: "50%", height: "4px", left: "25%", top: sh },
      200,
      function () {
        zoom(null, 5);
      },
    );
  }
}

// =========================================================================================================
// COOKIE HANDLING
// =========================================================================================================
function setCookie(cname, cvalue, exdays) {
  var d = new Date();
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000);
  var expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + "; " + expires;
}

function getCookie(cname) {
  var name = cname + "=";
  var ca = document.cookie.split(";");
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == " ") c = c.substring(1);
    if (c.indexOf(name) != -1) return c.substring(name.length, c.length);
  }
  return null;
}
