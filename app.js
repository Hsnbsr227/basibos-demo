const siteHeader = document.querySelector(".site-header");
const backToTopButton = document.querySelector(".back-to-top");

if (siteHeader || backToTopButton) {
  window.addEventListener("scroll", function () {
    if (siteHeader) {
      if (window.scrollY > 80) {
        siteHeader.classList.add("scrolled");
      } else {
        siteHeader.classList.remove("scrolled");
      }
    }

    if (backToTopButton) {
      if (window.scrollY > 500) {
        backToTopButton.classList.add("show");
      } else {
        backToTopButton.classList.remove("show");
      }
    }
  });
}

if (backToTopButton) {
  backToTopButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

const issueCards = document.querySelectorAll(".issue-card");
const dots = document.querySelectorAll(".dot");
const prevButton = document.querySelector(".prev-button");
const nextButton = document.querySelector(".next-button");

let activeSlide = 0;
let sliderTimer;

function showSlide(index) {
  issueCards.forEach(function (card) {
    card.classList.remove("active");
  });

  dots.forEach(function (dot) {
    dot.classList.remove("active");
  });

  issueCards[index].classList.add("active");
  dots[index].classList.add("active");
}

function goToNextSlide() {
  activeSlide++;

  if (activeSlide === issueCards.length) {
    activeSlide = 0;
  }

  showSlide(activeSlide);
}

function goToPrevSlide() {
  activeSlide--;

  if (activeSlide < 0) {
    activeSlide = issueCards.length - 1;
  }

  showSlide(activeSlide);
}

function startSliderTimer() {
  clearInterval(sliderTimer);

  sliderTimer = setInterval(function () {
    goToNextSlide();
  }, 3000);
}

if (issueCards.length > 0 && dots.length > 0) {
  if (nextButton) {
    nextButton.addEventListener("click", function () {
      goToNextSlide();
      startSliderTimer();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", function () {
      goToPrevSlide();
      startSliderTimer();
    });
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      activeSlide = index;
      showSlide(activeSlide);
      startSliderTimer();
    });
  });

  startSliderTimer();
}

const submitOpenButton = document.querySelector(".submit-open");
const submitModal = document.querySelector(".submit-modal");
const submitModalClose = document.querySelector(".submit-modal-close");
const copyMailButton = document.querySelector(".copy-mail-button");

if (submitOpenButton && submitModal) {
  submitOpenButton.addEventListener("click", function () {
    submitModal.classList.add("show");
    submitModal.setAttribute("aria-hidden", "false");
  });
}

if (submitModalClose && submitModal) {
  submitModalClose.addEventListener("click", function () {
    submitModal.classList.remove("show");
    submitModal.setAttribute("aria-hidden", "true");
  });
}

if (submitModal) {
  submitModal.addEventListener("click", function (event) {
    if (event.target === submitModal) {
      submitModal.classList.remove("show");
      submitModal.setAttribute("aria-hidden", "true");
    }
  });
}

if (copyMailButton) {
  copyMailButton.addEventListener("click", function () {
    navigator.clipboard.writeText("dergibasibos@gmail.com");
    copyMailButton.textContent = "Kopyalandı";
  });
}

const aboutTabs = document.querySelectorAll(".about-tab");
const aboutPanels = document.querySelectorAll(".about-panel");
const aboutVisualLabel = document.querySelector(".about-visual-label");
const aboutVisualTitle = document.querySelector(".about-visual-title");

if (aboutTabs.length > 0 && aboutPanels.length > 0) {
  aboutTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const selectedTab = tab.dataset.aboutTab;

      aboutTabs.forEach(function (item) {
        item.classList.remove("active");
      });

      aboutPanels.forEach(function (panel) {
        panel.classList.remove("active");
      });

      const selectedPanel = document.querySelector(
        '[data-about-panel="' + selectedTab + '"]'
      );

      if (selectedPanel) {
        selectedPanel.classList.add("active");
      }

      tab.classList.add("active");
    });
  });
}


const demoNotice = document.querySelector(".demo-notice");
const demoNoticeClose = document.querySelector(".demo-notice-close");
const demoNoticeButton = document.querySelector(".demo-notice-button");

function closeDemoNotice() {
  if (!demoNotice) {
    return;
  }

  demoNotice.classList.remove("show");
  demoNotice.setAttribute("aria-hidden", "true");
}

let demoNoticeShown = false;

if (demoNotice && !demoNoticeShown) {
  demoNoticeShown = true;

  setTimeout(function () {
    demoNotice.classList.add("show");
    demoNotice.setAttribute("aria-hidden", "false");
  }, 500);
}

if (demoNoticeClose) {
  demoNoticeClose.addEventListener("click", closeDemoNotice);
}

if (demoNoticeButton) {
  demoNoticeButton.addEventListener("click", closeDemoNotice);
}

if (demoNotice) {
  demoNotice.addEventListener("click", function (event) {
    if (event.target === demoNotice) {
      closeDemoNotice();
    }
  });
}

const languageSwitcher = document.querySelector(".language-switcher");
const languageButton = document.querySelector(".language-button");
const languageOptions = document.querySelectorAll("[data-lang-option]");

const siteTexts = {
  tr: {
    nav: ["Sayılar", "Hakkımızda", "Dükkanlar", "Satın Al", "İletişim"],
    teamMenu: "Ekibimiz",

    heroLabel: "Sayı 3 • Mayıs - Haziran 2026",
    heroTitle: "Başı Boş",
    heroText:
      "Göreceli, öznel ve tanımsız şeylerin yerini doldurmak için kullandığımız “şey” kelimesini dosya konusu olarak seçtiğimiz bu sayımızda, her yazarımız kendi içinden kopan şeyleri yazdı.",
    heroPrimary: "Son Sayıyı İncele",
    heroSecondary: "Tüm Sayılar",

    issuesLabel: "Arşiv",
    issuesTitle: "Sayılar",
    issuesText:
      "Başı Boş’un yayımlanan sayılarını inceleyin. Her sayı kendi dosya konusu ve görsel diliyle ayrı bir iz bırakır.",
    issuesButton: "Tüm Sayılara Git",

    aboutTab: "Hakkımızda",
    teamTab: "Ekibimiz",
    aboutButton: "Hakkımızda",
    teamButton: "Ekibimizi Tanıyın",
        aboutTextOne:
      "Öyle bir sergi ki bu; içimizdeki dolmuşlukların serbest bırakıldığı, boğazımıza kadar hissettiğimiz “kaç”ma hissinin giderek arttığı bir doldurulmayan boşluk hissi. Başlar dolasın, zihinler hiç kapanmasın.",
    aboutTextTwo:
      "Başımızın boşluğunu, başınızın boşluğuna sunuyoruz. Kelimelerin canlı olduğu, duyguların uykusundan uyandığı bağımsız bir fanzin alanı.",
    teamTextOne:
      "Başı Boş’un arkasındaki ekip; metinlere, görsellere ve bağımsız üretime alan açan ortak bir yayın masasıdır.",
    teamTextTwo:
      "Editörler, yazarlar, çizerler ve katkı sunan üreticilerle birlikte büyüyen bu alanı yakında daha yakından tanıyabilirsiniz.",


    submitLabel: "Duyuru",
    submitTitle: "Eser alımı başladı",
    submitText: "Eserlerinizi dergibasibos@gmail.com adresine gönderebilirsiniz.",
    submitButton: "Eser Gönder",

    commentsLabel: "Ziyaretçi Defteri",
    commentsTitle: "Yorumlar",
    commentsText:
      "Başı Boş hakkında düşüncelerinizi bırakın. Bu alan ileride gerçek yorumlarla yaşayan bir okur defterine dönüşecek.",
    emptyComment: "Henüz yorum yok. İlk adımı siz atın.",
    formTitle: "Yorum Bırakın",
    namePlaceholder: "Adınız",
    commentPlaceholder: "Yorumunuzu buraya yazın...",
    commentButton: "Yorumu Gönder",

    demoLabel: "Demo Sürüm",
    demoTitle: "Başı Boş sitesi geliştirme aşamasındadır.",
    demoText:
      "Bu sayfa Başı Boş için hazırlanan demo tasarımdır. İçerikler, sayfalar ve bazı özellikler yayına hazırlık sürecinde değişebilir.",
    demoButton: "Siteyi İncele"
  },

  en: {
    nav: ["Issues", "About", "Bookshops", "Buy", "Contact"],
    teamMenu: "Team",

    heroLabel: "Issue 3 • May - June 2026",
    heroTitle: "Başı Boş",
    heroText:
      "In this issue, centered around the word “thing”, our writers follow what is subjective, undefined, and difficult to name.",
    heroPrimary: "View Latest Issue",
    heroSecondary: "All Issues",

    issuesLabel: "Archive",
    issuesTitle: "Issues",
    issuesText:
      "Explore the published issues of Başı Boş. Each issue leaves its own trace through its theme and visual language.",
    issuesButton: "Go to All Issues",

    aboutTab: "About",
    teamTab: "Team",
    aboutButton: "About",
    teamButton: "Meet the Team",
        aboutTextOne:
      "This is a space where the fullness within us is released, where the urge to escape grows louder, and where an unfilled emptiness remains. Let minds wander and never fully close.",
    aboutTextTwo:
      "We offer the emptiness of our minds to yours. Başı Boş is an independent fanzine space where words feel alive and emotions wake from sleep.",
    teamTextOne:
      "The team behind Başı Boş is a shared publishing table that opens room for texts, visuals, and independent creation.",
    teamTextTwo:
      "Editors, writers, illustrators, and contributors shape this space together. You will soon be able to meet them more closely.",


    submitLabel: "Announcement",
    submitTitle: "Submissions are open",
    submitText: "You can send your works to dergibasibos@gmail.com.",
    submitButton: "Submit Work",

    commentsLabel: "Guestbook",
    commentsTitle: "Comments",
    commentsText:
      "Leave your thoughts about Başı Boş. This area will later become a living reader guestbook.",
    emptyComment: "No comments yet. Be the first to write.",
    formTitle: "Leave a Comment",
    namePlaceholder: "Your name",
    commentPlaceholder: "Write your comment here...",
    commentButton: "Send Comment",

    demoLabel: "Demo Version",
    demoTitle: "The Başı Boş website is under development.",
    demoText:
      "This page is a demo design prepared for Başı Boş. Content, pages, and some features may change during the preparation process.",
    demoButton: "Explore Site"
  }
};

function setText(selector, text) {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = text;
  }
}

function setPlaceholder(selector, text) {
  const element = document.querySelector(selector);

  if (element) {
    element.placeholder = text;
  }
}

function changeSiteLanguage(language) {
  const text = siteTexts[language];

  document.documentElement.lang = language;

  if (languageButton) {
    languageButton.textContent = language.toUpperCase();
  }

  languageOptions.forEach(function (option) {
    option.classList.toggle("active", option.dataset.langOption === language);
  });

  const directMenuLinks = document.querySelectorAll(".site-menu > a");
  if (directMenuLinks[0]) directMenuLinks[0].textContent = text.nav[0];
  setText(".menu-item > a", text.nav[1]);
  if (directMenuLinks[1]) directMenuLinks[1].textContent = text.nav[2];
  if (directMenuLinks[2]) directMenuLinks[2].textContent = text.nav[3];
  if (directMenuLinks[3]) directMenuLinks[3].textContent = text.nav[4];
  setText(".dropdown-menu a", text.teamMenu);

  setText(".hero-label", text.heroLabel);
  setText(".hero-text h1", text.heroTitle);
  setText(".hero-text p", text.heroText);
  setText(".hero-button.primary", text.heroPrimary);
  setText(".hero-button.secondary", text.heroSecondary);

  setText(".issues-intro .section-label", text.issuesLabel);
  setText(".issues-intro h2", text.issuesTitle);
  setText(".issues-intro p", text.issuesText);
  setText(".issues-link", text.issuesButton);

  const aboutTabButtons = document.querySelectorAll(".about-tab");
  if (aboutTabButtons[0]) aboutTabButtons[0].textContent = text.aboutTab;
  if (aboutTabButtons[1]) aboutTabButtons[1].textContent = text.teamTab;

  const aboutLinks = document.querySelectorAll(".about-preview-link");
  if (aboutLinks[0]) aboutLinks[0].textContent = text.aboutButton;
  if (aboutLinks[1]) aboutLinks[1].textContent = text.teamButton;
    const aboutParagraphs = document.querySelectorAll('[data-about-panel="about"] p');
  if (aboutParagraphs[0]) aboutParagraphs[0].textContent = text.aboutTextOne;
  if (aboutParagraphs[1]) aboutParagraphs[1].textContent = text.aboutTextTwo;

  const teamParagraphs = document.querySelectorAll('[data-about-panel="team"] p');
  if (teamParagraphs[0]) teamParagraphs[0].textContent = text.teamTextOne;
  if (teamParagraphs[1]) teamParagraphs[1].textContent = text.teamTextTwo;

  setText(".submit-label", text.submitLabel);
  setText(".submit-card h2", text.submitTitle);
  setText(".submit-card p", text.submitText);
  setText(".submit-button", text.submitButton);

  setText(".guestbook-intro .section-label", text.commentsLabel);
  setText(".guestbook-intro h2", text.commentsTitle);
  setText(".guestbook-intro p", text.commentsText);
  setText(".empty-comment", text.emptyComment);
  setText(".guestbook-form h3", text.formTitle);
  setPlaceholder(".guestbook-form input", text.namePlaceholder);
  setPlaceholder(".guestbook-form textarea", text.commentPlaceholder);
  setText(".guestbook-form button", text.commentButton);

  setText(".demo-notice-label", text.demoLabel);
  setText(".demo-notice-box h2", text.demoTitle);
  setText(".demo-notice-box p", text.demoText);
  setText(".demo-notice-button", text.demoButton);

  if (languageSwitcher) {
    languageSwitcher.classList.remove("open");
  }

    localStorage.setItem("siteLanguage", language);
}

if (languageButton && languageSwitcher) {
  languageButton.addEventListener("click", function (event) {
    event.stopPropagation();
    languageSwitcher.classList.toggle("open");
  });
}

languageOptions.forEach(function (option) {
  option.addEventListener("click", function (event) {
    event.stopPropagation();

    const selectedLanguage = option.dataset.langOption;

    showPageLoader(selectedLanguage);

    setTimeout(function () {
      changeSiteLanguage(selectedLanguage);
      hidePageLoader();
    }, 550);
  });
});

document.addEventListener("click", function () {
  if (languageSwitcher) {
    languageSwitcher.classList.remove("open");
  }
});

const savedLanguage = localStorage.getItem("siteLanguage");

if (savedLanguage === "en" || savedLanguage === "tr") {
  changeSiteLanguage(savedLanguage);
}

const pageLoader = document.querySelector(".page-loader");
const pageLoaderText = document.querySelector(".page-loader-box p");

function showPageLoader(language) {
  if (!pageLoader) {
    return;
  }

  if (pageLoaderText) {
    pageLoaderText.textContent = language === "en" ? "Loading" : "Yükleniyor";
  }

  pageLoader.classList.add("show");
  pageLoader.setAttribute("aria-hidden", "false");
}

function hidePageLoader() {
  if (!pageLoader) {
    return;
  }

  pageLoader.classList.remove("show");
  pageLoader.setAttribute("aria-hidden", "true");
}

const storesTrack = document.querySelector(".stores-track");
const storeCards = document.querySelectorAll(".store-card");
const storeDots = document.querySelectorAll(".stores-dots span");

let isStoreDragging = false;
let storeStartX = 0;
let storeScrollLeft = 0;

function updateActiveStore() {
  if (!storesTrack || storeCards.length === 0) {
    return;
  }

  let activeIndex = 0;
  let closestDistance = Infinity;

  storeCards.forEach(function (card, index) {
    const distance = Math.abs(card.offsetLeft - storesTrack.scrollLeft);

    if (distance < closestDistance) {
      closestDistance = distance;
      activeIndex = index;
    }

    card.classList.remove("active");
  });

  storeCards[activeIndex].classList.add("active");

  storeDots.forEach(function (dot, index) {
    dot.classList.toggle("active", index === activeIndex);
  });
}

if (storesTrack) {
  storesTrack.addEventListener("mousedown", function (event) {
    isStoreDragging = true;
    storesTrack.classList.add("dragging");
    storeStartX = event.pageX - storesTrack.offsetLeft;
    storeScrollLeft = storesTrack.scrollLeft;
  });

  storesTrack.addEventListener("mouseleave", function () {
    isStoreDragging = false;
    storesTrack.classList.remove("dragging");
  });

  storesTrack.addEventListener("mouseup", function () {
    isStoreDragging = false;
    storesTrack.classList.remove("dragging");
  });

  storesTrack.addEventListener("mousemove", function (event) {
    if (!isStoreDragging) {
      return;
    }

    event.preventDefault();

    const currentX = event.pageX - storesTrack.offsetLeft;
    const dragDistance = currentX - storeStartX;

    storesTrack.scrollLeft = storeScrollLeft - dragDistance;
  });

  storesTrack.addEventListener("scroll", updateActiveStore);

  storeDots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      if (storeCards[index]) {
        storesTrack.scrollTo({
          left: storeCards[index].offsetLeft,
          behavior: "smooth"
        });
      }
    });
  });
}

const mobileMenuButton = document.querySelector(".mobile-menu-button");
const siteMenu = document.querySelector(".site-menu");

if (mobileMenuButton && siteMenu) {
  mobileMenuButton.addEventListener("click", function () {
    mobileMenuButton.classList.toggle("open");
    siteMenu.classList.toggle("open");
  });

  siteMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobileMenuButton.classList.remove("open");
      siteMenu.classList.remove("open");
    });
  });
}