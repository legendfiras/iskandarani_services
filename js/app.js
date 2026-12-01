/* =========================================================
   Iskandarani demo — UI logic (no backend)
   ========================================================= */
(() => {
  const CATS = window.ISK_CATEGORIES;
  const SERVICES = window.ISK_SERVICES;
  const WA = window.ISK_WHATSAPP;

  /* ---------------- UI strings ---------------- */
  const UI = {
    ar: {
      "nav.services": "الخدمات", "nav.how": "كيف نعمل", "nav.why": "لماذا نحن", "nav.faq": "أسئلة شائعة", "nav.contact": "تواصل معنا", "nav.myRequests": "طلباتي",
      "hero.dream": "احلم", "hero.plan": "خطّط", "hero.achieve": "حقّق",
      "hero.title": "معاملاتك الرسمية، دراستك وسفرك<br><span>في مكان واحد</span>",
      "hero.lead": "من إخراج القيد وجواز السفر إلى تسجيل الشركات، خدمات الكهرباء، الترجمة وتسجيل الطلاب — اختر الخدمة، املأ بياناتك، وأكمل طلبك معنا مباشرةً عبر واتساب.",
      "hero.searchPh": "ابحث عن خدمة… مثال: جواز سفر، براءة ذمة", "hero.searchBtn": "ابحث",
      "hero.statServices": "خدمة متاحة", "hero.statCats": "أقسام رئيسية", "hero.statWa": "متابعة مباشرة عبر واتساب",
      "hero.fc1": "متابعة حتى الإنجاز", "hero.fc2": "سرّية تامة لمستنداتك",
      "hero.popular": "الأكثر طلباً:",
      "cats.kicker": "أقسام الخدمات", "cats.title": "كل ما تحتاجه من معاملات، منظّم وواضح",
      "services.kicker": "دليل الخدمات", "services.title": "اختر خدمتك وابدأ طلبك",
      "services.sub": "اضغط على أي خدمة لمعرفة التفاصيل والمستندات المطلوبة، ثم أضفها إلى طلباتك.",
      "services.searchPh": "ابحث في الخدمات…", "services.all": "الكل", "services.empty": "لا توجد خدمات مطابقة لبحثك. جرّب كلمة أخرى أو تواصل معنا مباشرةً.",
      "services.details": "التفاصيل والطلب", "services.count": "خدمات", "services.popular": "الأكثر طلباً", "services.added": "مُضافة",
      "how.kicker": "كيف نعمل", "how.title": "أربع خطوات بسيطة… ونحن نتولّى الباقي",
      "how.s1t": "اختر الخدمة", "how.s1d": "تصفّح الأقسام أو ابحث عن المعاملة التي تحتاجها.",
      "how.s2t": "املأ التفاصيل", "how.s2d": "أدخل المعلومات الأساسية واطّلع على المستندات المطلوبة.",
      "how.s3t": "أرسل عبر واتساب", "how.s3d": "يصلنا طلبك منظّماً على واتساب ونتواصل معك فوراً.",
      "how.s4t": "استلم معاملتك", "how.s4d": "نتابع كل خطوة حتى تستلم معاملتك منجزة.",
      "why.kicker": "لماذا إسكندراني", "why.title": "نوفّر عليك الوقت والتنقّل بين الدوائر",
      "why.sub": "خبرة طويلة في المعاملات الرسمية، الترجمة، الخدمات الطلابية والسفر — مع متابعة شخصية من أول اتصال حتى الاستلام.",
      "why.cta": "ابدأ طلبك الآن",
      "why.f1t": "متابعة شخصية", "why.f1d": "شخص واحد يتابع معاملتك ويطلعك على كل جديد.",
      "why.f2t": "سرّية وأمان", "why.f2d": "نتعامل مع مستنداتك الشخصية بأعلى درجات الحرص.",
      "why.f3t": "سرعة في الإنجاز", "why.f3d": "معرفة دقيقة بالإجراءات تختصر الوقت والجهد.",
      "why.f4t": "خدمة داخل لبنان وخارجه", "why.f4d": "نخدم المقيمين والمغتربين وننجز معاملاتهم عن بُعد.",
      "faq.kicker": "أسئلة شائعة", "faq.title": "إجابات سريعة",
      "faq": [
        ["هل يجب أن أحضر شخصياً؟", "في معظم المعاملات لا. يكفي إرسال المستندات المطلوبة وتفويض عند الحاجة، ونتولّى نحن المتابعة."],
        ["كيف أعرف كلفة المعاملة؟", "بعد إرسال طلبك عبر واتساب نراجع التفاصيل ونرسل لك الكلفة والمدة المتوقعة قبل البدء."],
        ["هل تخدمون المغتربين؟", "نعم، يمكن إنجاز الكثير من المعاملات للمقيمين خارج لبنان بموجب وكالة أو تفويض."],
        ["هل يمكن طلب أكثر من خدمة معاً؟", "بالتأكيد. أضف كل الخدمات إلى «طلباتي» وأرسلها برسالة واحدة منظّمة."],
      ],
      "contact.kicker": "تواصل معنا", "contact.title": "عندك معاملة؟ نحن جاهزون",
      "contact.sub": "راسلنا على واتساب لأي استفسار أو خدمة غير مذكورة في القائمة.",
      "contact.wa": "راسلنا على واتساب", "contact.browse": "تصفّح الخدمات",
      "contact.address": "لبنان — عنوان المكتب", "contact.hours": "الإثنين – السبت، 9:00 – 18:00",
      "footer.about": "خدمات السفر، الترجمة، المعاملات الرسمية والخدمات الطلابية — نحوّل أحلامك إلى خطة، والخطة إلى إنجاز.",
      "footer.services": "الأقسام", "footer.links": "روابط", "footer.rights": "جميع الحقوق محفوظة.",
      "modal.docs": "المستندات المطلوبة عادةً", "modal.details": "تفاصيل الطلب", "modal.notes": "ملاحظات إضافية",
      "modal.notesPh": "أي معلومة تساعدنا في معاملتك…", "modal.add": "أضف إلى طلباتي", "modal.orderNow": "اطلب الآن", "modal.update": "حفظ التعديلات",
      "modal.required": "هذا الحقل مطلوب",
      "co.title": "طلباتي", "co.step1": "الخدمات", "co.step2": "بياناتك", "co.step3": "المراجعة",
      "co.empty": "لم تضف أي خدمة بعد.", "co.browse": "تصفّح الخدمات",
      "co.name": "الاسم الكامل", "co.phone": "رقم الهاتف", "co.email": "البريد الإلكتروني",
      "co.address": "المنطقة / العنوان", "co.addressPh": "مثال: بيروت – الحمرا",
      "co.delivery": "طريقة الاستلام", "co.pickup": "من المكتب", "co.deliver": "توصيل",
      "co.contactPref": "طريقة التواصل المفضّلة", "co.call": "اتصال", "co.notes": "ملاحظات عامة",
      "co.next": "متابعة", "co.back": "رجوع", "co.send": "إرسال عبر واتساب",
      "co.reviewHint": "هذه هي الرسالة التي ستُرسل إلى إسكندراني على واتساب. يمكنك تعديلها في واتساب قبل الإرسال.",
      "co.business": "حساب أعمال",
      "co.doneTitle": "تم تجهيز طلبك!", "co.doneText": "فتحنا لك واتساب مع رسالة الطلب. اضغط «إرسال» هناك وسيتواصل معك فريقنا لإكمال المعاملة.",
      "co.doneBtn": "تم", "co.edit": "تعديل", "co.remove": "حذف",
      "toast.added": "تمت إضافة الخدمة إلى طلباتي", "toast.updated": "تم حفظ التعديلات", "toast.removed": "تم حذف الخدمة",
      "toast.fix": "يرجى تعبئة الحقول المطلوبة",
      "wa.hello": "مرحباً إسكندراني 👋", "wa.intro": "أودّ طلب الخدمات التالية:", "wa.customer": "بيانات مقدّم الطلب",
      "wa.name": "الاسم", "wa.phone": "الهاتف", "wa.email": "البريد", "wa.address": "العنوان", "wa.delivery": "الاستلام", "wa.contact": "التواصل", "wa.notes": "ملاحظات", "wa.ref": "رقم الطلب",
      "wa.general": "مرحباً إسكندراني 👋 أودّ الاستفسار عن خدماتكم.",
    },
    en: {
      "nav.services": "Services", "nav.how": "How it works", "nav.why": "Why us", "nav.faq": "FAQ", "nav.contact": "Contact", "nav.myRequests": "My requests",
      "hero.dream": "Dream", "hero.plan": "Plan", "hero.achieve": "Achieve",
      "hero.title": "Your paperwork, studies & travel<br><span>all in one place</span>",
      "hero.lead": "From civil extracts and passports to company registration, electricity services, translation and student enrolment — pick a service, add your details and finalize directly with us on WhatsApp.",
      "hero.searchPh": "Search a service… e.g. passport, clearance", "hero.searchBtn": "Search",
      "hero.statServices": "services available", "hero.statCats": "main categories", "hero.statWa": "direct follow-up on WhatsApp",
      "hero.fc1": "Followed through to completion", "hero.fc2": "Your documents kept confidential",
      "hero.popular": "Popular:",
      "cats.kicker": "Service categories", "cats.title": "Every procedure you need, clearly organized",
      "services.kicker": "Service directory", "services.title": "Choose a service and start your request",
      "services.sub": "Tap any service to see details and required documents, then add it to your requests.",
      "services.searchPh": "Search services…", "services.all": "All", "services.empty": "No services match your search. Try another word or contact us directly.",
      "services.details": "Details & request", "services.count": "services", "services.popular": "Popular", "services.added": "Added",
      "how.kicker": "How it works", "how.title": "Four simple steps… we handle the rest",
      "how.s1t": "Pick a service", "how.s1d": "Browse the categories or search for the procedure you need.",
      "how.s2t": "Fill in the details", "how.s2d": "Enter the basics and see which documents are required.",
      "how.s3t": "Send on WhatsApp", "how.s3d": "Your request reaches us neatly on WhatsApp and we reply right away.",
      "how.s4t": "Receive it done", "how.s4d": "We follow every step until your paperwork is complete.",
      "why.kicker": "Why Iskandarani", "why.title": "We save you time and trips between offices",
      "why.sub": "Long experience with official procedures, translation, student services and travel — with personal follow-up from the first message to delivery.",
      "why.cta": "Start your request",
      "why.f1t": "Personal follow-up", "why.f1d": "One person handles your file and keeps you updated.",
      "why.f2t": "Confidential & secure", "why.f2d": "Your personal documents are handled with the utmost care.",
      "why.f3t": "Fast turnaround", "why.f3d": "Precise knowledge of procedures saves time and effort.",
      "why.f4t": "In Lebanon & abroad", "why.f4d": "We serve residents and expats and process their files remotely.",
      "faq.kicker": "FAQ", "faq.title": "Quick answers",
      "faq": [
        ["Do I need to come in person?", "For most procedures, no. Send the required documents and an authorization when needed, and we take care of the rest."],
        ["How do I know the cost?", "After you send your request on WhatsApp we review it and share the cost and expected timeline before starting."],
        ["Do you serve expats?", "Yes. Many procedures can be completed for people living abroad through a power of attorney or authorization."],
        ["Can I request several services at once?", "Of course. Add them all to “My requests” and send them in one organized message."],
      ],
      "contact.kicker": "Contact us", "contact.title": "Have a procedure? We're ready",
      "contact.sub": "Message us on WhatsApp for any question or a service not listed here.",
      "contact.wa": "Chat on WhatsApp", "contact.browse": "Browse services",
      "contact.address": "Lebanon — office address", "contact.hours": "Mon – Sat, 9:00 – 18:00",
      "footer.about": "Travel, translation, official processing and student services — turning your dreams into a plan, and the plan into achievement.",
      "footer.services": "Categories", "footer.links": "Links", "footer.rights": "All rights reserved.",
      "modal.docs": "Documents usually required", "modal.details": "Request details", "modal.notes": "Additional notes",
      "modal.notesPh": "Anything that helps us with your request…", "modal.add": "Add to my requests", "modal.orderNow": "Request now", "modal.update": "Save changes",
      "modal.required": "This field is required",
      "co.title": "My requests", "co.step1": "Services", "co.step2": "Your details", "co.step3": "Review",
      "co.empty": "You haven't added any service yet.", "co.browse": "Browse services",
      "co.name": "Full name", "co.phone": "Phone number", "co.email": "Email",
      "co.address": "Area / address", "co.addressPh": "e.g. Beirut – Hamra",
      "co.delivery": "Delivery method", "co.pickup": "Office pickup", "co.deliver": "Delivery",
      "co.contactPref": "Preferred contact", "co.call": "Phone call", "co.notes": "General notes",
      "co.next": "Continue", "co.back": "Back", "co.send": "Send on WhatsApp",
      "co.reviewHint": "This is the message that will be sent to Iskandarani on WhatsApp. You can still edit it in WhatsApp before sending.",
      "co.business": "Business account",
      "co.doneTitle": "Your request is ready!", "co.doneText": "We opened WhatsApp with your request. Tap “Send” there and our team will contact you to complete it.",
      "co.doneBtn": "Done", "co.edit": "Edit", "co.remove": "Remove",
      "toast.added": "Service added to your requests", "toast.updated": "Changes saved", "toast.removed": "Service removed",
      "toast.fix": "Please fill in the required fields",
      "wa.hello": "Hello Iskandarani 👋", "wa.intro": "I'd like to request the following services:", "wa.customer": "Applicant details",
      "wa.name": "Name", "wa.phone": "Phone", "wa.email": "Email", "wa.address": "Address", "wa.delivery": "Delivery", "wa.contact": "Contact via", "wa.notes": "Notes", "wa.ref": "Request ref",
      "wa.general": "Hello Iskandarani 👋 I'd like to ask about your services.",
    },
  };

  /* ---------------- State ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") === "en" ? "en" : params.get("lang") === "ar" ? "ar" : store.get("isk.lang", "ar");
  let basket = store.get("isk.basket", []); // [{uid, serviceId, values:{}, notes}]
  let activeCat = "all";
  let query = "";
  let editingUid = null;
  let currentService = null;
  let coStep = 1;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const t = (k) => UI[lang][k] ?? k;
  const tx = (o) => (o ? o[lang] : "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "ic") => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;
  const catById = (id) => CATS.find((c) => c.id === id);
  const svcById = (id) => SERVICES.find((s) => s.id === id);
  const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

  /* ---------------- i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar"
      ? "إسكندراني | سفر، ترجمة، معاملات وخدمات طلابية"
      : "Iskandarani | Travel, Translation, Processing & Student Services";
    $("#langLabel").textContent = lang === "ar" ? "EN" : "عربي";
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    const general = waLink(t("wa.general"));
    $("#contactWa").href = general;
    $("#waFloat").href = general;
    renderAll();
    store.set("isk.lang", lang);
  }

  /* ---------------- Renderers ---------------- */
  function renderCats() {
    $("#catsGrid").innerHTML = CATS.map((c, i) => {
      const n = SERVICES.filter((s) => s.cat === c.id).length;
      return `<button class="cat-card" data-cat="${c.id}" style="--d:${i * 40}ms">
        <span class="cat-icon">${icon(c.icon)}</span>
        <span class="cat-name">${esc(tx(c.name))}</span>
        <span class="cat-blurb">${esc(tx(c.blurb))}</span>
        <span class="cat-count">${n} ${t("services.count")} ${icon("arrow", "ic flip")}</span>
      </button>`;
    }).join("");
    $("#footerCats").innerHTML = CATS.map((c) => `<li><a href="#services" data-cat="${c.id}">${esc(tx(c.name))}</a></li>`).join("");
  }

  function renderChips() {
    const chips = [{ id: "all", name: { ar: t("services.all"), en: t("services.all") } }, ...CATS];
    $("#chips").innerHTML = chips.map((c) => `<button role="tab" class="chip ${activeCat === c.id ? "active" : ""}" data-cat="${c.id}">${c.icon ? icon(c.icon) : ""}${esc(tx(c.name))}</button>`).join("");
  }

  function matches(s) {
    if (!query) return true;
    const q = query.toLowerCase();
    const cat = catById(s.cat);
    return [s.name.ar, s.name.en, s.desc.ar, s.desc.en, cat.name.ar, cat.name.en].some((x) => x.toLowerCase().includes(q));
  }

  function card(s) {
    const cat = catById(s.cat);
    const inBasket = basket.some((b) => b.serviceId === s.id);
    return `<article class="svc-card" data-svc="${s.id}" tabindex="0">
      <div class="svc-top">
        <span class="svc-icon">${icon(cat.icon)}</span>
        ${s.popular ? `<span class="pill gold">${icon("star")}${t("services.popular")}</span>` : ""}
        ${inBasket ? `<span class="pill green">${icon("check")}${t("services.added")}</span>` : ""}
      </div>
      <h3>${esc(tx(s.name))}</h3>
      <p>${esc(tx(s.desc))}</p>
      <span class="svc-link">${t("services.details")} ${icon("arrow", "ic flip")}</span>
    </article>`;
  }

  function renderServices() {
    const list = SERVICES.filter((s) => (activeCat === "all" || s.cat === activeCat) && matches(s));
    $("#noResults").hidden = list.length > 0;
    const wrap = $("#servicesWrap");
    if (activeCat === "all" && !query) {
      wrap.innerHTML = CATS.map((c) => {
        const items = list.filter((s) => s.cat === c.id);
        return `<div class="svc-group">
          <div class="group-head"><span class="cat-icon sm">${icon(c.icon)}</span><h3>${esc(tx(c.name))}</h3><span class="group-count">${items.length}</span></div>
          <div class="svc-grid">${items.map(card).join("")}</div>
        </div>`;
      }).join("");
    } else {
      wrap.innerHTML = `<div class="svc-grid">${list.map(card).join("")}</div>`;
    }
  }

  function renderHeroTags() {
    const pop = SERVICES.filter((s) => s.popular).slice(0, 5);
    $("#heroTags").innerHTML = `<span>${t("hero.popular")}</span>` + pop.map((s) => `<button data-svc="${s.id}">${esc(tx(s.name))}</button>`).join("");
  }

  function renderFaq() {
    $("#faqList").innerHTML = UI[lang].faq.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}${icon("chev")}</summary><p>${esc(a)}</p></details>`).join("");
  }

  function renderBadge() {
    const n = basket.length;
    const b = $("#basketCount");
    b.textContent = n;
    b.classList.toggle("show", n > 0);
  }

  function renderAll() {
    renderCats(); renderChips(); renderServices(); renderHeroTags(); renderFaq(); renderBadge();
    $("#statServices").textContent = SERVICES.length;
    if (!$("#serviceOverlay").hidden && currentService) fillModal(currentService, editingUid ? basket.find((b) => b.uid === editingUid) : null, true);
    if (!$("#checkoutOverlay").hidden) renderCheckout();
  }

  /* ---------------- Service modal ---------------- */
  function fieldHtml(f, val) {
    const req = f.required ? " *" : "";
    const label = `<span>${esc(tx(f.label))}${req}</span>`;
    const ph = f.placeholder ? ` placeholder="${esc(tx(f.placeholder))}"` : "";
    let control;
    if (f.type === "select") {
      control = `<select name="${f.id}" ${f.required ? "required" : ""}>${f.options.map((o, i) => `<option value="${i}" ${String(val) === String(i) ? "selected" : ""}>${esc(tx(o))}</option>`).join("")}</select>`;
    } else {
      const v = val ?? f.value ?? "";
      control = `<input name="${f.id}" type="${f.type}" ${f.min != null ? `min="${f.min}"` : ""} value="${esc(v)}"${ph} ${f.required ? "required" : ""} />`;
    }
    return `<label class="field">${label}${control}<small class="err">${t("modal.required")}</small></label>`;
  }

  function fillModal(s, existing, keepValues) {
    const cat = catById(s.cat);
    let values = existing ? existing.values : {};
    let notes = existing ? existing.notes : "";
    if (keepValues) { values = readForm(s); notes = $("#mNotes").value; }
    $("#mIcon").innerHTML = icon(cat.icon);
    $("#mCat").textContent = tx(cat.name);
    $("#mTitle").textContent = tx(s.name);
    $("#mDesc").textContent = tx(s.desc);
    const docs = s.docs || [];
    $("#mDocsWrap").hidden = !docs.length;
    $("#mDocs").innerHTML = docs.map((d) => `<li>${icon("check")}${esc(tx(d))}</li>`).join("");
    $("#mFields").innerHTML = (s.fields || []).map((f) => fieldHtml(f, values[f.id])).join("");
    $("#mNotes").value = notes || "";
    $("#addBtn span").textContent = existing ? t("modal.update") : t("modal.add");
    $("#addBtn").querySelector("use").setAttribute("href", existing ? "#i-check" : "#i-plus");
    $("#orderNowBtn").hidden = !!existing;
  }

  function readForm(s) {
    const out = {};
    (s.fields || []).forEach((f) => {
      const el = $(`#mFields [name="${f.id}"]`);
      if (el) out[f.id] = el.value;
    });
    return out;
  }

  function validateForm(scope) {
    let ok = true;
    $$("[required]", scope).forEach((el) => {
      const bad = !String(el.value).trim();
      el.closest(".field")?.classList.toggle("invalid", bad);
      if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) toast(t("toast.fix"), "warn");
    return ok;
  }

  function openService(id, uid = null) {
    const s = svcById(id);
    if (!s) return;
    currentService = s;
    editingUid = uid;
    fillModal(s, uid ? basket.find((b) => b.uid === uid) : null);
    openOverlay("#serviceOverlay");
  }

  function saveFromModal() {
    const s = currentService;
    if (!validateForm($("#serviceForm"))) return false;
    const entry = { serviceId: s.id, values: readForm(s), notes: $("#mNotes").value.trim() };
    if (editingUid) {
      Object.assign(basket.find((b) => b.uid === editingUid), entry);
      toast(t("toast.updated"));
    } else {
      basket.push({ uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...entry });
      toast(t("toast.added"));
      bump();
    }
    persist();
    return true;
  }

  /* ---------------- Checkout ---------------- */
  function summarizeValues(s, values) {
    return (s.fields || [])
      .map((f) => {
        const v = values[f.id];
        if (v == null || v === "") return null;
        const shown = f.type === "select" ? tx(f.options[+v]) : v;
        return [tx(f.label), shown];
      })
      .filter(Boolean);
  }

  function renderCheckout() {
    const empty = basket.length === 0;
    $("#coEmpty").hidden = !empty;
    $("#coItems").innerHTML = basket.map((b, i) => {
      const s = svcById(b.serviceId), cat = catById(s.cat);
      const rows = summarizeValues(s, b.values);
      return `<div class="co-item">
        <span class="svc-icon sm">${icon(cat.icon)}</span>
        <div class="co-item-body">
          <small>${i + 1}. ${esc(tx(cat.name))}</small>
          <strong>${esc(tx(s.name))}</strong>
          ${rows.length ? `<ul>${rows.map(([k, v]) => `<li><span>${esc(k)}:</span> ${esc(v)}</li>`).join("")}</ul>` : ""}
          ${b.notes ? `<p class="co-note">“${esc(b.notes)}”</p>` : ""}
        </div>
        <div class="co-item-actions">
          <button type="button" data-edit="${b.uid}" title="${t("co.edit")}">${icon("edit")}</button>
          <button type="button" data-remove="${b.uid}" title="${t("co.remove")}">${icon("trash")}</button>
        </div>
      </div>`;
    }).join("");
    $$("#coSteps span").forEach((el) => {
      const n = +el.dataset.step;
      el.classList.toggle("active", n === coStep);
      el.classList.toggle("done", n < coStep || coStep === 4);
    });
    $$(".co-pane").forEach((p) => (p.hidden = +p.dataset.pane !== coStep));
    $("#coSteps").hidden = coStep === 4;
    $("#drawerFoot").hidden = coStep === 4 || (coStep === 1 && empty);
    $("#coBack").style.visibility = coStep === 1 ? "hidden" : "visible";
    $("#coNextLabel").textContent = coStep === 3 ? t("co.send") : t("co.next");
    $("#coNext").classList.toggle("btn-wa", coStep === 3);
    $("#coNext").classList.toggle("btn-gold", coStep !== 3);
    $("#coNext").querySelector("use").setAttribute("href", coStep === 3 ? "#i-whatsapp" : "#i-arrow");
    $("#coNext svg").classList.toggle("flip", coStep !== 3);
    if (coStep === 3) $("#waPreview").textContent = buildMessage();
  }

  let orderRef = null;
  function buildMessage() {
    orderRef = orderRef || "ISK-" + Math.floor(1000 + Math.random() * 9000);
    const lines = [t("wa.hello"), "", t("wa.intro"), ""];
    basket.forEach((b, i) => {
      const s = svcById(b.serviceId);
      lines.push(`*${i + 1}. ${tx(s.name)}*`);
      summarizeValues(s, b.values).forEach(([k, v]) => lines.push(`   • ${k}: ${v}`));
      if (b.notes) lines.push(`   • ${t("modal.notes")}: ${b.notes}`);
    });
    const c = customer();
    lines.push("", `— ${t("wa.customer")} —`);
    lines.push(`${t("wa.name")}: ${c.name}`);
    lines.push(`${t("wa.phone")}: ${c.phone}`);
    if (c.email) lines.push(`${t("wa.email")}: ${c.email}`);
    lines.push(`${t("wa.address")}: ${c.address}`);
    lines.push(`${t("wa.delivery")}: ${c.delivery === "delivery" ? t("co.deliver") : t("co.pickup")}`);
    lines.push(`${t("wa.contact")}: ${c.contact === "call" ? t("co.call") : c.contact === "email" ? t("co.email") : "WhatsApp"}`);
    if (c.notes) lines.push(`${t("wa.notes")}: ${c.notes}`);
    lines.push("", `${t("wa.ref")}: ${orderRef}`);
    return lines.join("\n");
  }

  function customer() {
    return {
      name: $("#cName").value.trim(),
      phone: `${$("#cCode").value} ${$("#cPhone").value.trim()}`,
      email: $("#cEmail").value.trim(),
      address: $("#cAddress").value.trim(),
      delivery: $('input[name="delivery"]:checked').value,
      contact: $('input[name="contact"]:checked').value,
      notes: $("#cNotes").value.trim(),
    };
  }

  function saveCustomer() { store.set("isk.customer", customer()); }
  function loadCustomer() {
    const c = store.get("isk.customer", null);
    if (!c) return;
    $("#cName").value = c.name || "";
    const [code, ...rest] = (c.phone || "").split(" ");
    if (code) $("#cCode").value = code;
    $("#cPhone").value = rest.join(" ");
    $("#cEmail").value = c.email || "";
    $("#cAddress").value = c.address || "";
    $("#cNotes").value = c.notes || "";
    const d = $(`input[name="delivery"][value="${c.delivery}"]`); if (d) d.checked = true;
    const k = $(`input[name="contact"][value="${c.contact}"]`); if (k) k.checked = true;
  }

  function openCheckout(step = 1) {
    coStep = basket.length ? step : 1;
    orderRef = null;
    renderCheckout();
    openOverlay("#checkoutOverlay");
  }

  function nextStep() {
    if (coStep === 1) { coStep = 2; }
    else if (coStep === 2) {
      const form = $("#customerForm");
      if (!validateForm(form)) return;
      const email = $("#cEmail");
      if (email.value && !/^\S+@\S+\.\S+$/.test(email.value)) { email.closest(".field").classList.add("invalid"); email.focus(); return; }
      saveCustomer();
      coStep = 3;
    } else if (coStep === 3) {
      window.open(waLink(buildMessage()), "_blank", "noopener");
      $("#doneRef").textContent = orderRef;
      coStep = 4;
    }
    renderCheckout();
    $(".drawer-body").scrollTop = 0;
  }

  /* ---------------- Overlays ---------------- */
  let lastFocus = null;
  function openOverlay(sel) {
    lastFocus = document.activeElement;
    const o = $(sel);
    o.hidden = false;
    requestAnimationFrame(() => o.classList.add("open"));
    document.body.classList.add("locked");
    setTimeout(() => o.querySelector("input, select, button.close-btn")?.focus({ preventScroll: true }), 250);
  }
  function closeOverlay(o) {
    o.classList.remove("open");
    setTimeout(() => {
      o.hidden = true;
      if ($$(".overlay").every((x) => x.hidden)) document.body.classList.remove("locked");
    }, 250);
    lastFocus?.focus?.({ preventScroll: true });
  }

  /* ---------------- Helpers ---------------- */
  function persist() { store.set("isk.basket", basket); renderBadge(); renderServices(); }
  function bump() { const b = $("#basketBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  let toastTimer;
  function toast(msg, kind = "ok") {
    const el = $("#toast");
    el.innerHTML = `${icon(kind === "warn" ? "x" : "check")}<span>${esc(msg)}</span>`;
    el.className = `toast show ${kind}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.className = "toast"), 2400);
  }
  function filterTo(cat, scroll = true) {
    activeCat = cat; query = ""; $("#serviceSearch").value = "";
    renderChips(); renderServices();
    if (scroll) $("#services").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------------- Search suggestions (hero) ---------------- */
  function renderSuggest(q) {
    const box = $("#searchSuggest");
    if (!q) { box.hidden = true; return; }
    query = q;
    const list = SERVICES.filter(matches).slice(0, 6);
    query = "";
    box.innerHTML = list.length
      ? list.map((s) => `<button type="button" data-svc="${s.id}">${icon(catById(s.cat).icon)}<span>${esc(tx(s.name))}<small>${esc(tx(catById(s.cat).name))}</small></span></button>`).join("")
      : `<p>${t("services.empty")}</p>`;
    box.hidden = false;
  }

  /* ---------------- Events ---------------- */
  document.addEventListener("click", (e) => {
    const svc = e.target.closest("[data-svc]");
    const cat = e.target.closest("[data-cat]");
    if (e.target.closest("#searchSuggest") && svc) { $("#searchSuggest").hidden = true; openService(svc.dataset.svc); return; }
    if (svc) { openService(svc.dataset.svc); return; }
    if (cat) { e.preventDefault(); filterTo(cat.dataset.cat, !cat.classList.contains("chip")); return; }

    const rm = e.target.closest("[data-remove]");
    if (rm) { basket = basket.filter((b) => b.uid !== rm.dataset.remove); persist(); renderCheckout(); toast(t("toast.removed")); return; }
    const ed = e.target.closest("[data-edit]");
    if (ed) { const b = basket.find((x) => x.uid === ed.dataset.edit); openService(b.serviceId, b.uid); return; }

    const closer = e.target.closest("[data-close]");
    if (closer) { closeOverlay(closer.closest(".overlay")); return; }
    if (e.target.classList.contains("overlay")) { closeOverlay(e.target); return; }
    if (!e.target.closest("#heroSearch")) $("#searchSuggest").hidden = true;
    if (e.target.closest(".main-nav a")) document.body.classList.remove("nav-open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = $$(".overlay").filter((o) => !o.hidden).pop();
      if (open) closeOverlay(open);
      $("#searchSuggest").hidden = true;
    }
    if (e.key === "Enter" && e.target.matches(".svc-card")) openService(e.target.dataset.svc);
  });

  $("#langBtn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; applyLang(); });
  $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#basketBtn").addEventListener("click", () => openCheckout(1));

  $("#addBtn").addEventListener("click", () => { if (saveFromModal()) closeOverlay($("#serviceOverlay")); if ($("#checkoutOverlay").hidden === false) renderCheckout(); });
  $("#orderNowBtn").addEventListener("click", () => {
    if (!saveFromModal()) return;
    closeOverlay($("#serviceOverlay"));
    setTimeout(() => openCheckout(2), 260);
  });

  $("#coNext").addEventListener("click", nextStep);
  $("#coBack").addEventListener("click", () => { coStep = Math.max(1, coStep - 1); renderCheckout(); });
  $("#doneBtn").addEventListener("click", () => { basket = []; persist(); closeOverlay($("#checkoutOverlay")); });

  $("#serviceSearch").addEventListener("input", (e) => { query = e.target.value.trim(); renderServices(); });
  $("#heroSearchInput").addEventListener("input", (e) => renderSuggest(e.target.value.trim()));
  $("#heroSearch").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#heroSearchInput").value.trim();
    $("#searchSuggest").hidden = true;
    activeCat = "all"; query = q; $("#serviceSearch").value = q;
    renderChips(); renderServices();
    $("#services").scrollIntoView({ behavior: "smooth" });
  });
  document.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("invalid"));

  // header shadow on scroll
  const onScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });

  // reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 }) : null;
  const observe = () => $$(".section-head, .steps li, .why-card, .contact-card").forEach((el) => { el.classList.add("reveal"); io ? io.observe(el) : el.classList.add("in"); });

  /* ---------------- Init ---------------- */
  loadCustomer();
  applyLang();
  observe();
  onScroll();
})();
