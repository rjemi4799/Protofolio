const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const themeToggle = document.querySelector(".theme-toggle");
const themeToggleIcon = themeToggle.querySelector(".theme-toggle-icon");
const themeToggleText = themeToggle.querySelector(".theme-toggle-text");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const availabilityToggle = document.querySelector("#availability-toggle");
const availabilityLabel = availabilityToggle.querySelector(".availability-label");
const languageToggle = document.querySelector("#language-toggle");
const root = document.documentElement;

const arabic = {
    metaDescription: "معرض أعمال محمد مدحت شلبي، يضم مشاريعه وخبراته ومهاراته وطرق التواصل معه.",
    pageTitle: "محمد مدحت شلبي — معرض الأعمال",
    skipLink: "انتقل إلى المحتوى",
    mainNavigation: "التنقل الرئيسي",
    homeLabel: "محمد مدحت شلبي، الصفحة الرئيسية",
    openNavigation: "فتح قائمة التنقل",
    closeNavigation: "إغلاق قائمة التنقل",
    navHome: "الرئيسية",
    navWork: "أعمالي",
    navAbout: "نبذة عني",
    navTestimonials: "التقييمات",
    nightMode: "ليلي",
    dayMode: "نهاري",
    switchToNightMode: "التبديل إلى الوضع الليلي",
    switchToDayMode: "التبديل إلى الوضع النهاري",
    navContact: "لنتحدث",
    heroTitle: "السلام عليكم، أنا <span class=\"name-highlight\">محمد</span>.<br>أصمّم تجارب ويب<br><span class=\"serif-accent\">مدروسة بعناية.</span>",
    heroDescription: "أنا مطوّر واجهات أمامية أحوّل الأفكار إلى تجارب ويب متقنة ومتجاوبة، مع التركيز على الوضوح والاهتمام بالتفاصيل.",
    exploreWork: "استكشف أعمالي",
    aboutLink: "نبذة قصيرة عني",
    portraitAlt: "صورة شخصية لصاحب الموقع",
    scrollCue: "مرّر لاستكشاف الموقع",
    workEyebrow: "بعض المشاريع التي أنجزتها",
    workTitle: "أعمال <span class=\"serif-accent\">مختارة.</span>",
    currencyProjectLabel: "عرض مشروع محوّل العملات",
    currencyImageAlt: "واجهة تطبيق لتحويل العملات",
    featuredProject01: "01 / مشروع مميز",
    liveProject: "متاح على الإنترنت",
    liveSite: "الموقع المباشر",
    currencyTitle: "محوّل العملات",
    githubLabel: "GitHub:",
    webLabel: "الموقع:",
    currencyCategory: "تطبيق ويب · API",
    flowerProjectLabel: "عرض مشروع متجر الزهور",
    flowerImageAlt: "واجهة متجر الزهور ومجموعته من باقات الزهور",
    featuredProject02: "02 / مشروع مميز",
    onlineStore: "متجر إلكتروني",
    flowerTitle: "متجر الزهور",
    flowerCategory: "ويب · متجر",
    iphoneProjectLabel: "عرض مشروع iPhone 14 Pro",
    iphoneImageAlt: "واجهة موقع استعراض منتج iPhone 14 Pro",
    experimentProject03: "03 / تجربة إبداعية",
    productShowcase: "استعراض منتج",
    iphoneCategory: "منتج · استعراض",
    nikeProjectLabel: "عرض مشروع متجر نايكي الرياضي",
    nikeImageAlt: "واجهة متجر نايكي للأحذية والملابس الرياضية",
    featuredProject04: "04 / مشروع مميز",
    sportswearStore: "متجر ملابس رياضية",
    nikeTitle: "متجر نايكي",
    nikeCategory: "تجارة إلكترونية · رياضة",
    projectInquiry: "هل لديك فكرة مشروع؟",
    makeItHappen: "لنجعلها واقعًا",
    aboutEyebrow: "نبذة عني",
    aboutTitle: "العمل الجيد<br>يبدأ بأشخاص<br><span class=\"serif-accent\">رائعين.</span>",
    aboutLead: "أنا <strong>محمد مدحت شلبي</strong>، مطوّر واجهات أمامية أهتم بتقديم تجارب رقمية مدروسة.",
    aboutBody: "أستمتع ببناء واجهات متجاوبة وواضحة وسهلة الاستخدام. أحمل درجة البكالوريوس في الزراعة من جامعة بنها، وأحرص على التعلم والاهتمام بالتفاصيل في كل مشروع.",
    skillsEyebrow: "ما أقدمه",
    skillFrontend: "تطوير الواجهات الأمامية",
    skillResponsive: "تصميم متجاوب",
    skillProblemSolving: "حل المشكلات",
    skillReact: "أتعلم React حاليًا",
    resumeEyebrow: "نبذة مختصرة",
    experienceTitle: "الخبرة والتعليم",
    frontendRole: "مطوّر واجهات أمامية",
    frontendExperience: "أعمل على تطوير مهاراتي من خلال المشاريع الشخصية والتعلّم المستمر.",
    degreeTitle: "بكالوريوس في العلوم الزراعية",
    universityName: "جامعة بنها",
    resumeNote: "أضف خبراتك وإنجازاتك الفعلية هنا.",
    testimonialEyebrow: "كلمات طيبة، أشخاص حقيقيون",
    testimonialTitle: "أفضل ما في الأمر هو<br><span class=\"serif-accent\">من تصنع معه المشروع.</span>",
    reviewTitle: "أضف تقييمًا",
    reviewSubtitle: "محمد مدحت شلبي · معرض الأعمال",
    reviewRating: "كيف تقييم تجربتك؟",
    reviewNameLabel: "اسمك",
    reviewNamePlaceholder: "زائر",
    reviewCommentLabel: "تعليقك",
    reviewCommentPlaceholder: "شاركنا رأيك...",
    reviewSubmit: "نشر التقييم",
    reviewJustNow: "الآن",
    reviewChooseRating: "اختر عدد النجوم أولًا.",
    reviewPosted: "تم نشر تقييمك.",
    reviewHelpful: "مفيد",
    reviewEdit: "تعديل",
    reviewRemove: "إزالة",
    reviewRemoved: "تمت إزالة التقييم.",
    contactEyebrow: "خطوتك القادمة تبدأ هنا",
    contactTitle: "لنصنع<br>شيئًا <span class=\"serif-accent\">يستحق.</span>",
    contactDescription: "هل لديك فكرة مشروع؟ أخبرني عنها. يسعدني التعرف إلى أشخاص ملهمين والاستماع إلى أفكار ومشاريع جديدة.",
    contactNote: "يمكنك التواصل معي مباشرة عبر هذا البريد الإلكتروني.",
    nameLabel: "الاسم",
    namePlaceholder: "ما الاسم الذي تفضّل أن أناديك به؟",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "you@example.com",
    messageLabel: "أخبرني قليلًا عن مشروعك",
    messagePlaceholder: "ما الفكرة التي تود مناقشتها؟",
    sendMessage: "أرسل رسالتك",
    formNote: "سيُفتح تطبيق البريد لديك مع تجهيز رسالتك للإرسال.",
    emailOpening: "جارٍ فتح تطبيق البريد لتجهيز رسالتك…",
    emailSubject: "رسالة عبر معرض الأعمال من",
    backToTop: "العودة إلى الأعلى",
    copyright: "محمد مدحت شلبي. جميع الحقوق محفوظة.",
    available: "متاح للعمل",
    busy: "مشغول حاليًا",
    languageSwitch: "التبديل إلى الإنجليزية",
    languageSwitchTitle: "التبديل إلى الإنجليزية"
};

const initialText = new WeakMap();
const initialHtml = new WeakMap();
const initialAttributes = new WeakMap();
const localizedAttributes = [
    ["content", "i18nContent"],
    ["aria-label", "i18nAriaLabel"],
    ["alt", "i18nAlt"],
    ["placeholder", "i18nPlaceholder"]
];

document.querySelectorAll("[data-i18n]").forEach((element) => {
    initialText.set(element, element.textContent);
});

document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    initialHtml.set(element, element.innerHTML);
});

document.querySelectorAll("[data-i18n-content], [data-i18n-aria-label], [data-i18n-alt], [data-i18n-placeholder]").forEach((element) => {
    const values = {};
    localizedAttributes.forEach(([attribute, dataKey]) => {
        if (element.dataset[dataKey] && element.hasAttribute(attribute)) {
            values[attribute] = element.getAttribute(attribute);
        }
    });
    initialAttributes.set(element, values);
});

const storedLanguage = localStorage.getItem("portfolio-language");
let currentLanguage = storedLanguage === "ar" ? "ar" : "en";
const storedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const initialTheme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : preferredTheme;

function applyLanguage(language) {
    currentLanguage = language;
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = language === "ar" ? arabic[element.dataset.i18n] : initialText.get(element);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        element.innerHTML = language === "ar" ? arabic[element.dataset.i18nHtml] : initialHtml.get(element);
    });

    document.querySelectorAll("[data-i18n-content], [data-i18n-aria-label], [data-i18n-alt], [data-i18n-placeholder]").forEach((element) => {
        localizedAttributes.forEach(([attribute, dataKey]) => {
            const key = element.dataset[dataKey];
            if (!key) return;
            const value = language === "ar" ? arabic[key] : initialAttributes.get(element)[attribute];
            element.setAttribute(attribute, value);
        });
    });

    languageToggle.textContent = language === "ar" ? "English" : "العربية";
    languageToggle.lang = language === "ar" ? "en" : "ar";
    languageToggle.dir = language === "ar" ? "ltr" : "rtl";
    languageToggle.setAttribute("aria-label", arabic.languageSwitch);
    languageToggle.setAttribute("title", arabic.languageSwitchTitle);

    if (language === "en") {
        languageToggle.setAttribute("aria-label", "Switch to Arabic");
        languageToggle.setAttribute("title", "Switch to Arabic");
    }

    const menuIsOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", arabic[menuIsOpen ? "closeNavigation" : "openNavigation"] || (menuIsOpen ? "Close navigation" : "Open navigation"));
    if (language === "en") {
        menuToggle.setAttribute("aria-label", menuIsOpen ? "Close navigation" : "Open navigation");
    }

    const pendingFeedback = formFeedback.dataset.translationKey;
    if (pendingFeedback) formFeedback.textContent = language === "ar" ? arabic[pendingFeedback] : "Opening your email app with your message…";

    applyTheme(root.dataset.theme || initialTheme);
    applyAvailability(localStorage.getItem("portfolio-availability") === "busy");
}

function applyTheme(theme) {
    const isDark = theme === "dark";
    root.dataset.theme = theme;
    themeToggleIcon.textContent = isDark ? "☀" : "☾";
    themeToggleText.textContent = currentLanguage === "ar"
        ? arabic[isDark ? "dayMode" : "nightMode"]
        : isDark ? "Day" : "Night";

    const themeLabel = currentLanguage === "ar"
        ? arabic[isDark ? "switchToDayMode" : "switchToNightMode"]
        : isDark ? "Switch to day mode" : "Switch to night mode";
    themeToggle.setAttribute("aria-label", themeLabel);
    themeToggle.setAttribute("title", themeLabel);
    themeColorMeta.setAttribute("content", isDark ? "#171a18" : "#f6f5f1");
}

function applyAvailability(isBusy) {
    availabilityToggle.setAttribute("aria-pressed", String(isBusy));
    availabilityLabel.textContent = currentLanguage === "ar"
        ? arabic[isBusy ? "busy" : "available"]
        : isBusy ? "Currently busy" : "Available for work";
}

applyLanguage(currentLanguage);
applyTheme(initialTheme);
applyAvailability(localStorage.getItem("portfolio-availability") === "busy");

languageToggle.addEventListener("click", () => {
    const nextLanguage = currentLanguage === "ar" ? "en" : "ar";
    localStorage.setItem("portfolio-language", nextLanguage);
    applyLanguage(nextLanguage);

    if (menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", nextLanguage === "ar" ? arabic.openNavigation : "Open navigation");
        navLinks.classList.remove("is-open");
    }
});

themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
});

availabilityToggle.addEventListener("click", () => {
    const isBusy = availabilityToggle.getAttribute("aria-pressed") !== "true";
    applyAvailability(isBusy);
    localStorage.setItem("portfolio-availability", isBusy ? "busy" : "available");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", currentLanguage === "ar"
        ? arabic[isOpen ? "openNavigation" : "closeNavigation"]
        : isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
});

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", currentLanguage === "ar" ? arabic.openNavigation : "Open navigation");
        navLinks.classList.remove("is-open");
    });
});

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navItems.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    });
}, { rootMargin: "-30% 0px -60% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = formData.get("name").toString().trim();
    const email = formData.get("email").toString().trim();
    const message = formData.get("message").toString().trim();
    const subjectPrefix = currentLanguage === "ar" ? arabic.emailSubject : "Portfolio inquiry from";
    const subject = encodeURIComponent(`${subjectPrefix} ${name}`);
    const senderLabel = currentLanguage === "ar" ? "الاسم" : "From";
    const emailLabel = currentLanguage === "ar" ? "البريد الإلكتروني" : "Email";
    const body = encodeURIComponent(`${message}\n\n${senderLabel}: ${name}\n${emailLabel}: ${email}`);

    formFeedback.dataset.translationKey = "emailOpening";
    formFeedback.textContent = currentLanguage === "ar"
        ? arabic.emailOpening
        : "Opening your email app with your message…";
    window.location.href = `mailto:rjemi4799@gmail.com?subject=${subject}&body=${body}`;
    contactForm.reset();
});

const reviewForm = document.querySelector("#review-form");
const starButtons = Array.from(document.querySelectorAll(".star-button"));
const reviewFeedback = document.querySelector("#review-feedback");
const publishedReview = document.querySelector("#published-review");
const reviewRemove = document.querySelector("#review-remove");
const reviewEdit = document.querySelector("#review-edit");
const reviewHelpful = document.querySelector("#review-helpful");
const reviewSubmit = reviewForm.querySelector(".review-submit");
let selectedRating = 0;

function updateStarSelection(rating) {
    selectedRating = rating;
    starButtons.forEach((button) => {
        const isActive = Number(button.dataset.rating) <= rating;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-checked", Number(button.dataset.rating) === rating ? "true" : "false");
    });
}

function showPublishedReview(review) {
    const name = review.name || (currentLanguage === "ar" ? "زائر" : "Visitor");
    document.querySelector("#published-name").textContent = name;
    document.querySelector("#published-avatar").textContent = name.charAt(0).toUpperCase();
    document.querySelector("#published-comment").textContent = review.comment;
    document.querySelector("#published-stars").textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    document.querySelector("#published-stars").setAttribute("aria-label", `${review.rating} out of 5 stars`);
    publishedReview.hidden = false;
}

starButtons.forEach((button) => {
    button.addEventListener("click", () => updateStarSelection(Number(button.dataset.rating)));
});

const savedReview = localStorage.getItem("portfolio-review");
if (savedReview) {
    try {
        const review = JSON.parse(savedReview);
        if (review.rating && review.comment) showPublishedReview(review);
    } catch {
        localStorage.removeItem("portfolio-review");
    }
}

reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedRating) {
        reviewFeedback.textContent = currentLanguage === "ar"
            ? arabic.reviewChooseRating
            : "Choose a rating first.";
        starButtons[0].focus();
        return;
    }

    if (!reviewForm.reportValidity()) return;

    const formData = new FormData(reviewForm);
    const review = {
        rating: selectedRating,
        name: formData.get("name").toString().trim(),
        comment: formData.get("comment").toString().trim()
    };

    localStorage.setItem("portfolio-review", JSON.stringify(review));
    showPublishedReview(review);
    reviewFeedback.textContent = currentLanguage === "ar"
        ? arabic.reviewPosted
        : "Your review has been posted.";
    reviewSubmit.textContent = currentLanguage === "ar"
        ? arabic.reviewSubmit
        : "Post review";
});

reviewRemove.addEventListener("click", () => {
    localStorage.removeItem("portfolio-review");
    publishedReview.hidden = true;
    reviewForm.reset();
    updateStarSelection(0);
    reviewSubmit.textContent = currentLanguage === "ar"
        ? arabic.reviewSubmit
        : "Post review";
    reviewFeedback.textContent = currentLanguage === "ar"
        ? arabic.reviewRemoved
        : "Your review has been removed.";
});

reviewEdit.addEventListener("click", () => {
    const savedReview = JSON.parse(localStorage.getItem("portfolio-review") || "{}");
    document.querySelector("#review-name").value = savedReview.name || "";
    document.querySelector("#review-comment").value = savedReview.comment || "";
    updateStarSelection(savedReview.rating || 0);
    reviewSubmit.textContent = currentLanguage === "ar"
        ? "تحديث التقييم"
        : "Update review";
    document.querySelector("#review-comment").focus();
});

reviewHelpful.addEventListener("click", () => {
    const isMarked = reviewHelpful.classList.toggle("is-marked");
    reviewHelpful.querySelector("span:first-child").textContent = isMarked ? "♥" : "♡";
    reviewHelpful.setAttribute("aria-pressed", String(isMarked));
});