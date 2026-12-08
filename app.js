const STORAGE_KEY = 'protender_state_v1';

const CATEGORIES = [
  { id: 'all', label: 'ყველა კატეგორია', icon: '🌐' },
  { id: 'networks', label: 'ქსელები და Wi-Fi', icon: '📡' },
  { id: 'office-it', label: 'საოფისე IT', icon: '💻' },
  { id: 'security', label: 'კამერები / უსაფრთხოება', icon: '📹' },
  { id: 'electrical', label: 'ელექტროობა', icon: '⚡' },
  { id: 'repair', label: 'ტექნიკის შეკეთება', icon: '🛠️' },
  { id: 'web-1c', label: 'ვები და 1C', icon: '⚙️' }
];

const INITIAL_JOBS = [
  {
    id: 101,
    type: 'tender',
    category: 'networks',
    title: '140 კვ.მ ოფისში სტრუქტურული ქსელის (24 წერტილი) და Wi-Fi Mesh-ის გაყვანა',
    desc: 'საჭიროა Cat6 კაბელირება, 24-პორტიანი Patch Panel-ის დაკროსვა, MikroTik მთავარი როუტერის კონფიგურაცია და 3 წერტილზე UniFi Wi-Fi წვდომის წერტილების მონტაჟი.',
    city: 'თბილისი',
    budget: 1650,
    escrow: true,
    videoTriage: true,
    author: 'შპს ალფა ლოჯისტიკი',
    createdAt: '2 საათის წინ',
    proposals: [
      {
        id: 'p1',
        specialist: 'დავით კაპანაძე (ვერიფიცირებული ინჟინერი)',
        isSquad: false,
        price: 1550,
        days: '3 დღე',
        note: 'მაქვს სრული პროფესიონალური ინსტრუმენტები და Fluke ქსელის ტესტერი. გავცემ 2-წლიან გარანტიას.'
      },
      {
        id: 'p2',
        specialist: 'NetForce Squad (ქსელის ინჟინერი + ელექტრიკოსი)',
        isSquad: true,
        price: 1620,
        days: '2 დღე',
        note: 'ვმუშაობთ 2-კაციანი გუნდით, დავასრულებთ 48 საათში ოფიციალური ინვოისით.'
      }
    ]
  },
  {
    id: 102,
    type: 'task',
    category: 'office-it',
    title: '6 საოფისე ლეპტოპზე Windows 11, Office 365 და ქსელური პრინტერის დაყენება',
    desc: 'ახალ თანამშრომლებზე საჭიროა ლიცენზირებული Windows-ის, MS Office-ის, კორპორატიული მეილებისა და საერთო ქსელური პრინტერის გამართვა.',
    city: 'თბილისი',
    budget: 180,
    escrow: true,
    videoTriage: false,
    author: 'ნინო გოგიჩაიშვილი',
    createdAt: '4 საათის წინ',
    proposals: [
      {
        id: 'p3',
        specialist: 'ლუკა მაისურაძე (IT Support)',
        isSquad: false,
        price: 170,
        days: 'დღესვე (3 საათში)',
        note: 'შემიძლია 1 საათში მოვიდე ადგილზე და სრულად გავმართო ექვსივე ლეპტოპი.'
      }
    ]
  },
  {
    id: 103,
    type: 'tender',
    category: 'security',
    title: 'საწყობის პერიმეტრზე 8 IP კამერის (4K) და NVR ჩამწერის მონტაჟი',
    desc: 'გარე პერიმეტრის კამერების მონტაჟი PoE სვიჩზე, მობილური აპლიკაციით დისტანციური წვდომის გამართვა და 30-დღიანი არქივის კონფიგურაცია.',
    city: 'ბათუმი',
    budget: 1200,
    escrow: true,
    videoTriage: true,
    author: 'შპს ბათუმი ტერმინალი',
    createdAt: 'გუშინ',
    proposals: []
  },
  {
    id: 104,
    type: 'task',
    category: 'web-1c',
    title: '1C ბუღალტერიის ბაზის გადატანა ახალ სერვერზე და სარეზერვო კოპირება',
    desc: 'საჭიროა არსებული 1C ბაზის უსაფრთხო მიგრაცია ახალ Windows Server-ზე და ავტომატური ყოველდღიური Backup-ის დაყენება Google Drive-ზე.',
    city: 'დისტანციური',
    budget: 250,
    escrow: true,
    videoTriage: true,
    author: 'შპს გრინ ფუდი',
    createdAt: '1 დღის წინ',
    proposals: []
  },
  {
    id: 105,
    type: 'tender',
    category: 'electrical',
    title: 'საოფისე ფართში UPS სისტემის და სასერვერო ოთახის დამიწების მოწყობა',
    desc: '3 kVA ონლაინ UPS-ის მიერთება ელექტრო ფარზე, ცალკე ავტომატების გამოყოფა სასერვერო კარადისთვის.',
    city: 'თბილისი',
    budget: 780,
    escrow: false,
    videoTriage: true,
    author: 'კლინიკა მედლაინი',
    createdAt: '2 დღის წინ',
    proposals: []
  },
  {
    id: 106,
    type: 'task',
    category: 'repair',
    title: '3 სისტემური ბლოკის გაწმენდა, თერმოპასტის შეცვლა და SSD-ზე გადატანა',
    desc: 'კომპიუტერები მუშაობს ნელა და ხმაურობს. საჭიროა მტვრისგან გაწმენდა, თერმოპასტის განახლება და სისტემის კლონირება ახალ SSD დისკებზე.',
    city: 'ქუთაისი',
    budget: 140,
    escrow: true,
    videoTriage: false,
    author: 'სარეკლამო სტუდია არტი',
    createdAt: '3 დღის წინ',
    proposals: []
  }
];

const app = {
  state: {
    theme: 'light',
    user: null,
    jobs: [],
    filters: {
      type: 'all',
      category: 'all',
      search: '',
      city: 'all',
      maxBudget: '',
      escrowOnly: false,
      videoOnly: false
    },
    wallet: {
      balance: 2850,
      escrowHeld: 1450,
      cards: [
        { id: 'c1', brand: 'VISA', last4: '4829', holder: 'GIORGI BERIDZE', expiry: '08/28' },
        { id: 'c2', brand: 'Mastercard', last4: '9104', holder: 'GIORGI BERIDZE', expiry: '11/27' }
      ],
      transactions: [
        { id: 't1', title: 'Escrow რეზერვაცია — ქსელის მონტაჟი', method: 'VISA •• 4829', amount: -1450, date: 'დღეს, 12:40' },
        { id: 't2', title: 'ბალანსის შევსება', method: 'Google Pay', amount: +2000, date: 'გუშინ, 18:15' }
      ]
    },
    escrowStep: 2,
    checkout: {
      title: '',
      amount: 0,
      method: 'card',
      onSuccess: null
    },
    pendingAction: null,
    videoTimerInterval: null,
    videoSecondsLeft: 180
  },

  init() {
    this.loadState();
    this.applyTheme(this.state.theme);
    this.renderAuthArea();
    this.renderCategories();
    this.renderJobs(true);
    this.renderDashboard();
    this.renderWallet();
  },

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed };
      } else {
        this.state.jobs = JSON.parse(JSON.stringify(INITIAL_JOBS));
      }
    } catch (e) {
      this.state.jobs = JSON.parse(JSON.stringify(INITIAL_JOBS));
    }
  },

  saveState() {
    try {
      const toSave = {
        theme: this.state.theme,
        user: this.state.user,
        jobs: this.state.jobs,
        wallet: this.state.wallet,
        escrowStep: this.state.escrowStep
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.warn('Storage save skipped:', e);
    }
  },

  resetDemoData() {
    localStorage.removeItem(STORAGE_KEY);
    this.state.jobs = JSON.parse(JSON.stringify(INITIAL_JOBS));
    this.state.escrowStep = 2;
    this.renderJobs(true);
    this.renderDashboard();
    this.showToast('დემო მონაცემები განახლდა საწყის მდგომარეობაზე');
  },

  /* ==================== თემა და ნავიგაცია ==================== */
  toggleTheme() {
    const next = this.state.theme === 'light' ? 'dark' : 'light';
    this.applyTheme(next);
    this.saveState();
  },

  applyTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  },

  switchView(viewName) {
    ['marketplace', 'dashboard', 'wallet'].forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.classList.toggle('hidden', v !== viewName);
    });

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'dashboard') this.renderDashboard();
    if (viewName === 'wallet') this.renderWallet();
  },

  /* ==================== ავტორიზაცია ==================== */
  handleProtectedAction(callback) {
    if (!this.state.user) {
      this.state.pendingAction = callback;
      this.openModal('modal-auth');
      this.showToast('გასაგრძელებლად გაიარეთ ავტორიზაცია');
      return;
    }
    callback();
  },

  renderAuthArea() {
    const container = document.getElementById('auth-area');
    if (!container) return;

    if (!this.state.user) {
      container.innerHTML = `
        <button onclick="app.openModal('modal-auth')" class="px-3.5 py-2 rounded-xl border border-custom surface-muted hover:opacity-90 text-xs sm:text-sm font-bold transition">
          შესვლა
        </button>
      `;
      return;
    }

    const roleLabel = this.state.user.role === 'client' ? 'დამკვეთი' : 'სპეციალისტი';
    container.innerHTML = `
      <div class="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-xl surface-muted border border-custom">
        <div class="text-right hidden sm:block">
          <div class="text-xs font-extrabold leading-tight">${this.state.user.name}</div>
          <div class="text-[10px] text-blue-500 font-bold">${roleLabel}</div>
        </div>
        <button onclick="app.logout()" title="გასვლა" class="px-2 py-1 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 text-xs font-bold">
          გასვლა
        </button>
      </div>
    `;
  },

  switchAuthTab(tab) {
    const isLogin = tab === 'login';
    document.getElementById('login-form').classList.toggle('hidden', !isLogin);
    document.getElementById('register-form').classList.toggle('hidden', isLogin);

    const loginBtn = document.getElementById('auth-tab-login');
    const regBtn = document.getElementById('auth-tab-register');
    loginBtn.className = `flex-1 pb-2 text-sm font-bold border-b-2 ${isLogin ? 'border-blue-600 text-blue-600' : 'border-transparent text-muted'}`;
    regBtn.className = `flex-1 pb-2 text-sm font-bold border-b-2 ${!isLogin ? 'border-blue-600 text-blue-600' : 'border-transparent text-muted'}`;
  },

  demoLogin(role) {
    const user =
      role === 'client'
        ? { name: 'გიორგი ბერიძე', company: 'შპს ალფა ლოჯისტიკი', email: 'giorgi@alpha.ge', role: 'client' }
        : { name: 'დავით კაპანაძე', company: 'NetForce IT', email: 'davit@netforce.ge', role: 'specialist' };

    this.completeAuth(user);
  },

  handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    this.completeAuth({
      name: email.split('@')[0] || 'მომხმარებელი',
      company: 'შპს სტანდარტი',
      email,
      role: 'client'
    });
  },

  handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const role = document.getElementById('reg-role').value;
    const company = document.getElementById('reg-company').value.trim();
    const email = document.getElementById('reg-email').value.trim();

    this.completeAuth({ name, company, email, role });
  },

  socialLogin(provider) {
    this.completeAuth({
      name: `გიორგი (${provider})`,
      company: 'ProTender მომხმარებელი',
      email: `user@${provider.toLowerCase()}.com`,
      role: 'client'
    });
  },

  completeAuth(user) {
    this.state.user = user;
    this.saveState();
    this.renderAuthArea();
    this.closeModal('modal-auth');
    this.showToast(`მოგესალმებით, ${user.name}!`);

    if (typeof this.state.pendingAction === 'function') {
      const fn = this.state.pendingAction;
      this.state.pendingAction = null;
      fn();
    }
  },

  logout() {
    this.state.user = null;
    this.saveState();
    this.renderAuthArea();
    this.showToast('თქვენ გამოხვედით სისტემიდან');
  },

  /* ==================== მარკეტპლეისი და ფილტრაცია ==================== */
  renderCategories() {
    const container = document.getElementById('category-pills');
    if (!container) return;

    container.innerHTML = CATEGORIES.map(
      (cat) => `
      <button onclick="app.setCategoryFilter('${cat.id}')"
        class="category-pill ${this.state.filters.category === cat.id ? 'active' : ''} px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5">
        <span>${cat.icon}</span>
        <span>${cat.label}</span>
      </button>
    `
    ).join('');
  },

  setTypeFilter(type) {
    this.state.filters.type = type;
    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });
    this.renderJobs(true);
  },

  setCategoryFilter(categoryId) {
    this.state.filters.category = categoryId;
    this.renderCategories();
    this.renderJobs(true);
  },

  applyFilters() {
    this.state.filters.search = document.getElementById('search-input').value.toLowerCase().trim();
    this.state.filters.city = document.getElementById('filter-city').value;
    this.state.filters.maxBudget = document.getElementById('filter-budget').value;
    this.state.filters.escrowOnly = document.getElementById('filter-escrow').checked;
    this.state.filters.videoOnly = document.getElementById('filter-video').checked;
    this.renderJobs(false);
  },

  resetFilters() {
    this.state.filters = {
      type: 'all',
      category: 'all',
      search: '',
      city: 'all',
      maxBudget: '',
      escrowOnly: false,
      videoOnly: false
    };
    document.getElementById('search-input').value = '';
    document.getElementById('filter-city').value = 'all';
    document.getElementById('filter-budget').value = '';
    document.getElementById('filter-escrow').checked = false;
    document.getElementById('filter-video').checked = false;

    this.setTypeFilter('all');
    this.renderCategories();
  },

  renderJobs(withSkeleton = false) {
    const grid = document.getElementById('jobs-grid');
    const countEl = document.getElementById('jobs-count');
    if (!grid) return;

    if (withSkeleton) {
      grid.innerHTML = Array(4)
        .fill(0)
        .map(
          () => `
        <div class="surface-card rounded-2xl p-5 border border-custom space-y-3">
          <div class="skeleton h-4 w-28"></div>
          <div class="skeleton h-6 w-full"></div>
          <div class="skeleton h-12 w-full"></div>
          <div class="skeleton h-8 w-1/2"></div>
        </div>
      `
        )
        .join('');

      setTimeout(() => this.renderJobs(false), 180);
      return;
    }

    const { type, category, search, city, maxBudget, escrowOnly, videoOnly } = this.state.filters;

    const filtered = this.state.jobs.filter((job) => {
      if (type !== 'all' && job.type !== type) return false;
      if (category !== 'all' && job.category !== category) return false;
      if (city !== 'all' && job.city !== city) return false;
      if (maxBudget && job.budget > Number(maxBudget)) return false;
      if (escrowOnly && !job.escrow) return false;
      if (videoOnly && !job.videoTriage) return false;
      if (search && !`${job.title} ${job.desc}`.toLowerCase().includes(search)) return false;
      return true;
    });

    if (countEl) countEl.textContent = filtered.length;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full surface-card rounded-2xl p-10 text-center border border-custom">
          <div class="text-3xl mb-2">🔍</div>
          <h3 class="font-bold text-base">მითითებული ფილტრებით განცხადება ვერ მოიძებნა</h3>
          <p class="text-xs text-muted mt-1">სცადეთ ფილტრების გასუფთავება ან ახალი განცხადების დამატება</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((job) => {
        const isTender = job.type === 'tender';
        const badgeClass = isTender
          ? 'bg-indigo-500/15 text-indigo-500'
          : 'bg-amber-500/15 text-amber-600';
        const badgeLabel = isTender ? '📋 B2B ტენდერი' : '⚡ სწრაფი დავალება';

        return `
        <article onclick="app.openJobDetail(${job.id})" class="surface-card rounded-2xl p-5 border border-custom hover:border-blue-500/60 transition cursor-pointer flex flex-col justify-between group">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${badgeClass}">${badgeLabel}</span>
              <span class="text-xs text-muted">${job.city} • ${job.createdAt}</span>
            </div>

            <h3 class="font-extrabold text-base group-hover:text-blue-600 transition line-clamp-2 mb-2">
              ${job.title}
            </h3>
            <p class="text-xs text-muted line-clamp-2 mb-4">${job.desc}</p>
          </div>

          <div>
            <div class="flex flex-wrap gap-1.5 mb-3">
              ${job.escrow ? '<span class="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 text-[11px] font-bold">🛡️ Escrow</span>' : ''}
              ${job.videoTriage ? '<span class="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-500 text-[11px] font-bold">📹 ვიდეო-დიაგნოსტიკა</span>' : ''}
              <span class="px-2 py-0.5 rounded-md surface-muted text-muted text-[11px] font-semibold">💬 ${job.proposals.length} შეთავაზება</span>
            </div>

            <div class="pt-3 border-t border-custom flex items-center justify-between">
              <span class="text-xs text-muted font-medium truncate max-w-[150px]">${job.author}</span>
              <span class="text-lg font-extrabold text-blue-600">${job.budget.toLocaleString()} ₾</span>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  },

  /* ==================== AI ტენდერ-კონსტრუქტორი და დამატება ==================== */
  generateAITender() {
    const prompt = document.getElementById('ai-prompt').value.trim();
    if (!prompt) {
      this.showToast('ჩაწერეთ მოკლე აღწერა AI გენერაციისთვის');
      return;
    }

    document.getElementById('post-type').value = 'tender';
    document.getElementById('post-title').value = `${prompt} — სრული ტექნიკური გამართვა`;
    document.getElementById('post-budget').value = 1350;
    document.getElementById('post-desc').value =
      `ტექნიკური დავალება (AI გენერირებული):\n` +
      `1. ობიექტის წინასწარი აუდიტი და ქსელური/ტექნიკური წერტილების დაგეგმვა (${prompt}).\n` +
      `2. საჭირო მასალების სპეციფიკაცია: Cat6 UTP კაბელი, RJ45 კონექტორები, საკომუნიკაციო კარადა და სამონტაჟო აქსესუარები.\n` +
      `3. სამონტაჟო სამუშაოები, მოწყობილობების კონფიგურაცია და სიჩქარის/სტაბილურობის ტესტირება.\n` +
      `4. მიღება-ჩაბარების აქტისა და სქემის გადაცემა დამკვეთისთვის (მინიმუმ 1 წლიანი საგარანტიო მხარდაჭერა).`;

    this.showToast('✨ AI-მ ტექნიკური დავალება და სავარაუდო ბიუჯეტი შეადგინა!');
  },

  submitNewJob(e) {
    e.preventDefault();
    const newJob = {
      id: Date.now(),
      type: document.getElementById('post-type').value,
      category: document.getElementById('post-category').value,
      city: document.getElementById('post-city').value,
      title: document.getElementById('post-title').value.trim(),
      budget: Number(document.getElementById('post-budget').value),
      desc: document.getElementById('post-desc').value.trim(),
      escrow: document.getElementById('post-escrow').checked,
      videoTriage: document.getElementById('post-video').checked,
      author: this.state.user ? this.state.user.company || this.state.user.name : 'დამკვეთი',
      createdAt: 'ახლახანს',
      proposals: []
    };

    this.state.jobs.unshift(newJob);
    this.saveState();
    this.closeModal('modal-post');
    this.renderJobs(false);
    this.showToast('განცხადება წარმატებით გამოქვეყნდა!');
  },

  /* ==================== განცხადების დეტალები და შეთავაზებები ==================== */
  openJobDetail(jobId) {
    const job = this.state.jobs.find((j) => j.id === jobId);
    if (!job) return;

    const container = document.getElementById('detail-content');
    container.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 mb-2">
        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${job.type === 'tender' ? 'bg-indigo-500/15 text-indigo-500' : 'bg-amber-500/15 text-amber-600'}">
          ${job.type === 'tender' ? '📋 B2B ტენდერი' : '⚡ სწრაფი დავალება'}
        </span>
        <span class="text-xs text-muted">${job.city} • დამკვეთი: <b>${job.author}</b></span>
      </div>

      <h2 class="text-xl font-extrabold mb-2">${job.title}</h2>
      <p class="text-sm text-muted whitespace-pre-line mb-4">${job.desc}</p>

      <div class="p-4 rounded-xl surface-muted border border-custom flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div class="text-xs text-muted">სავარაუდო ბიუჯეტი</div>
          <div class="text-2xl font-extrabold text-blue-600">${job.budget.toLocaleString()} ₾</div>
        </div>
        <div class="flex flex-wrap gap-2">
          ${
            job.videoTriage
              ? `<button onclick="app.startVideoTriage('${job.title.slice(0, 28)}...')" class="px-3.5 py-2 rounded-xl bg-blue-600/15 text-blue-600 hover:bg-blue-600/25 text-xs font-extrabold transition">
                  📹 3-წთ ვიდეო-დიაგნოსტიკა (15 ₾)
                </button>`
              : ''
          }
          <button onclick="app.handleProtectedAction(() => app.openCheckout('${job.title.replace(/'/g, '')}', ${job.budget}))" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition">
            🛡️ Escrow-ით დაკვეთა
          </button>
        </div>
      </div>

      <!-- შემოსული შეთავაზებები -->
      <h3 class="font-extrabold text-base mb-3">შემოსული შეთავაზებები (${job.proposals.length})</h3>
      <div class="space-y-2.5 mb-5">
        ${
          job.proposals.length === 0
            ? '<p class="text-xs text-muted p-3 rounded-xl surface-muted">ჯერ შეთავაზებები არ არის. იყავით პირველი!</p>'
            : job.proposals
                .map(
                  (p) => `
            <div class="p-3.5 rounded-xl surface-muted border border-custom flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-bold text-sm">${p.specialist}</span>
                  ${p.isSquad ? '<span class="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-500 text-[10px] font-extrabold">👥 Squad გუნდი</span>' : ''}
                </div>
                <p class="text-xs text-muted mt-1">${p.note}</p>
                <div class="text-[11px] font-semibold text-blue-500 mt-1">ვადა: ${p.days}</div>
              </div>
              <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                <span class="text-lg font-extrabold text-emerald-500">${p.price} ₾</span>
                <button onclick="app.handleProtectedAction(() => app.openCheckout('${p.specialist} — ${job.title.slice(0, 25)}', ${p.price}))" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold">
                  არჩევა და გადახდა
                </button>
              </div>
            </div>
          `
                )
                .join('')
        }
      </div>

      <!-- ახალი შეთავაზების გაგზავნის ფორმა -->
      <form onsubmit="app.submitProposal(event, ${job.id})" class="p-4 rounded-xl border border-custom space-y-3">
        <div class="font-extrabold text-sm">გააგზავნეთ თქვენი შეთავაზება (Bid)</div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input id="bid-price" required type="number" placeholder="თქვენი ფასი (₾)" class="input-field px-3 py-2 rounded-xl text-sm" />
          <input id="bid-days" required type="text" placeholder="ვადა (მაგ: 2 დღე)" class="input-field px-3 py-2 rounded-xl text-sm" />
          <label class="flex items-center gap-2 text-xs font-bold px-2">
            <input id="bid-squad" type="checkbox" class="w-4 h-4 rounded text-purple-600" />
            <span>👥 Squad გუნდით</span>
          </label>
        </div>
        <input id="bid-note" required type="text" placeholder="მოკლე კომენტარი გამოცდილებასა და გარანტიაზე..." class="input-field w-full px-3 py-2 rounded-xl text-sm" />
        <button type="submit" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold">
          შეთავაზების გაგზავნა
        </button>
      </form>
    `;

    this.openModal('modal-detail');
  },

  submitProposal(e, jobId) {
    e.preventDefault();
    this.handleProtectedAction(() => {
      const job = this.state.jobs.find((j) => j.id === jobId);
      if (!job) return;

      job.proposals.push({
        id: 'p_' + Date.now(),
        specialist: `${this.state.user.name} (ვერიფიცირებული)`,
        isSquad: document.getElementById('bid-squad').checked,
        price: Number(document.getElementById('bid-price').value),
        days: document.getElementById('bid-days').value.trim(),
        note: document.getElementById('bid-note').value.trim()
      });

      this.saveState();
      this.openJobDetail(jobId);
      this.renderJobs(false);
      this.showToast('თქვენი შეთავაზება წარმატებით გაიგზავნა!');
    });
  },

  /* ==================== კაბინეტი & 4-ეტაპიანი ESCROW ტრეკერი ==================== */
  renderDashboard() {
    const tracker = document.getElementById('escrow-tracker-container');
    if (tracker) {
      const steps = [
        { step: 1, title: 'თანხა დარეზერვებულია', desc: 'დამკვეთმა ჩარიცხა 1,450 ₾ Escrow ანგარიშზე' },
        { step: 2, title: 'სამუშაო მიმდინარეობს', desc: 'ინჟინერი მუშაობს ობიექტზე გეგმის მიხედვით' },
        { step: 3, title: 'ფოტო / ტესტის აქტი', desc: 'ატვირთულია ქსელის სიჩქარის ტესტი და ფოტოები' },
        { step: 4, title: 'დადასტურებულია', desc: 'თანხა გადაირიცხა სპეციალისტის ანგარიშზე' }
      ];

      tracker.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-4">
          ${steps
            .map((s) => {
              const done = this.state.escrowStep >= s.step;
              return `
              <div class="p-3.5 rounded-xl border ${done ? 'border-emerald-500 bg-emerald-500/10' : 'border-custom surface-muted'}">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-xs font-extrabold ${done ? 'text-emerald-500' : 'text-muted'}">ეტაპი ${s.step}</span>
                  <span>${done ? '✅' : '⏳'}</span>
                </div>
                <div class="font-bold text-sm">${s.title}</div>
                <p class="text-[11px] text-muted mt-1">${s.desc}</p>
              </div>
            `;
            })
            .join('')}
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="app.advanceEscrowStep()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">
            ${this.state.escrowStep < 4 ? 'შემდეგ ეტაპზე გადაყვანა →' : '✓ კონტრაქტი დასრულებულია'}
          </button>
          <button onclick="app.resetEscrowStep()" class="px-3 py-2 rounded-xl surface-muted border border-custom text-xs font-bold">
            სიმულაციის თავიდან დაწყება
          </button>
        </div>
      `;
    }

    const myJobs = document.getElementById('my-jobs-list');
    if (myJobs) {
      myJobs.innerHTML = this.state.jobs
        .slice(0, 3)
        .map(
          (j) => `
        <div onclick="app.openJobDetail(${j.id})" class="p-3 rounded-xl surface-muted border border-custom hover:border-blue-500 cursor-pointer flex items-center justify-between gap-2">
          <div>
            <div class="font-bold text-xs sm:text-sm line-clamp-1">${j.title}</div>
            <div class="text-[11px] text-muted">${j.city} • ${j.proposals.length} შეთავაზება</div>
          </div>
          <span class="font-extrabold text-sm text-blue-600 whitespace-nowrap">${j.budget} ₾</span>
        </div>
      `
        )
        .join('');
    }

    const myBids = document.getElementById('my-proposals-list');
    if (myBids) {
      const allBids = this.state.jobs.flatMap((j) => j.proposals.map((p) => ({ ...p, jobTitle: j.title })));
      myBids.innerHTML = allBids
        .map(
          (b) => `
        <div class="p-3 rounded-xl surface-muted border border-custom flex items-center justify-between gap-2">
          <div>
            <div class="font-bold text-xs line-clamp-1">${b.jobTitle}</div>
            <div class="text-[11px] text-muted">${b.specialist} • ${b.days}</div>
          </div>
          <span class="font-extrabold text-sm text-emerald-500">${b.price} ₾</span>
        </div>
      `
        )
        .join('');
    }
  },

  advanceEscrowStep() {
    if (this.state.escrowStep < 4) {
      this.state.escrowStep += 1;
      if (this.state.escrowStep === 4) {
        this.state.wallet.escrowHeld = 0;
        this.showToast('🎉 სამუშაო დადასტურდა! 1,450 ₾ გადაირიცხა შემსრულებელთან.');
      } else {
        this.showToast(`Escrow სტატუსი განახლდა: ეტაპი ${this.state.escrowStep}`);
      }
      this.saveState();
      this.renderDashboard();
      this.renderWallet();
    }
  },

  resetEscrowStep() {
    this.state.escrowStep = 1;
    this.state.wallet.escrowHeld = 1450;
    this.saveState();
    this.renderDashboard();
    this.renderWallet();
  },

  /* ==================== საფულე, 3D ბარათი და მულტი-გადახდები ==================== */
  renderWallet() {
    const balEl = document.getElementById('wallet-balance');
    const escEl = document.getElementById('wallet-escrow-held');
    if (balEl) balEl.textContent = `${this.state.wallet.balance.toLocaleString()}.00 ₾`;
    if (escEl) escEl.textContent = `${this.state.wallet.escrowHeld.toLocaleString()}.00 ₾`;

    const cardsList = document.getElementById('saved-cards-list');
    if (cardsList) {
      cardsList.innerHTML = this.state.wallet.cards
        .map(
          (c) => `
        <div class="p-3 rounded-xl surface-muted border border-custom flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="px-2 py-1 rounded bg-blue-600 text-white text-[10px] font-extrabold">${c.brand}</span>
            <div>
              <div class="font-mono text-sm font-bold">•••• •••• •••• ${c.last4}</div>
              <div class="text-[11px] text-muted">ვადა: ${c.expiry}</div>
            </div>
          </div>
          <button onclick="app.removeCard('${c.id}')" class="text-xs text-red-500 hover:underline font-semibold">წაშლა</button>
        </div>
      `
        )
        .join('');
    }

    const txList = document.getElementById('transactions-list');
    if (txList) {
      txList.innerHTML = this.state.wallet.transactions
        .map(
          (t) => `
        <div class="p-3 rounded-xl surface-muted border border-custom flex items-center justify-between gap-2">
          <div>
            <div class="font-bold text-xs">${t.title}</div>
            <div class="text-[11px] text-muted">${t.method} • ${t.date}</div>
          </div>
          <span class="font-extrabold text-xs ${t.amount > 0 ? 'text-emerald-500' : 'text-main'}">
            ${t.amount > 0 ? '+' : ''}${t.amount} ₾
          </span>
        </div>
      `
        )
        .join('');
    }
  },

  handleCardInput() {
    const numInput = document.getElementById('new-card-number');
    const holderInput = document.getElementById('new-card-holder');
    const expInput = document.getElementById('new-card-expiry');
    const cvvInput = document.getElementById('new-card-cvv');

    let digits = numInput.value.replace(/\D/g, '').slice(0, 16);
    numInput.value = digits.replace(/(.{4})/g, '$1 ').trim();

    let expDigits = expInput.value.replace(/\D/g, '').slice(0, 4);
    if (expDigits.length >= 3) {
      expInput.value = `${expDigits.slice(0, 2)}/${expDigits.slice(2)}`;
    } else {
      expInput.value = expDigits;
    }

    const cardObj = document.getElementById('virtual-card');
    const brandLabel = document.getElementById('card-brand-label');
    cardObj.classList.remove('brand-visa', 'brand-mc', 'brand-amex');

    if (digits.startsWith('5')) {
      cardObj.classList.add('brand-mc');
      brandLabel.textContent = 'MASTERCARD';
    } else if (digits.startsWith('3')) {
      cardObj.classList.add('brand-amex');
      brandLabel.textContent = 'AMEX';
    } else {
      cardObj.classList.add('brand-visa');
      brandLabel.textContent = 'VISA';
    }

    document.getElementById('card-preview-number').textContent = numInput.value || '•••• •••• •••• ••••';
    document.getElementById('card-preview-holder').textContent = holderInput.value.toUpperCase() || 'GIORGI BERIDZE';
    document.getElementById('card-preview-expiry').textContent = expInput.value || 'MM/YY';
    document.getElementById('card-preview-cvv').textContent = cvvInput.value ? '•'.repeat(cvvInput.value.length) : '•••';
  },

  flipCard(isBack) {
    const cardObj = document.getElementById('virtual-card');
    if (cardObj) cardObj.classList.toggle('is-flipped', isBack);
  },

  saveNewCard(e) {
    e.preventDefault();
    const rawNum = document.getElementById('new-card-number').value.replace(/\s/g, '');
    if (rawNum.length < 12) {
      this.showToast('შეიყვანეთ ბარათის სრული ნომერი');
      return;
    }

    const brand = rawNum.startsWith('5') ? 'Mastercard' : rawNum.startsWith('3') ? 'AMEX' : 'VISA';
    this.state.wallet.cards.unshift({
      id: 'c_' + Date.now(),
      brand,
      last4: rawNum.slice(-4),
      holder: document.getElementById('new-card-holder').value.toUpperCase(),
      expiry: document.getElementById('new-card-expiry').value
    });

    e.target.reset();
    this.handleCardInput();
    this.saveState();
    this.renderWallet();
    this.showToast(`ახალი ${brand} ბარათი წარმატებით დაემატა!`);
  },

  removeCard(cardId) {
    this.state.wallet.cards = this.state.wallet.cards.filter((c) => c.id !== cardId);
    this.saveState();
    this.renderWallet();
    this.showToast('ბარათი წაიშალა');
  },

  /* ==================== მულტი-მეთოდური Checkout ==================== */
  openCheckout(title, amount, onSuccess = null) {
    this.state.checkout = { title, amount, method: 'card', onSuccess };
    document.getElementById('checkout-title').textContent = title;
    document.getElementById('checkout-amount').textContent = `${amount.toLocaleString()}.00 ₾`;
    this.selectCheckoutMethod('card');
    this.openModal('modal-checkout');
  },

  selectCheckoutMethod(method) {
    this.state.checkout.method = method;
    document.querySelectorAll('.checkout-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.method === method);
    });

    const body = document.getElementById('checkout-body');
    const amount = this.state.checkout.amount;

    if (method === 'card') {
      const options = this.state.wallet.cards
        .map((c) => `<option value="${c.brand} •• ${c.last4}">${c.brand} •••• ${c.last4} (${c.expiry})</option>`)
        .join('');

      body.innerHTML = `
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-muted mb-1">აირჩიეთ შენახული ბარათი</label>
            <select id="checkout-selected-card" class="input-field w-full px-3.5 py-2.5 rounded-xl text-sm">
              ${options}
            </select>
          </div>
          <button onclick="app.switchView('wallet'); app.closeModal('modal-checkout');" class="text-xs text-blue-600 font-bold hover:underline">
            + ახალი ბარათის დამატება საფულეში
          </button>
          <button onclick="app.processPayment('საბანკო ბარათი')" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm transition">
            გადახდა ${amount} ₾
          </button>
        </div>
      `;
    } else if (method === 'gpay') {
      body.innerHTML = `
        <div class="p-4 rounded-xl surface-muted border border-custom text-center space-y-3">
          <div class="text-sm font-bold">სწრაფი გადახდა Google Pay-ით</div>
          <p class="text-xs text-muted">ბარათის მონაცემები დაცულია Google-ის ტოკენიზაციით</p>
          <button onclick="app.processPayment('Google Pay')" class="w-full py-3 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-sm flex items-center justify-center gap-2 transition">
            <span class="text-base">G</span> <span>Pay • ${amount} ₾</span>
          </button>
        </div>
      `;
    } else if (method === 'applepay') {
      body.innerHTML = `
        <div class="p-4 rounded-xl surface-muted border border-custom text-center space-y-3">
          <div class="text-sm font-bold">Apple Pay Express Checkout</div>
          <p class="text-xs text-muted">დაადასტურეთ ტრანზაქცია Face ID-ით ან Touch ID-ით</p>
          <button onclick="app.processPayment('Apple Pay')" class="w-full py-3 rounded-xl bg-black hover:bg-slate-900 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition">
            <span class="text-base"></span> <span>Pay • ${amount} ₾</span>
          </button>
        </div>
      `;
    } else if (method === 'iban') {
      const invoiceCode = `INV-${Math.floor(100000 + Math.random() * 900000)}`;
      body.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="p-3 rounded-xl surface-muted border border-custom space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-muted">მიმღები:</span>
              <span class="font-bold">შპს პროტენდერ ჯორჯია (ს/კ 405482910)</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-muted">საქართველოს ბანკი:</span>
              <button onclick="app.copyText('GE29BG0000000162458900')" class="font-mono font-bold text-blue-600 hover:underline">
                GE29BG0000000162458900 📋
              </button>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-muted">თიბისი ბანკი:</span>
              <button onclick="app.copyText('GE84TB7721936080100005')" class="font-mono font-bold text-blue-600 hover:underline">
                GE84TB7721936080100005 📋
              </button>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-muted">დანიშნულება:</span>
              <span class="font-mono font-extrabold text-emerald-500">${invoiceCode}</span>
            </div>
          </div>
          <button onclick="app.processPayment('IBAN გადარიცხვა (${invoiceCode})')" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm transition">
            ✓ გადარიცხულია — ქვითრის დადასტურება
          </button>
        </div>
      `;
    }
  },

  processPayment(methodLabel) {
    const { title, amount, onSuccess } = this.state.checkout;

    if (title.includes('შევსება')) {
      this.state.wallet.balance += amount;
      this.state.wallet.transactions.unshift({
        id: 'tx_' + Date.now(),
        title,
        method: methodLabel,
        amount: +amount,
        date: 'ახლახანს'
      });
    } else {
      this.state.wallet.escrowHeld += amount;
      this.state.wallet.transactions.unshift({
        id: 'tx_' + Date.now(),
        title: `Escrow: ${title}`,
        method: methodLabel,
        amount: -amount,
        date: 'ახლახანს'
      });
    }

    this.saveState();
    this.renderWallet();
    this.closeModal('modal-checkout');
    this.closeModal('modal-detail');
    this.showToast(`✅ გადახდა (${amount} ₾) წარმატებით შესრულდა — ${methodLabel}`);

    if (typeof onSuccess === 'function') onSuccess();
  },

  copyText(text) {
    navigator.clipboard?.writeText(text);
    this.showToast(`ანგარიშის ნომერი დაკოპირდა: ${text}`);
  },

  /* ==================== SOS და 3-წუთიანი Live ვიდეო-დიაგნოსტიკა ==================== */
  dispatchSOS() {
    this.handleProtectedAction(() => {
      const issue = document.getElementById('sos-issue').value;
      const address = document.getElementById('sos-address').value;
      const statusBox = document.getElementById('sos-status-box');

      statusBox.classList.remove('hidden');
      statusBox.textContent = `📡 მოიძებნა ინჟინერი გიორგი მ. (2.1 კმ-ში). მისამართი: ${address}`;

      setTimeout(() => {
        this.closeModal('modal-sos');
        this.openCheckout(`SOS გამოძახება: ${issue}`, 90);
      }, 900);
    });
  },

  startVideoTriage(title) {
    this.handleProtectedAction(() => {
      this.closeModal('modal-detail');
      this.state.videoSecondsLeft = 180;
      this.updateVideoTimerUI();
      this.openModal('modal-video');

      clearInterval(this.state.videoTimerInterval);
      this.state.videoTimerInterval = setInterval(() => {
        this.state.videoSecondsLeft -= 1;
        this.updateVideoTimerUI();
        if (this.state.videoSecondsLeft <= 0) {
          this.endVideoTriage();
        }
      }, 1000);
    });
  },

  updateVideoTimerUI() {
    const mins = String(Math.floor(this.state.videoSecondsLeft / 60)).padStart(2, '0');
    const secs = String(this.state.videoSecondsLeft % 60).padStart(2, '0');
    const el = document.getElementById('video-timer');
    if (el) el.textContent = `${mins}:${secs}`;
  },

  toggleVideoControl(type) {
    const btn = document.getElementById(type === 'mic' ? 'video-mic-btn' : 'video-cam-btn');
    if (!btn) return;
    const isMuted = btn.classList.toggle('opacity-50');
    this.showToast(
      type === 'mic'
        ? isMuted
          ? 'მიკროფონი გაითიშა'
          : 'მიკროფონი ჩაირთო'
        : isMuted
          ? 'კამერა გაითიშა'
          : 'კამერა ჩაირთო'
    );
  },

  endVideoTriage() {
    clearInterval(this.state.videoTimerInterval);
    this.closeModal('modal-video');
    this.showToast('ვიდეო-დიაგნოსტიკა დასრულდა. 15 ₾ ჩაითვლება ძირითად შეკვეთაში.');
  },

  /* ==================== მოდალებისა და Toast-ის მართვა ==================== */
  openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  },

  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  },

  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-item rounded-xl overflow-hidden';
    toast.innerHTML = `
      <div class="px-4 py-3 text-xs font-bold text-main">${message}</div>
      <div class="toast-progress"></div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3300);
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());