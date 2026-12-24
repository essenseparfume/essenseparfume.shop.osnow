(() => {
  const $ = (id) => document.getElementById(id);
  const loginView = $("loginView");
  const adminView = $("adminView");
  let db = null;
  let products = [];
  let promoCodes = [];

  const message = (id, text, error = false) => {
    const el = $(id);
    el.textContent = text || "";
    el.style.color = error ? "#ffaaaa" : "#d8c99e";
  };

  function initClient() {
    if (!window.supabase?.createClient) throw new Error("Не завантажилася бібліотека Supabase.");
    if (!window.ESSENSE_SUPABASE_URL || !window.ESSENSE_SUPABASE_PUBLISHABLE_KEY) {
      throw new Error("Перевір supabase-config.js: немає URL або Publishable key.");
    }
    db = window.supabase.createClient(
      window.ESSENSE_SUPABASE_URL,
      window.ESSENSE_SUPABASE_PUBLISHABLE_KEY
    );
  }

  async function verifyAdmin() {
    const { data: { session } } = await db.auth.getSession();
    if (!session) return false;
    const { data, error } = await db.rpc("is_essense_admin");
    if (error) throw new Error("Не вдалося перевірити права адміністратора: " + error.message);
    if (data !== true) {
      await db.auth.signOut();
      throw new Error("Цей акаунт не має прав адміністратора ESSENSE.");
    }
    return true;
  }

  function showAdmin(show) {
    loginView.hidden = show;
    adminView.hidden = !show;
  }

  async function loadProducts() {
    $("productList").innerHTML = '<p class="muted">Завантаження товарів…</p>';
    const { data, error } = await db.from("products").select("*").order("id", { ascending: true });
    if (error) throw error;
    products = data || [];
    $("totalCount").textContent = products.length;
    $("availableCount").textContent = products.filter(p => p.available).length;
    renderProducts();
  }

  function renderProducts() {
    const q = $("search").value.trim().toLowerCase();
    const filtered = products.filter(p => `${p.name || ""} ${p.brand || ""}`.toLowerCase().includes(q));
    if (!filtered.length) {
      $("productList").innerHTML = '<p class="muted">Товарів не знайдено.</p>';
      return;
    }
    $("productList").innerHTML = filtered.map(p => {
      let img = "";
      if (p.image) {
        if (/^https?:\/\//i.test(p.image)) img = p.image;
        else img = db.storage.from(window.ESSENSE_SUPABASE_BUCKET || "perfume-images").getPublicUrl(p.image).data.publicUrl;
      }
      return `<article class="product-row">
        <img src="${escapeHtml(img)}" alt="">
        <div><div class="product-name">${escapeHtml(p.name || "")}</div>
        <div class="product-meta">${escapeHtml(p.brand || "")} · ${Number(p.price || 0)} грн / 100 мл · 10 мл: ${Number(p.prices?.["10"] ?? 120)} грн · 5 мл: ${Number(p.prices?.["5"] ?? 70)} грн · 3 мл: ${Number(p.prices?.["3"] ?? 45)} грн · ${escapeHtml(p.volume || "")} · ${p.available ? "У наявності" : "Немає в наявності"}</div></div>
        <div class="row-actions">
          <button type="button" data-edit="${p.id}">Редагувати</button>
          <button type="button" data-toggle="${p.id}">${p.available ? "Приховати" : "Показати"}</button>
          <button type="button" class="danger" data-delete="${p.id}">Видалити</button>
        </div>
      </article>`;
    }).join("");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    }[ch]));
  }

  function resetForm() {
    $("productForm").reset();
    $("productId").value = "";
    $("old").value = "0";
    $("volume").value = "100 мл";
    $("price10").value = 120;
    $("price5").value = 70;
    $("price3").value = 45;
    $("color").value = "#888888";
    $("available").checked = true;
    $("currentImage").textContent = "Можна залишити порожнім, якщо фото вже є.";
    $("formTitle").textContent = "Додати аромат";
    $("saveBtn").textContent = "Зберегти товар";
    message("formMessage", "");
  }

  function editProduct(id) {
    const p = products.find(x => String(x.id) === String(id));
    if (!p) return;
    $("productId").value = p.id;
    $("name").value = p.name || "";
    $("brand").value = p.brand || "";
    $("price").value = p.price ?? 0;
    const prices = p.prices && typeof p.prices === "object" ? p.prices : {};
    $("price10").value = prices["10"] ?? 120;
    $("price5").value = prices["5"] ?? 70;
    $("price3").value = prices["3"] ?? 45;
    $("old").value = p.old ?? 0;
    $("category").value = p.category || "";
    $("volume").value = p.volume || "100 мл";
    $("tag").value = p.tag || "";
    $("color").value = /^#[0-9a-f]{6}$/i.test(p.color || "") ? p.color : "#888888";
    $("description").value = p.description || "";
    $("available").checked = !!p.available;
    $("currentImage").textContent = p.image ? `Поточне фото: ${p.image}` : "Фото ще не додано.";
    $("formTitle").textContent = "Редагувати аромат";
    $("saveBtn").textContent = "Зберегти зміни";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function uploadImage(file) {
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/-+/g, "-");
    const path = `images/${Date.now()}-${safeName || "perfume-image"}`;
    const { error } = await db.storage.from(window.ESSENSE_SUPABASE_BUCKET || "perfume-images")
      .upload(path, file, { cacheControl: "3600", upsert: false });
    if (error) throw error;
    return path;
  }

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    message("loginMessage", "Виконується вхід…");
    try {
      const { error } = await db.auth.signInWithPassword({
        email: $("email").value.trim(),
        password: $("password").value
      });
      if (error) throw error;
      const ok = await verifyAdmin();
      if (!ok) throw new Error("Не вдалося підтвердити вхід.");
      showAdmin(true);
      await loadProducts();
      await loadPromoCodes();
    } catch (err) {
      message("loginMessage", err.message || "Помилка входу.", true);
    }
  });

  $("logoutBtn").addEventListener("click", async () => {
    await db.auth.signOut();
    showAdmin(false);
    $("password").value = "";
    message("loginMessage", "Ти вийшов з адмін-панелі.");
  });

  $("productForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const save = $("saveBtn");
    save.disabled = true;
    message("formMessage", "Зберігаю товар…");
    try {
      const id = $("productId").value;
      const existing = products.find(p => String(p.id) === String(id));
      let image = existing?.image || "";
      const file = $("imageFile").files[0];
      if (file) image = await uploadImage(file);

      const payload = {
        name: $("name").value.trim(),
        brand: $("brand").value.trim(),
        price: Number($("price").value),
        prices: {
          "100": Number($("price").value),
          "10": Number($("price10").value || 0),
          "5": Number($("price5").value || 0),
          "3": Number($("price3").value || 0)
        },
        old: Number($("old").value || 0),
        category: $("category").value.trim(),
        tag: $("tag").value.trim(),
        color: $("color").value,
        image,
        volume: $("volume").value.trim(),
        description: $("description").value.trim(),
        available: $("available").checked,
        updated_at: new Date().toISOString()
      };
      let result;
      if (id) {
        result = await db.from("products").update(payload).eq("id", id);
      } else {
        // У поточній таблиці id — bigint primary key без автоматичного default.
        // Беремо наступний вільний ID, щоб новий товар коректно додавався.
        const { data: lastRows, error: idError } = await db
          .from("products")
          .select("id")
          .order("id", { ascending: false })
          .limit(1);
        if (idError) throw idError;
        payload.id = (lastRows && lastRows.length ? Number(lastRows[0].id) : 0) + 1;
        result = await db.from("products").insert(payload);
      }
      if (result.error) throw result.error;
      message("formMessage", "Товар успішно збережено.");
      resetForm();
      await loadProducts();
    } catch (err) {
      message("formMessage", err.message || "Не вдалося зберегти товар.", true);
    } finally {
      save.disabled = false;
    }
  });

  $("productList").addEventListener("click", async (e) => {
    const edit = e.target.closest("[data-edit]");
    const toggle = e.target.closest("[data-toggle]");
    const del = e.target.closest("[data-delete]");
    try {
      if (edit) editProduct(edit.dataset.edit);
      if (toggle) {
        const p = products.find(x => String(x.id) === toggle.dataset.toggle);
        const { error } = await db.from("products").update({ available: !p.available, updated_at: new Date().toISOString() }).eq("id", p.id);
        if (error) throw error;
        await loadProducts();
      }
      if (del) {
        const p = products.find(x => String(x.id) === del.dataset.delete);
        if (!confirm(`Видалити товар «${p.name}»?`)) return;
        const { error } = await db.from("products").delete().eq("id", p.id);
        if (error) throw error;
        await loadProducts();
        await loadPromoCodes();
      }
    } catch (err) {
      alert(err.message || "Сталася помилка.");
    }
  });

  $("refreshBtn").addEventListener("click", () => loadProducts().catch(e => alert(e.message)));
  $("resetBtn").addEventListener("click", resetForm);
  $("search").addEventListener("input", renderProducts);

  function promoMessage(text, error=false) { message("promoMessage", text, error); }
  function resetPromoForm() {
    $("promoForm").reset(); $("promoId").value=""; $("promoActive").checked=true;
    $("promoFormTitle").textContent="Створити промокод"; $("promoSaveBtn").textContent="Зберегти промокод"; promoMessage("");
  }
  async function loadPromoCodes() {
    const box=$("promoList"); if(!box) return;
    box.innerHTML='<p class="muted">Завантаження промокодів…</p>';
    const {data,error}=await db.from("promo_codes").select("*").order("created_at",{ascending:false});
    if(error) { box.innerHTML='<p class="muted">Не вдалося завантажити. Спочатку виконай SQL-налаштування з файлу PROMO-CODES-SETUP.sql.</p>'; return; }
    promoCodes=data||[];
    if(!promoCodes.length){box.innerHTML='<p class="muted">Промокодів поки немає. Створи перший вище.</p>';return;}
    box.innerHTML=promoCodes.map(p=>`<article class="promo-row"><div><div class="promo-code">${escapeHtml(p.code)}</div><div class="promo-meta">${p.discount_type==="percent"?`${p.discount_value}% знижки`:`${p.discount_value} грн знижки`} · Використано: ${p.uses_count||0}${p.usage_limit?` / ${p.usage_limit}`:" · Без ліміту"}<br>${p.starts_at?`З: ${new Date(p.starts_at).toLocaleString("uk-UA")}`:"Без дати початку"} · ${p.ends_at?`До: ${new Date(p.ends_at).toLocaleString("uk-UA")}`:"Без дати завершення"}</div><div class="promo-status">${p.is_active?"АКТИВНИЙ":"ВИМКНЕНИЙ"}</div></div><div class="promo-actions"><button type="button" data-promo-edit="${p.id}">Редагувати</button><button type="button" data-promo-toggle="${p.id}">${p.is_active?"Вимкнути":"Увімкнути"}</button><button type="button" class="danger" data-promo-delete="${p.id}">Видалити</button></div></article>`).join("");
  }
  $("promoForm")?.addEventListener("submit",async e=>{
    e.preventDefault(); const btn=$("promoSaveBtn"); btn.disabled=true; promoMessage("Зберігаю…");
    try {
      const id=$("promoId").value; const value=Number($("promoValue").value); const type=$("promoType").value;
      if(type==="percent"&&value>100) throw new Error("Відсоткова знижка не може перевищувати 100%.");
      const payload={code:$("promoCode").value.trim().toUpperCase(),discount_type:type,discount_value:value,starts_at:$("promoStarts").value?new Date($("promoStarts").value).toISOString():null,ends_at:$("promoEnds").value?new Date($("promoEnds").value).toISOString():null,usage_limit:$("promoLimit").value?Number($("promoLimit").value):null,is_active:$("promoActive").checked,updated_at:new Date().toISOString()};
      const result=id?await db.from("promo_codes").update(payload).eq("id",id):await db.from("promo_codes").insert(payload);
      if(result.error) throw result.error; promoMessage("Промокод збережено."); resetPromoForm(); await loadPromoCodes();
    } catch(err){promoMessage(err.message||"Не вдалося зберегти промокод.",true)} finally{btn.disabled=false}
  });
  $("promoList")?.addEventListener("click",async e=>{
    const edit=e.target.closest("[data-promo-edit]"),toggle=e.target.closest("[data-promo-toggle]"),del=e.target.closest("[data-promo-delete]");
    try{
      if(edit){const p=promoCodes.find(x=>String(x.id)===edit.dataset.promoEdit);if(!p)return;$("promoId").value=p.id;$("promoCode").value=p.code;$("promoType").value=p.discount_type;$("promoValue").value=p.discount_value;$("promoStarts").value=p.starts_at?new Date(p.starts_at).toISOString().slice(0,16):"";$("promoEnds").value=p.ends_at?new Date(p.ends_at).toISOString().slice(0,16):"";$("promoLimit").value=p.usage_limit||"";$("promoActive").checked=!!p.is_active;$("promoFormTitle").textContent="Редагувати промокод";$("promoSaveBtn").textContent="Зберегти зміни";window.scrollTo({top:0,behavior:"smooth"});}
      if(toggle){const p=promoCodes.find(x=>String(x.id)===toggle.dataset.promoToggle);const {error}=await db.from("promo_codes").update({is_active:!p.is_active,updated_at:new Date().toISOString()}).eq("id",p.id);if(error)throw error;await loadPromoCodes();}
      if(del){const p=promoCodes.find(x=>String(x.id)===del.dataset.promoDelete);if(!confirm(`Видалити промокод ${p.code}?`))return;const {error}=await db.from("promo_codes").delete().eq("id",p.id);if(error)throw error;await loadPromoCodes();}
    }catch(err){alert(err.message||"Помилка промокоду")}
  });
  $("promoResetBtn")?.addEventListener("click",resetPromoForm);
  $("promoRefreshBtn")?.addEventListener("click",()=>loadPromoCodes());
  document.querySelectorAll("[data-tab]").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===btn));["productsTab","promosTab"].forEach(id=>$(id).hidden=id!==btn.dataset.tab);if(btn.dataset.tab==="promosTab")loadPromoCodes();}));

  (async () => {
    try {
      initClient();
      if (await verifyAdmin()) {
        showAdmin(true);
        await loadProducts();
      }
    } catch (err) {
      showAdmin(false);
      message("loginMessage", err.message || "Увійди, щоб продовжити.", true);
    }
  })();
})();
