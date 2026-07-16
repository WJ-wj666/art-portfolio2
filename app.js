/* ============================================================
   PORTFOLIO APP.JS — v2.0
   Robust persistence, polished management, stable gallery
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // STORAGE
  // ============================================================
  var STORAGE_KEY_WORKS = 'portfolio_works_v2';
  var STORAGE_KEY_SETTINGS = 'portfolio_settings_v2';
  var STORAGE_KEY_INITIALIZED = 'portfolio_initialized_v2';

  // ============================================================
  // CATEGORY DEFINITIONS
  // ============================================================
  var CATEGORIES = {
    'shop-home':       { label: '店铺首页' },
    'detail-page':     { label: '详情页' },
    'poster':          { label: '海报' },
    'main-image':      { label: '主图' },
    'product-retouch': { label: '产品精修' },
  };

  // ============================================================
  // DEFAULT PORTFOLIO DATA — generated with FIXED IDs
  // ============================================================
  var DEFAULT_WORKS = [
    // 店铺首页
    { id: 'w_shop_home_001', src: '0店铺首页/0店铺首页.PNG', title: '店铺首页', category: 'shop-home', desc: '店铺首页设计', imageData: null },
    // 详情页
    { id: 'w_detail_001', src: '1详情页/1.png', title: '详情页设计', category: 'detail-page', desc: '电商详情页', imageData: null },
    { id: 'w_detail_002', src: '1详情页/作品集.jpg', title: '作品集', category: 'detail-page', desc: '设计作品集', imageData: null },
    { id: 'w_detail_003', src: '1详情页/作品集1.jpg', title: '作品集1', category: 'detail-page', desc: '设计作品集', imageData: null },
    { id: 'w_detail_004', src: '1详情页/作品集3.jpg', title: '作品集3', category: 'detail-page', desc: '设计作品集', imageData: null },
    // 海报
    { id: 'w_poster_001', src: '2海报/3.8海报2.jpg', title: '3.8海报', category: 'poster', desc: '三八妇女节活动海报', imageData: null },
    { id: 'w_poster_002', src: '2海报/Canesten凯妮汀衣物除菌液.jpg', title: '凯妮汀衣物除菌液', category: 'poster', desc: '产品海报', imageData: null },
    { id: 'w_poster_003', src: '2海报/双旦礼遇季3.JPG', title: '双旦礼遇季', category: 'poster', desc: '圣诞元旦活动海报', imageData: null },
    { id: 'w_poster_004', src: '2海报/管道疏通剂.jpg', title: '管道疏通剂', category: 'poster', desc: '产品海报', imageData: null },
    { id: 'w_poster_005', src: '2海报/红印牙膏.jpg', title: '红印牙膏', category: 'poster', desc: '产品海报', imageData: null },
    // 主图
    { id: 'w_main_001', src: '3主图/DOKKAN酵素香槟金加强版180粒.jpg', title: 'DOKKAN酵素', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_002', src: '3主图/intima茵缇玛纯净女性护理液.JPG', title: 'intima茵缇玛', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_003', src: '3主图/佳思敏DHA三倍海藻鱼油.jpg', title: '佳思敏DHA', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_004', src: '3主图/斯维诗肠道益生菌胶囊.jpg', title: '斯维诗肠道益生菌', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_005', src: '3主图/新西兰红印天然牙膏.jpg', title: '新西兰红印天然牙膏', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_006', src: '3主图/澳佳宝叶黄素.jpg', title: '澳佳宝叶黄素', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_007', src: '3主图/澳佳宝氨糖软骨素.jpg', title: '澳佳宝氨糖软骨素', category: 'main-image', desc: '产品主图', imageData: null },
    { id: 'w_main_008', src: '3主图/维生素B族片.png', title: '维生素B族片', category: 'main-image', desc: '产品主图', imageData: null },
    // 产品精修
    { id: 'w_retouch_001', src: '产品精修/73e7f7cc6da3c439a1066c4ff46f9780.jpg', title: '产品精修 1', category: 'product-retouch', desc: '产品修图', imageData: null },
    { id: 'w_retouch_002', src: '产品精修/aa58e0a80db22daa3d593cde09a148ed.jpg', title: '产品精修 2', category: 'product-retouch', desc: '产品修图', imageData: null },
    { id: 'w_retouch_003', src: '产品精修/服装.jpg', title: '服装精修', category: 'product-retouch', desc: '服装产品修图', imageData: null },
    { id: 'w_retouch_004', src: '产品精修/止汗露.jpg', title: '止汗露精修', category: 'product-retouch', desc: '产品修图', imageData: null },
  ];

  var DEFAULT_SETTINGS = {
    siteTitle: '我的作品集',
    logoText: '你的名字',
    heroTitle: '视觉艺术作品集',
    heroSubtitle: '用图像讲述故事，用色彩表达情感',
    about1: '这里填写你的个人简介。描述你的艺术风格、创作理念、学习经历或获奖情况。',
    about2: '例如："我是一名视觉艺术家，擅长数字绘画与插画创作。"',
    email: 'your.email@example.com',
    instagram: '@你的账号',
    behance: 'behance.net/你的主页',
    wechat: 'WeChat ID',
  };

  // ============================================================
  // STATE
  // ============================================================
  var works = [];
  var settings = {};
  var currentIndex = 0;
  var filteredImages = [];
  var editingIndex = -1;
  var tempImageData = null;

  // ============================================================
  // UTILITY
  // ============================================================
  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function getCategoryLabel(cat) {
    return (CATEGORIES[cat] && CATEGORIES[cat].label) || cat;
  }

  // ============================================================
  // PERSISTENCE — ROBUST
  // ============================================================
  function loadWorks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY_WORKS);
      if (raw) {
        var parsed = JSON.parse(raw);
        // Validate: must be array, each item must have an 'id'
        if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(function (w) { return w.id && typeof w.id === 'string'; })) {
          works = parsed;
        } else {
          works = JSON.parse(JSON.stringify(DEFAULT_WORKS));
        }
      } else {
        // First time load
        works = JSON.parse(JSON.stringify(DEFAULT_WORKS));
        saveWorksSilent();
      }
    } catch (e) {
      console.error('Failed to load works:', e);
      works = JSON.parse(JSON.stringify(DEFAULT_WORKS));
    }
  }

  function saveWorksSilent() {
    try {
      localStorage.setItem(STORAGE_KEY_WORKS, JSON.stringify(works));
      return true;
    } catch (e) {
      if (e.name === 'QuotaExceededError' || e.code === 22) {
        showToast('存储空间不足，新上传图片可能无法保存。建议使用"导出配置文件"备份。', true);
      }
      return false;
    }
  }

  function loadSettings() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          settings = Object.assign({}, DEFAULT_SETTINGS, parsed);
        } else {
          settings = Object.assign({}, DEFAULT_SETTINGS);
        }
      } else {
        settings = Object.assign({}, DEFAULT_SETTINGS);
      }
    } catch (e) {
      settings = Object.assign({}, DEFAULT_SETTINGS);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) { /* settings are tiny, shouldn't fail */ }
  }

  // ============================================================
  // DOM REFERENCES
  // ============================================================
  var grid = document.getElementById('masonryGrid');
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightboxImage');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxDesc = document.getElementById('lightboxDesc');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  var yearSpan = document.getElementById('year');

  // Manage panel
  var managePanel = document.getElementById('managePanel');
  var manageBackdrop = document.getElementById('manageBackdrop');
  var manageClose = document.getElementById('manageClose');
  var openManageBtn = document.getElementById('openManage');
  var worksList = document.getElementById('worksList');
  var addWorkBtn = document.getElementById('addWorkBtn');
  var manageTabs = document.querySelectorAll('.manage-tab');
  var manageContents = document.querySelectorAll('.manage-tab-content');

  // Edit modal
  var editModal = document.getElementById('editModal');
  var editBackdrop = document.getElementById('editBackdrop');
  var editClose = document.getElementById('editClose');
  var editModalTitle = document.getElementById('editModalTitle');
  var editForm = document.getElementById('editForm');
  var editTitle = document.getElementById('editTitle');
  var editCategory = document.getElementById('editCategory');
  var editDesc = document.getElementById('editDesc');
  var editCancel = document.getElementById('editCancel');
  var imageUploadArea = document.getElementById('imageUploadArea');
  var imageFileInput = document.getElementById('imageFileInput');
  var imagePreview = document.getElementById('imagePreview');
  var uploadPlaceholder = document.getElementById('uploadPlaceholder');

  // Settings
  var settingSiteTitle = document.getElementById('settingSiteTitle');
  var settingLogoText = document.getElementById('settingLogoText');
  var settingHeroTitle = document.getElementById('settingHeroTitle');
  var settingHeroSubtitle = document.getElementById('settingHeroSubtitle');
  var settingAbout1 = document.getElementById('settingAbout1');
  var settingAbout2 = document.getElementById('settingAbout2');
  var settingEmail = document.getElementById('settingEmail');
  var settingInstagram = document.getElementById('settingInstagram');
  var settingBehance = document.getElementById('settingBehance');
  var settingWechat = document.getElementById('settingWechat');

  // Import/Export
  var exportBtn = document.getElementById('exportBtn');
  var importFileInput = document.getElementById('importFileInput');
  var resetBtn = document.getElementById('resetBtn');

  // Toast
  var toastEl = null;

  // ============================================================
  // RENDER GALLERY
  // ============================================================
  function renderGallery(animate) {
    grid.innerHTML = '';
    var itemsToShow = filteredImages;

    itemsToShow.forEach(function (img, index) {
      var item = document.createElement('div');
      item.className = 'masonry-item';
      item.dataset.category = img.category;
      item.dataset.globalIndex = works.indexOf(img);

      if (animate !== false) {
        item.style.animationDelay = (index * 0.05) + 's';
      }

      var imgEl = document.createElement('img');
      if (img.imageData) {
        imgEl.src = img.imageData;
      } else {
        imgEl.src = 'images/' + img.src;
      }
      imgEl.alt = img.title;
      imgEl.loading = 'lazy';
      imgEl.decoding = 'async';

      var overlay = document.createElement('div');
      overlay.className = 'masonry-overlay';
      overlay.innerHTML =
        '<div>' +
          '<div class="overlay-title">' + escapeHtml(img.title) + '</div>' +
          '<div class="overlay-category">' + escapeHtml(getCategoryLabel(img.category)) + '</div>' +
        '</div>';

      item.appendChild(imgEl);
      item.appendChild(overlay);

      // Store global index for lightbox
      item._globalIndex = works.indexOf(img);
      item.addEventListener('click', function () {
        openLightbox(works.indexOf(img));
      });
      grid.appendChild(item);
    });
  }

  // ============================================================
  // FILTERING
  // ============================================================
  function applyFilter(category) {
    if (category === 'all') {
      filteredImages = works.slice();
    } else {
      filteredImages = works.filter(function (w) { return w.category === category; });
    }
    renderGallery(true);
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  // ============================================================
  // LIGHTBOX
  // ============================================================
  function openLightbox(globalIndex) {
    currentIndex = globalIndex;
    updateLightbox();
    lightbox.hidden = false;
    void lightbox.offsetWidth;
    requestAnimationFrame(function () {
      lightbox.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    setTimeout(function () {
      lightbox.hidden = true;
      document.body.style.overflow = '';
    }, 300);
  }

  function updateLightbox() {
    var img = works[currentIndex];
    if (!img) return;
    if (img.imageData) {
      lightboxImage.src = img.imageData;
    } else {
      lightboxImage.src = 'images/' + img.src;
    }
    lightboxImage.alt = img.title;
    lightboxTitle.textContent = img.title;
    lightboxDesc.textContent = img.desc || '';
  }

  function navigateLightbox(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = works.length - 1;
    if (currentIndex >= works.length) currentIndex = 0;
    updateLightbox();
  }

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { navigateLightbox(-1); });
  lightbox.querySelector('.lightbox-next').addEventListener('click', function () { navigateLightbox(1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    switch (e.key) {
      case 'Escape': closeLightbox(); break;
      case 'ArrowLeft': navigateLightbox(-1); break;
      case 'ArrowRight': navigateLightbox(1); break;
    }
  });

  // ============================================================
  // MOBILE NAV
  // ============================================================
  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', function (e) {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ============================================================
  // SCROLL EFFECTS
  // ============================================================
  function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var links = document.querySelectorAll('.nav-link[href^="#"]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          links.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -60% 0px' });
    sections.forEach(function (sec) { observer.observe(sec); });
  }

  // ============================================================
  // MANAGEMENT PANEL
  // ============================================================
  openManageBtn.addEventListener('click', function (e) {
    e.preventDefault();
    openManagePanel();
  });
  manageClose.addEventListener('click', closeManagePanel);
  manageBackdrop.addEventListener('click', closeManagePanel);

  function openManagePanel() {
    renderWorksList();
    loadSettingsIntoForm();
    managePanel.hidden = false;
    void managePanel.offsetWidth;
    requestAnimationFrame(function () { managePanel.classList.add('open'); });
    document.body.style.overflow = 'hidden';
  }

  function closeManagePanel() {
    managePanel.classList.remove('open');
    setTimeout(function () {
      managePanel.hidden = true;
      document.body.style.overflow = '';
    }, 300);
  }

  // Tabs
  manageTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      manageTabs.forEach(function (t) { t.classList.remove('active'); });
      manageContents.forEach(function (c) { c.classList.remove('active'); });
      tab.classList.add('active');
      document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
    });
  });

  // ============================================================
  // WORKS LIST
  // ============================================================
  function renderWorksList() {
    worksList.innerHTML = '';

    if (works.length === 0) {
      worksList.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:3rem 0;font-size:0.9rem;">暂无作品，点击"添加作品"开始吧。</p>';
      return;
    }

    works.forEach(function (work, index) {
      var item = document.createElement('div');
      item.className = 'work-item';

      var thumb;
      if (work.imageData) {
        thumb = '<img class="work-thumb" src="' + work.imageData + '" alt="">';
      } else {
        thumb = '<div class="work-thumb-placeholder">🎨</div>';
      }

      var html =
        thumb +
        '<div class="work-info">' +
          '<div class="work-info-title">' + escapeHtml(work.title) + '</div>' +
          '<div class="work-info-meta">' + escapeHtml(getCategoryLabel(work.category)) + '</div>' +
          (work.desc ? '<div class="work-info-desc">' + escapeHtml(work.desc) + '</div>' : '') +
        '</div>' +
        '<div class="work-actions">' +
          '<button class="work-action-btn edit" data-index="' + index + '">编辑</button>' +
          '<button class="work-action-btn move-up" data-index="' + index + '" title="上移">↑</button>' +
          '<button class="work-action-btn move-down" data-index="' + index + '" title="下移">↓</button>' +
          '<button class="work-action-btn delete" data-index="' + index + '">删除</button>' +
        '</div>';

      item.innerHTML = html;
      worksList.appendChild(item);
    });

    // Bind events
    worksList.querySelectorAll('.work-action-btn.edit').forEach(function (btn) {
      btn.addEventListener('click', function () { openEditModal(parseInt(btn.dataset.index)); });
    });
    worksList.querySelectorAll('.work-action-btn.delete').forEach(function (btn) {
      btn.addEventListener('click', function () { deleteWork(parseInt(btn.dataset.index)); });
    });
    worksList.querySelectorAll('.work-action-btn.move-up').forEach(function (btn) {
      btn.addEventListener('click', function () { moveWork(parseInt(btn.dataset.index), -1); });
    });
    worksList.querySelectorAll('.work-action-btn.move-down').forEach(function (btn) {
      btn.addEventListener('click', function () { moveWork(parseInt(btn.dataset.index), 1); });
    });
  }

  function deleteWork(index) {
    if (!confirm('确定要删除 "' + works[index].title + '" 吗？')) return;
    works.splice(index, 1);
    saveWorksSilent();
    renderWorksList();
    applyFilter(document.querySelector('.filter-btn.active').dataset.filter);
    showToast('已删除作品');
  }

  function moveWork(index, direction) {
    var newIndex = index + direction;
    if (newIndex < 0 || newIndex >= works.length) return;
    var temp = works[index];
    works[index] = works[newIndex];
    works[newIndex] = temp;
    saveWorksSilent();
    renderWorksList();
    applyFilter(document.querySelector('.filter-btn.active').dataset.filter);
  }

  // ============================================================
  // ADD / EDIT WORK MODAL
  // ============================================================
  addWorkBtn.addEventListener('click', function () {
    editingIndex = -1;
    tempImageData = null;
    editModalTitle.textContent = '添加作品';
    editForm.reset();
    imagePreview.classList.remove('has-image');
    imagePreview.src = '';
    uploadPlaceholder.style.display = '';
    openEditModal(-1);
  });

  function openEditModal(index) {
    editingIndex = index;
    tempImageData = null;

    if (index >= 0) {
      editModalTitle.textContent = '编辑作品';
      var work = works[index];
      editTitle.value = work.title;
      editCategory.value = work.category;
      editDesc.value = work.desc || '';

      if (work.imageData) {
        tempImageData = work.imageData;
        imagePreview.src = work.imageData;
        imagePreview.classList.add('has-image');
        uploadPlaceholder.style.display = 'none';
      } else {
        imagePreview.classList.remove('has-image');
        imagePreview.src = '';
        uploadPlaceholder.style.display = '';
      }
    } else {
      editModalTitle.textContent = '添加作品';
      editForm.reset();
      imagePreview.classList.remove('has-image');
      imagePreview.src = '';
      uploadPlaceholder.style.display = '';
    }

    editModal.hidden = false;
    void editModal.offsetWidth;
    requestAnimationFrame(function () { editModal.classList.add('open'); });
  }

  editClose.addEventListener('click', closeEditModal);
  editBackdrop.addEventListener('click', closeEditModal);
  editCancel.addEventListener('click', closeEditModal);

  function closeEditModal() {
    editModal.classList.remove('open');
    setTimeout(function () { editModal.hidden = true; }, 300);
  }

  // Image upload
  imageUploadArea.addEventListener('click', function () { imageFileInput.click(); });

  imageUploadArea.addEventListener('dragover', function (e) {
    e.preventDefault();
    imageUploadArea.classList.add('drag-over');
  });
  imageUploadArea.addEventListener('dragleave', function () {
    imageUploadArea.classList.remove('drag-over');
  });
  imageUploadArea.addEventListener('drop', function (e) {
    e.preventDefault();
    imageUploadArea.classList.remove('drag-over');
    var file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) readFileAsBase64(file);
  });

  imageFileInput.addEventListener('change', function () {
    var file = imageFileInput.files[0];
    if (file) readFileAsBase64(file);
  });

  function readFileAsBase64(file) {
    // Adaptive compression: keep quality high, only compress when necessary
    var MAX_DIMENSION = 1920; // max width/height for display
    var TARGET_SIZE = 500000; // ~500KB target for JPEG

    var reader = new FileReader();
    reader.onload = function (e) {
      var dataUrl = e.target.result;

      // If already small enough, keep original
      if (dataUrl.length <= TARGET_SIZE) {
        tempImageData = dataUrl;
        imagePreview.src = dataUrl;
        imagePreview.classList.add('has-image');
        uploadPlaceholder.style.display = 'none';
        return;
      }

      // Compress using canvas
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');
        var w = img.width, h = img.height;

        // Scale down proportionally
        if (w > MAX_DIMENSION || h > MAX_DIMENSION) {
          if (w > h) {
            h = Math.round(h * MAX_DIMENSION / w);
            w = MAX_DIMENSION;
          } else {
            w = Math.round(w * MAX_DIMENSION / h);
            h = MAX_DIMENSION;
          }
        }
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(img, 0, 0, w, h);

        // Progressive quality reduction, starting from high quality
        var qualities = [0.92, 0.85, 0.75, 0.65, 0.55, 0.45];
        var compressed = dataUrl;
        for (var qi = 0; qi < qualities.length; qi++) {
          compressed = canvas.toDataURL('image/jpeg', qualities[qi]);
          if (compressed.length <= TARGET_SIZE * 2.5) break; // allow some headroom
        }

        tempImageData = compressed;
        imagePreview.src = compressed;
        imagePreview.classList.add('has-image');
        uploadPlaceholder.style.display = 'none';
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  // Form submit — THE CRITICAL SAVE
  editForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var title = editTitle.value.trim();
    if (!title) { alert('请输入作品名称'); return; }

    var workData = {
      title: title,
      category: editCategory.value,
      desc: editDesc.value.trim(),
      imageData: tempImageData,
    };

    if (editingIndex >= 0) {
      // Update existing — preserve the original ID
      works[editingIndex].title = workData.title;
      works[editingIndex].category = workData.category;
      works[editingIndex].desc = workData.desc;
      works[editingIndex].imageData = workData.imageData;
      works[editingIndex]._updatedAt = Date.now();
    } else {
      // Add new with a stable ID
      works.push({
        id: 'w_new_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        src: '',
        title: workData.title,
        category: workData.category,
        desc: workData.desc,
        imageData: workData.imageData,
        _createdAt: Date.now(),
      });
    }

    var saved = saveWorksSilent();
    if (!saved) {
      alert('保存失败！可能是浏览器存储空间已满。建议先导出配置文件备份，然后尝试删除一些不需要的作品。');
      return;
    }

    closeEditModal();

    // Re-render gallery immediately
    var activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    applyFilter(activeFilter);
    renderWorksList();
    showToast(editingIndex >= 0 ? '作品已更新 ✓' : '作品已添加 ✓');
  });

  // ============================================================
  // SETTINGS
  // ============================================================
  function loadSettingsIntoForm() {
    settingSiteTitle.value = settings.siteTitle || '';
    settingLogoText.value = settings.logoText || '';
    settingHeroTitle.value = settings.heroTitle || '';
    settingHeroSubtitle.value = settings.heroSubtitle || '';
    settingAbout1.value = settings.about1 || '';
    settingAbout2.value = settings.about2 || '';
    settingEmail.value = settings.email || '';
    settingInstagram.value = settings.instagram || '';
    settingBehance.value = settings.behance || '';
    settingWechat.value = settings.wechat || '';
  }

  function applySettingsToPage() {
    var logoTextEl = document.querySelector('.logo-text');
    if (logoTextEl) logoTextEl.textContent = settings.logoText || '你的名字';

    var heroTitleEl = document.querySelector('.hero-title');
    if (heroTitleEl) heroTitleEl.textContent = settings.heroTitle || '视觉艺术作品集';
    var heroSubEl = document.querySelector('.hero-subtitle');
    if (heroSubEl) heroSubEl.textContent = settings.heroSubtitle || '用图像讲述故事，用色彩表达情感';

    var aboutTexts = document.querySelectorAll('.about-text');
    if (aboutTexts[0]) aboutTexts[0].textContent = settings.about1 || '';
    if (aboutTexts[1]) aboutTexts[1].textContent = settings.about2 || '';

    var cards = document.querySelectorAll('.contact-card');
    if (cards[0]) {
      cards[0].href = 'mailto:' + (settings.email || '');
      var ev = cards[0].querySelector('.contact-value');
      if (ev) ev.textContent = settings.email || '';
    }
    if (cards[1]) {
      var iv = cards[1].querySelector('.contact-value');
      if (iv) iv.textContent = settings.instagram || '';
    }
    if (cards[2]) {
      var bv = cards[2].querySelector('.contact-value');
      if (bv) bv.textContent = settings.behance || '';
    }
    if (cards[3]) {
      var wv = cards[3].querySelector('.contact-value');
      if (wv) wv.textContent = settings.wechat || '';
    }

    var footerP = document.querySelector('.site-footer p');
    if (footerP) {
      var yr = new Date().getFullYear();
      footerP.innerHTML = '&copy; <span id="year">' + yr + '</span> ' + (settings.logoText || '你的名字') + '. All rights reserved.';
    }

    document.title = settings.siteTitle || '我的作品集';
  }

  // Settings save
  document.getElementById('saveSettingsBtn').addEventListener('click', saveSettingsFromForm);
  document.getElementById('cancelSettingsBtn').addEventListener('click', loadSettingsIntoForm);

  function saveSettingsFromForm() {
    settings.siteTitle = settingSiteTitle.value.trim() || '我的作品集';
    settings.logoText = settingLogoText.value.trim() || '你的名字';
    settings.heroTitle = settingHeroTitle.value.trim() || '视觉艺术作品集';
    settings.heroSubtitle = settingHeroSubtitle.value.trim() || '用图像讲述故事，用色彩表达情感';
    settings.about1 = settingAbout1.value.trim();
    settings.about2 = settingAbout2.value.trim();
    settings.email = settingEmail.value.trim();
    settings.instagram = settingInstagram.value.trim();
    settings.behance = settingBehance.value.trim();
    settings.wechat = settingWechat.value.trim();

    saveSettings();
    applySettingsToPage();
    showToast('设置已保存 ✓');
  }

  // ============================================================
  // IMPORT / EXPORT
  // ============================================================
  exportBtn.addEventListener('click', function () {
    var data = {
      version: 2,
      exportedAt: new Date().toISOString(),
      works: works,
      settings: settings,
    };
    var json = JSON.stringify(data, null, 2);
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = '作品集配置-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('配置已导出 ✓');
  });

  importFileInput.addEventListener('change', function () {
    var file = importFileInput.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        var data = JSON.parse(e.target.result);
        if (!data.works || !data.settings) {
          alert('文件格式不正确，请选择有效的配置文件。');
          return;
        }
        if (!confirm('导入将覆盖当前所有数据和设置，确定要继续吗？')) return;

        works = data.works;
        settings = data.settings;
        saveWorksSilent();
        saveSettings();
        applySettingsToPage();
        applyFilter('all');
        renderWorksList();
        loadSettingsIntoForm();
        showToast('配置已导入成功 ✓');
      } catch (err) {
        alert('文件解析失败：' + err.message);
      }
    };
    reader.readAsText(file);
    importFileInput.value = '';
  });

  resetBtn.addEventListener('click', function () {
    if (!confirm('确定要重置所有数据吗？\n\n建议先导出配置文件作为备份。')) return;
    if (!confirm('再次确认：真的要删除所有数据吗？此操作不可撤销。')) return;

    localStorage.removeItem(STORAGE_KEY_WORKS);
    localStorage.removeItem(STORAGE_KEY_SETTINGS);

    works = JSON.parse(JSON.stringify(DEFAULT_WORKS));
    settings = Object.assign({}, DEFAULT_SETTINGS);

    saveWorksSilent();
    saveSettings();
    applySettingsToPage();
    applyFilter('all');
    renderWorksList();
    loadSettingsIntoForm();
    showToast('已重置为默认数据');
  });

  // ============================================================
  // TOAST
  // ============================================================
  function showToast(message, isWarning) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'save-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.style.background = isWarning ? '#f59e0b' : 'var(--success)';
    toastEl.classList.add('show');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2500);
  }

  // ============================================================
  // INITIALIZATION
  // ============================================================
  yearSpan.textContent = new Date().getFullYear();

  // Load persisted data (with stable IDs — data survives refresh)
  loadWorks();
  loadSettings();

  // Apply settings to page
  applySettingsToPage();

  // Initial render
  filteredImages = works.slice();
  renderGallery(true);

  // Scroll effects
  initScrollReveal();
  initActiveNav();

})();
