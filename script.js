// ===== نظام إدارة المراجع المتخصصة =====
// جامعة المنوفية - كلية الآداب - قسم المكتبات والمعلومات

// ===== البيانات التجريبية =====
const sampleReferences = [
    {
        id: "ref_001",
        title: "قاموس المصطلحات التقنية في علوم الحاسوب",
        author: "د. أحمد محمد علي",
        type: "قاموس",
        category: "علوم الحاسوب",
        description: "قاموس شامل يضم أكثر من 5000 مصطلح تقني في مجال علوم الحاسوب والبرمجة، مع شرح مفصل لكل مصطلح باللغة العربية والإنجليزية.",
        content: "يهدف هذا القاموس إلى توفير مرجع شامل للمصطلحات التقنية في علوم الحاسوب. يغطي القاموس مجالات متنوعة مثل البرمجة، قواعد البيانات، الشبكات، الذكاء الاصطناعي، وأمن المعلومات. كل مصطلح مرفق بتعريف دقيق وأمثلة عملية لتوضيح الاستخدام. القاموس مُنظم أبجدياً ويتضمن فهارس موضوعية لسهولة البحث والوصول للمعلومات.",
        tags: ["تكنولوجيا", "حاسوب", "برمجة", "مصطلحات"],
        contributor: "شهاب دعبس",
        dateAdded: "2024-01-15",
        isbn: "978-977-123-456-7",
        publisher: "دار النشر العلمي",
        publishYear: 2024
    },
    {
        id: "ref_002",
        title: "موسوعة الطب الحديث والعلاج الطبيعي",
        author: "د. فاطمة الزهراء حسن",
        type: "موسوعة",
        category: "الطب والصحة",
        description: "موسوعة طبية شاملة تغطي أحدث التطورات في الطب الحديث وطرق العلاج الطبيعي، مع التركيز على الطب الوقائي والعلاجات البديلة.",
        content: "تقدم هذه الموسوعة معلومات شاملة عن الطب الحديث وتطوراته، بدءاً من التشخيص المبكر للأمراض وصولاً إلى أحدث طرق العلاج. تتضمن الموسوعة أقساماً مخصصة للطب الوقائي، التغذية العلاجية، العلاج الطبيعي، والطب البديل. كما تحتوي على دليل شامل للأدوية الحديثة وتأثيراتها الجانبية، مع إرشادات للمرضى حول كيفية التعامل مع الأمراض المزمنة.",
        tags: ["طب", "صحة", "علاج", "وقاية"],
        contributor: "سماء الخشن",
        dateAdded: "2024-01-20",
        isbn: "978-977-234-567-8",
        publisher: "المؤسسة العربية للطب",
        publishYear: 2024
    },
    {
        id: "ref_003",
        title: "دليل الباحث في العلوم الاجتماعية",
        author: "د. محمد عبد الرحمن",
        type: "دليل",
        category: "العلوم الاجتماعية",
        description: "دليل عملي شامل للباحثين في العلوم الاجتماعية، يتضمن منهجيات البحث، أدوات جمع البيانات، وطرق التحليل الإحصائي.",
        content: "يوفر هذا الدليل إرشادات عملية للباحثين في مجال العلوم الاجتماعية، بدءاً من تحديد مشكلة البحث وصياغة الفرضيات، مروراً بتصميم البحث واختيار العينة، وانتهاءً بجمع البيانات وتحليلها. يتضمن الدليل شروحات مفصلة لأدوات البحث المختلفة مثل الاستبيانات، المقابلات، والملاحظة المنهجية. كما يقدم أمثلة عملية من بحوث سابقة ونماذج لتقارير البحث العلمي.",
        tags: ["بحث علمي", "منهجية", "إحصاء", "علوم اجتماعية"],
        contributor: "فاطمة شريف",
        dateAdded: "2024-01-25",
        isbn: "978-977-345-678-9",
        publisher: "دار البحوث الاجتماعية",
        publishYear: 2024
    }
];

// ===== مدير البيانات =====
class ReferenceManager {
    constructor() {
        this.storageKey = 'specialized_references';
        this.initializeData();
    }

    // تهيئة البيانات
    initializeData() {
        const existingData = localStorage.getItem(this.storageKey);
        if (!existingData) {
            this.saveReferences(sampleReferences);
        }
    }

    // حفظ المراجع
    saveReferences(references) {
        localStorage.setItem(this.storageKey, JSON.stringify(references));
    }

    // جلب جميع المراجع
    getAllReferences() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    // جلب مرجع بواسطة ID
    getReferenceById(id) {
        const references = this.getAllReferences();
        return references.find(ref => ref.id === id);
    }

    // إضافة مرجع جديد
    addReference(referenceData) {
        const references = this.getAllReferences();
        const newId = 'ref_' + Date.now().toString();
        
        const newReference = {
            id: newId,
            ...referenceData,
            dateAdded: new Date().toISOString().split('T')[0]
        };
references.push(newReference);
        this.saveReferences(references);
        return newReference;
    }

    // تحديث مرجع
    updateReference(id, updatedData) {
        const references = this.getAllReferences();
        const index = references.findIndex(ref => ref.id === id);
        
        if (index !== -1) {
            references[index] = { ...references[index], ...updatedData };
            this.saveReferences(references);
            return references[index];
        }
        return null;
    }

    // حذف مرجع
    deleteReference(id) {
        const references = this.getAllReferences();
        const filteredReferences = references.filter(ref => ref.id !== id);
        this.saveReferences(filteredReferences);
        return filteredReferences.length < references.length;
    }

    // البحث في المراجع
    searchReferences(query, filters = {}) {
        let references = this.getAllReferences();
        
        // البحث النصي
        if (query && query.trim()) {
            const searchTerm = query.toLowerCase().trim();
            references = references.filter(ref => 
                ref.title.toLowerCase().includes(searchTerm) ||
                ref.author.toLowerCase().includes(searchTerm) ||
                ref.description.toLowerCase().includes(searchTerm) ||
                ref.content.toLowerCase().includes(searchTerm) ||
                (ref.tags && ref.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
            );
        }

        // تطبيق الفلاتر
        if (filters.type && filters.type !== '') {
            references = references.filter(ref => ref.type === filters.type);
        }

        if (filters.category && filters.category !== '') {
            references = references.filter(ref => ref.category === filters.category);
        }

        if (filters.contributor && filters.contributor !== '') {
            references = references.filter(ref => ref.contributor === filters.contributor);
        }

        return references;
    }

    // جلب الإحصائيات
    getStatistics() {
        const references = this.getAllReferences();
        
        const stats = {
            total: references.length,
            byType: {},
            byCategory: {},
            byContributor: {},
            thisMonth: 0
        };

        const currentMonth = new Date().toISOString().slice(0, 7);

        references.forEach(ref => {
            stats.byType[ref.type] = (stats.byType[ref.type] || 0) + 1;
            stats.byCategory[ref.category] = (stats.byCategory[ref.category] || 0) + 1;
            stats.byContributor[ref.contributor] = (stats.byContributor[ref.contributor] || 0) + 1;
            
            if (ref.dateAdded && ref.dateAdded.slice(0, 7) === currentMonth) {
                stats.thisMonth++;
            }
        });

        return stats;
    }

    // جلب مساهمات عضو
    getContributionsByMember(memberName) {
        const references = this.getAllReferences();
        return references.filter(ref => ref.contributor === memberName)
                        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    }

    // جلب النشاط الأخير
    getRecentActivity(limit = 10) {
        const references = this.getAllReferences();
        return references
            .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
            .slice(0, limit)
            .map(ref => ({
                type: 'add',
                title: `تم إضافة مرجع جديد: ${ref.title}`,
                description: `بواسطة ${ref.contributor}`,
                date: ref.dateAdded,
                referenceId: ref.id
            }));
    }

    // تصدير البيانات
    exportData() {
        const references = this.getAllReferences();
        const dataStr = JSON.stringify(references, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `references_export_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }

    // استيراد البيانات
    importData(jsonData) {
        try {
            const importedReferences = JSON.parse(jsonData);
            if (Array.isArray(importedReferences)) {
                this.saveReferences(importedReferences);
                return true;
            }
        } catch (error) {
            console.error('خطأ في استيراد البيانات:', error);
        }
        return false;
    }

    // مسح جميع البيانات
    clearAllData() {
        localStorage.removeItem(this.storageKey);
        this.initializeData();
    }

    // إنشاء تقرير شامل
    generateReport() {
        const references = this.getAllReferences();
        const stats = this.getStatistics();
        
        let report = `تقرير مشروع صناعة المراجع المتخصصة\n`;
        report += `تاريخ التقرير: ${new Date().toLocaleDateString('ar-EG')}\n\n`;

        report += `الإحصائيات العامة:\n`;
        report += `- إجمالي المراجع: ${stats.total}\n`;
        report += `- المراجع المضافة هذا الشهر: ${stats.thisMonth}\n\n`;

        report += `التوزيع حسب النوع:\n`;
        Object.entries(stats.byType).forEach(([type, count]) => {
            report += `- ${type}: ${count}\n`;
        });

        report += `\nالتوزيع حسب المساهم:\n`;
        Object.entries(stats.byContributor).forEach(([contributor, count]) => {
            report += `- ${contributor}: ${count}\n`;
        });

        report += `\nقائمة المراجع:\n`;
        references.forEach((ref, index) => {
            report += `${index + 1}. ${ref.title}\n`;
            report += `   المؤلف: ${ref.author}\n`;
            report += `   النوع: ${ref.type}\n`;
            report += `   المساهم: ${ref.contributor}\n`;
            report += `   تاريخ الإضافة: ${ref.dateAdded}\n\n`;
        });

        return report;
    }
}

// إنشاء مثيل من مدير البيانات
const referenceManager = new ReferenceManager();

// ===== وظائف التنقل =====
function navigateTo(pageId) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // إظهار الصفحة المطلوبة
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // تحديث الروابط النشطة
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pageId}`) {
                link.classList.add('active');
            }
        });
        
        // تحديث المحتوى حسب الصفحة
        switch(pageId) {
            case 'home':
                updateHomePageStats();
                break;
            case 'browse-references':
                displayAllReferences();
                break;
            case 'team-dashboard':
                updateDashboard();
                break;
        }
        
        // التمرير إلى الأعلى
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // إغلاق القائمة في الموبايل
        const nav = document.getElementById('main-nav');
        if (nav) {
            nav.classList.remove('active');
        }
        const menuToggle = document.getElementById('mobile-menu-toggle');
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
    }
}

// ===== تهيئة الصفحة =====
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    updateHomePageStats();
    initBackgroundEffects();
    applyDarkModePreference();
    initAvatars();
});

// ===== avatar upload & persistence =====
let _currentEditMember = null;
function initAvatars() {
    // wire edit buttons
    document.querySelectorAll('.avatar-edit').forEach(btn => {
        btn.addEventListener('click', function(e) {
            _currentEditMember = this.dataset.member;
            const fileInput = document.getElementById('avatar-file');
            if (fileInput) fileInput.click();
        });
    });

    const fileInput = document.getElementById('avatar-file');
    if (fileInput) {
        fileInput.addEventListener('change', handleAvatarFileChange);
    }

    // load stored avatars
    loadAvatarsFromStorage();
}

function handleAvatarFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f || !_currentEditMember) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        const dataUrl = ev.target.result;
        // persist
        try { localStorage.setItem('avatar_' + _currentEditMember, dataUrl); } catch(err) { console.warn('Could not store avatar', err); }
        // apply to image
        const avatarEl = document.querySelector('.member-avatar[data-member="' + _currentEditMember + '"] img');
        if (avatarEl) avatarEl.src = dataUrl;
        showToast('تم تحديث صورة العضو', 'success');
        _currentEditMember = null;
    };
    reader.readAsDataURL(f);
    e.target.value = '';
}

function loadAvatarsFromStorage() {
    document.querySelectorAll('.member-avatar[data-member]').forEach(el => {
        const key = el.dataset.member;
        const stored = localStorage.getItem('avatar_' + key);
        if (stored) {
            const img = el.querySelector('img');
            if (img) img.src = stored;
        }
    });
}

function initializePage() {
    // تفعيل الصفحة الرئيسية
    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.classList.add('active');
    }
}
function setupEventListeners() {
    // روابط التنقل
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            navigateTo(pageId);
        });
    });
    
    // زر القائمة للموبايل
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('main-nav');
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
    
    // نموذج إضافة مرجع
    const addForm = document.getElementById('add-reference-form');
    if (addForm) {
        addForm.addEventListener('submit', handleAddReference);
    }
    
    // البحث والفلاتر
    setupSearchAndFilters();
}

// ===== الصفحة الرئيسية =====
function updateHomePageStats() {
    const stats = referenceManager.getStatistics();
    
    updateElementText('total-references', stats.total);
    updateElementText('total-dictionaries', stats.byType['قاموس'] || 0);
    updateElementText('total-encyclopedias', stats.byType['موسوعة'] || 0);
    updateElementText('total-guides', stats.byType['دليل'] || 0);
    
    updateElementText('shehab-contributions', stats.byContributor['شهاب دعبس'] || 0);
    updateElementText('samaa-contributions', stats.byContributor['سماء الخشن'] || 0);
    updateElementText('fatima-contributions', stats.byContributor['فاطمة شريف'] || 0);
}

// ===== إضافة مرجع =====
function handleAddReference(event) {
    event.preventDefault();
    
    showLoadingBar();
    
    const formData = new FormData(event.target);
    const referenceData = {
        title: formData.get('title'),
        author: formData.get('author'),
        type: formData.get('type'),
        category: formData.get('category'),
        contributor: formData.get('contributor'),
        description: formData.get('description'),
        content: formData.get('content'),
        tags: formData.get('tags') ? formData.get('tags').split(',').map(tag => tag.trim()) : [],
        isbn: formData.get('isbn'),
        publisher: formData.get('publisher'),
        publishYear: formData.get('publishYear') ? parseInt(formData.get('publishYear')) : null
    };
    
    try {
        const newReference = referenceManager.addReference(referenceData);
        showToast('تم حفظ المرجع بنجاح!', 'success');
        event.target.reset();
        
        setTimeout(() => {
            navigateTo('browse-references');
            hideLoadingBar();
        }, 1500);
        
    } catch (error) {
        showToast('حدث خطأ أثناء حفظ المرجع. يرجى المحاولة مرة أخرى.', 'error');
        console.error('خطأ في حفظ المرجع:', error);
        hideLoadingBar();
    }
}

// ===== تصفح المراجع =====
function displayAllReferences() {
    const references = referenceManager.getAllReferences();
    displayReferences(references);
}

function displayReferences(references) {
    const grid = document.getElementById('references-grid');
    const noResults = document.getElementById('no-results');
    const resultsCount = document.getElementById('results-count');
    
    if (!grid) return;
    
    if (resultsCount) {
        resultsCount.textContent = references.length;
    }
    
    if (references.length === 0) {
        grid.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    if (noResults) noResults.style.display = 'none';
    
    grid.innerHTML = references.map(ref => createReferenceCard(ref)).join('');
    
    // إضافة مستمعي الأحداث + staggered reveal
    grid.querySelectorAll('.reference-card').forEach((card, i) => {
        card.addEventListener('click', function() {
            const refId = this.dataset.refId;
            showReferenceModal(refId);
        });
        // prepare for reveal (will be toggled by lazy loader too)
        card.classList.add('will-reveal');
        setTimeout(() => card.classList.add('visible'), i * 70);
    });
}
function createReferenceCard(reference) {
    const shortDescription = reference.description.length > 150 
        ? reference.description.substring(0, 150) + '...' 
        : reference.description;
    
    const tagsHtml = reference.tags && reference.tags.length > 0
        ? `<div class="reference-tags">${reference.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}</div>`
        : '';
    
    return `
        <div class="reference-card" data-ref-id="${reference.id}">
            <div class="reference-type">${reference.type}</div>
            <h3>${reference.title}</h3>
            <div class="reference-author">${reference.author}</div>
            <div class="reference-category">${reference.category}</div>
            <div class="reference-description">${shortDescription}</div>
            ${tagsHtml}
            <div class="reference-meta">
                <span>بواسطة: ${reference.contributor}</span>
                <span>${formatDate(reference.dateAdded)}</span>
            </div>
        </div>
    `;
}

// ===== البحث والفلاتر =====
function setupSearchAndFilters() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const typeFilter = document.getElementById('type-filter');
    const categoryFilter = document.getElementById('category-filter');
    const contributorFilter = document.getElementById('contributor-filter');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const suggestionsEl = document.getElementById('search-suggestions');
    const importBtn = document.getElementById('import-btn');
    const importFile = document.getElementById('import-file');
    const saveFilterBtn = document.getElementById('save-filter');
    const loadFilterBtn = document.getElementById('load-filter');
    const presetsSelect = document.getElementById('filter-presets');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keydown', function(e) {
            // navigate suggestions
            if (!suggestionsEl) return;
            const items = Array.from(suggestionsEl.querySelectorAll('li'));
            const selected = suggestionsEl.querySelector('li[aria-selected="true"]');
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (selected) {
                    const next = selected.nextElementSibling || items[0];
                    if (selected) selected.removeAttribute('aria-selected');
                    if (next) next.setAttribute('aria-selected', 'true');
                } else if (items[0]) {
                    items[0].setAttribute('aria-selected', 'true');
                }
                return;
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (selected) {
                    const prev = selected.previousElementSibling || items[items.length - 1];
                    selected.removeAttribute('aria-selected');
                    if (prev) prev.setAttribute('aria-selected', 'true');
                } else if (items[items.length - 1]) {
                    items[items.length - 1].setAttribute('aria-selected', 'true');
                }
                return;
            }
            if (e.key === 'Enter') {
                const sel = suggestionsEl && suggestionsEl.querySelector('li[aria-selected="true"]');
                if (sel) {
                    e.preventDefault();
                    searchInput.value = sel.dataset.value || sel.textContent;
                    hideSuggestions();
                    performSearch();
                } else {
                    performSearch();
                }
            }
        });

        // debounce input for suggestions
        let deb = null;
        searchInput.addEventListener('input', function() {
            clearTimeout(deb);
            deb = setTimeout(() => {
                const q = this.value.trim();
                if (q.length < 2) { hideSuggestions(); return; }
                const suggestions = getSuggestions(q);
                renderSuggestions(suggestions, suggestionsEl, searchInput);
            }, 180);
        });
    }

    [typeFilter, categoryFilter, contributorFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', performSearch);
        }
    });

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }

    if (importBtn && importFile) {
        importBtn.addEventListener('click', () => importFile.click());
        importFile.addEventListener('change', handleImportFile);
    }

    if (saveFilterBtn) saveFilterBtn.addEventListener('click', saveFilterPreset);
    if (loadFilterBtn) loadFilterBtn.addEventListener('click', loadFilterPreset);
    if (presetsSelect) renderPresetList();

    // filters panel toggle
    const filtersToggle = document.getElementById('filters-toggle');
    const filtersPanel = document.getElementById('filters-panel');
    if (filtersToggle && filtersPanel) {
        filtersToggle.addEventListener('click', (e) => {
            const open = filtersPanel.hasAttribute('hidden');
            if (open) {
                filtersPanel.removeAttribute('hidden');
                filtersToggle.setAttribute('aria-expanded', 'true');
            } else {
                filtersPanel.setAttribute('hidden', '');
                filtersToggle.setAttribute('aria-expanded', 'false');
            }
            e.stopPropagation();
        });

        // close when clicking outside
        document.addEventListener('click', (ev) => {
            if (!filtersPanel.contains(ev.target) && ev.target !== filtersToggle) {
                filtersPanel.setAttribute('hidden', '');
                filtersToggle.setAttribute('aria-expanded', 'false');
            }
        });
        // close on Escape
        document.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape') {
                filtersPanel.setAttribute('hidden', '');
                filtersToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// --- Autocomplete helpers ---
function getSuggestions(query) {
    const q = query.toLowerCase();
    const refs = referenceManager.getAllReferences();
    const scores = refs.map(r => {
        let score = 0;
        if (r.title && r.title.toLowerCase().includes(q)) score += 5;
        if (r.author && r.author.toLowerCase().includes(q)) score += 3;
        if (r.tags && r.tags.some(t => t.toLowerCase().includes(q))) score += 2;
        if (r.description && r.description.toLowerCase().includes(q)) score += 1;
        return { ref: r, score };
    }).filter(x => x.score > 0).sort((a,b) => b.score - a.score);
    return scores.slice(0, 8).map(s => ({ id: s.ref.id, text: s.ref.title, value: s.ref.title }));
}

function renderSuggestions(suggestions, container, inputEl) {
    if (!container) return;
    container.innerHTML = '';
    if (!suggestions || suggestions.length === 0) { hideSuggestions(); return; }
    suggestions.forEach(s => {
        const li = document.createElement('li');
        li.textContent = s.text;
        li.dataset.value = s.value;
        li.setAttribute('role','option');
        li.addEventListener('click', () => {
            inputEl.value = s.value;
            hideSuggestions();
            performSearch();
        });
        container.appendChild(li);
    });
    container.classList.add('visible');
}

function hideSuggestions() {
    const container = document.getElementById('search-suggestions');
    if (container) { container.classList.remove('visible'); container.innerHTML = ''; }
}

// --- Import / Export / Presets ---
function handleImportFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        const text = ev.target.result;
        let ok = false;
        // try JSON first
        try {
            const parsed = JSON.parse(text);
            if (Array.isArray(parsed)) {
                referenceManager.saveReferences(parsed);
                ok = true;
            }
        } catch (_) {}
        if (!ok) {
            // try CSV
            try {
                const json = parseCSVtoJSON(text);
                if (json.length) {
                    referenceManager.saveReferences(json);
                    ok = true;
                }
            } catch (err) { console.error('CSV parse error', err); }
        }
        if (ok) {
            showToast('تم استيراد البيانات بنجاح', 'success');
            displayAllReferences();
            updateDashboard();
        } else {
            showToast('فشل استيراد الملف. تأكد من صيغة JSON أو CSV.', 'error');
        }
    };
    reader.readAsText(f, 'utf-8');
    e.target.value = '';
}

function parseCSVtoJSON(csvText) {
    const lines = csvText.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1);
    const out = rows.map(r => {
        const cols = r.split(',');
        const obj = {};
        headers.forEach((h, i) => { obj[h] = (cols[i] || '').trim(); });
        // convert tags comma-separated to array
        if (obj.tags) obj.tags = obj.tags.split(';').map(t => t.trim()).filter(Boolean);
        return obj;
    });
    return out;
}

function saveFilterPreset() {
    const presets = JSON.parse(localStorage.getItem('filter_presets') || '[]');
    const preset = {
        id: 'p_' + Date.now(),
        name: `قالب ${new Date().toLocaleString('ar-EG')}`,
        query: document.getElementById('search-input')?.value || '',
        type: document.getElementById('type-filter')?.value || '',
        category: document.getElementById('category-filter')?.value || '',
        contributor: document.getElementById('contributor-filter')?.value || ''
    };
    presets.push(preset);
    localStorage.setItem('filter_presets', JSON.stringify(presets));
    renderPresetList();
    showToast('تم حفظ قالب الفلاتر', 'success');
}

function loadFilterPreset() {
    const sel = document.getElementById('filter-presets');
    if (!sel) return;
    const id = sel.value;
    if (!id) return showToast('اختر قالباً للتحميل', 'warning');
    const presets = JSON.parse(localStorage.getItem('filter_presets') || '[]');
    const p = presets.find(x => x.id === id);
    if (!p) return showToast('القالب غير موجود', 'error');
    if (document.getElementById('search-input')) document.getElementById('search-input').value = p.query;
    if (document.getElementById('type-filter')) document.getElementById('type-filter').value = p.type;
    if (document.getElementById('category-filter')) document.getElementById('category-filter').value = p.category;
    if (document.getElementById('contributor-filter')) document.getElementById('contributor-filter').value = p.contributor;
    performSearch();
}

function renderPresetList() {
    const sel = document.getElementById('filter-presets');
    if (!sel) return;
    const presets = JSON.parse(localStorage.getItem('filter_presets') || '[]');
    sel.innerHTML = '<option value="">قوالب محفوظة</option>' + presets.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
}

function performSearch() {
    const query = document.getElementById('search-input')?.value || '';
    const filters = {
        type: document.getElementById('type-filter')?.value || '',
        category: document.getElementById('category-filter')?.value || '',
        contributor: document.getElementById('contributor-filter')?.value || ''
    };
    
    const results = referenceManager.searchReferences(query, filters);
    displayReferences(results);
}

function clearFilters() {
    const searchInput = document.getElementById('search-input');
    const typeFilter = document.getElementById('type-filter');
    const categoryFilter = document.getElementById('category-filter');
    const contributorFilter = document.getElementById('contributor-filter');
    
    if (searchInput) searchInput.value = '';
    if (typeFilter) typeFilter.value = '';
    if (categoryFilter) categoryFilter.value = '';
    if (contributorFilter) contributorFilter.value = '';
    
    displayAllReferences();
}

// ===== النافذة المنبثقة =====
function showReferenceModal(refId) {
    const reference = referenceManager.getReferenceById(refId);
    if (!reference) return;
    
    const modal = document.getElementById('reference-modal');
    const modalBody = document.getElementById('modal-body');
    
    if (!modal || !modalBody) return;
    
    const tagsHtml = reference.tags && reference.tags.length > 0
        ? reference.tags.map(tag => `<span class="tag">${tag}</span>`).join('')
        : 'لا توجد كلمات مفتاحية';
    
    const isbnBlock = reference.isbn ? `<div><strong style="color: var(--primary-color);">رقم ISBN:</strong><div>${reference.isbn}</div></div>` : '';
    const publisherBlock = reference.publisher ? `<div><strong style="color: var(--primary-color);">الناشر:</strong><div>${reference.publisher}</div></div>` : '';
    const yearBlock = reference.publishYear ? `<div><strong style="color: var(--primary-color);">سنة النشر:</strong><div>${reference.publishYear}</div></div>` : '';

    modalBody.innerHTML = `
        <div class="reference-detail">
            <div class="reference-type">${reference.type}</div>
            <h2>${reference.title}</h2>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1.5rem 0; padding: 1.5rem; background: #f5f5f5; border-radius: 8px;">
                <div>
                    <strong style="color: var(--primary-color);">المؤلف:</strong>
                    <div>${reference.author}</div>
                </div>
                <div>
                    <strong style="color: var(--primary-color);">التصنيف:</strong>
                    <div>${reference.category}</div>
                </div>
                <div>
                    <strong style="color: var(--primary-color);">المساهم:</strong>
                    <div>${reference.contributor}</div>
                </div>
                <div>
                    <strong style="color: var(--primary-color);">تاريخ الإضافة:</strong>
                    <div>${formatDate(reference.dateAdded)}</div>
                </div>
                ${isbnBlock}
                ${publisherBlock}
                ${yearBlock}
            </div>

            <div style="margin: 1.5rem 0;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">وصف المرجع</h3>
                <p style="line-height: 1.8;">${reference.description}</p>
            </div>

            <div style="margin: 1.5rem 0;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">المحتوى التفصيلي</h3>
                <div style="line-height: 1.8; white-space: pre-wrap;">${reference.content}</div>
            </div>

            <div style="margin: 1.5rem 0; padding-top: 1.5rem; border-top: 1px solid #e0e0e0;">
                <h3 style="color: var(--primary-color); margin-bottom: 1rem;">الكلمات المفتاحية</h3>
                <div>${tagsHtml}</div>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
                <button class="btn btn-secondary" onclick="closeModal()">إغلاق</button>
                <button class="btn btn-outline" onclick="printReference()">طباعة</button>
                <button class="btn btn-outline" onclick="shareReference('${reference.id}')">مشاركة</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('reference-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function printReference() {
    window.print();
}

function shareReference(refId) {
    const url = `${window.location.origin}${window.location.pathname}#reference-${refId}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'مرجع متخصص',
            text: 'اطلع على هذا المرجع المتخصص',
            url: url
        }).catch(console.error);
    } else {
        navigator.clipboard.writeText(url).then(() => {
            showToast('تم نسخ رابط المرجع إلى الحافظة', 'success');
        }).catch(() => {
            showToast('فشل نسخ الرابط', 'error');
        });
    }
}

// ===== لوحة التحكم =====
function updateDashboard() {
    const stats = referenceManager.getStatistics();
    
    updateElementText('dashboard-total-references', stats.total);
    updateElementText('dashboard-categories', Object.keys(stats.byCategory).length);
    updateElementText('dashboard-this-month', stats.thisMonth);
    
    updateTeamPerformance();
    updateRecentActivity();
}
function updateTeamPerformance() {
    const teamMembers = ['شهاب دعبس', 'سماء الخشن', 'فاطمة شريف'];
    
    teamMembers.forEach(member => {
        const contributions = referenceManager.getContributionsByMember(member);
        const memberKey = getMemberKey(member);
        
        updateElementText(`${memberKey}-total`, contributions.length);
        
        const lastContribution = contributions.length > 0 
            ? formatDate(contributions[0].dateAdded)
            : 'لا توجد مساهمات';
        updateElementText(`${memberKey}-last`, lastContribution);
        
        const contributionsList = document.getElementById(`${memberKey}-contributions-list`);
        if (contributionsList) {
            contributionsList.innerHTML = contributions.slice(0, 5).map(ref => `
                <div class="contribution-item">
                    <div class="contribution-title">${ref.title}</div>
                    <div class="contribution-date">${formatDate(ref.dateAdded)}</div>
                </div>
            `).join('') || '<div class="contribution-item">لا توجد مساهمات حتى الآن</div>';
        }
    });
}

function updateRecentActivity() {
    const activities = referenceManager.getRecentActivity(10);
    const activityList = document.getElementById('recent-activity-list');
    
    if (activityList) {
        if (activities.length === 0) {
            activityList.innerHTML = '<div class="activity-item">لا توجد أنشطة حديثة</div>';
            return;
        }
        
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                    </svg>
                </div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-description">${activity.description}</div>
                </div>
                <div class="activity-time">${formatDate(activity.date)}</div>
            </div>
        `).join('');
    }
}

// ===== وظائف الإجراءات =====
function exportData() {
    showLoadingBar();
    try {
        const refs = referenceManager.getAllReferences();
        // JSON download
        const jsonStr = JSON.stringify(refs, null, 2);
        const jsonBlob = new Blob([jsonStr], { type: 'application/json' });
        const baseName = `references_export_${new Date().toISOString().split('T')[0]}`;
        const jsonLink = document.createElement('a');
        jsonLink.href = URL.createObjectURL(jsonBlob);
        jsonLink.download = `${baseName}.json`;
        jsonLink.click();

        // CSV download (basic)
        if (refs.length) {
            const csv = jsonToCSV(refs);
            const csvBlob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
            const csvLink = document.createElement('a');
            csvLink.href = URL.createObjectURL(csvBlob);
            csvLink.download = `${baseName}.csv`;
            csvLink.click();
        }

        showToast('تم تصدير البيانات (JSON و CSV)', 'success');
    } catch (error) {
        showToast('حدث خطأ أثناء تصدير البيانات', 'error');
        console.error('خطأ في التصدير:', error);
    }
    hideLoadingBar();
}

function jsonToCSV(arr) {
    const keys = new Set();
    arr.forEach(o => Object.keys(o).forEach(k => keys.add(k)));
    const headers = Array.from(keys);
    const rows = [headers.join(',')];
    arr.forEach(o => {
        const row = headers.map(h => {
            let v = o[h] === undefined || o[h] === null ? '' : o[h];
            if (Array.isArray(v)) v = v.join(';');
            // escape quotes
            v = String(v).replace(/"/g, '""');
            if (v.includes(',') || v.includes('\n') || v.includes('"')) v = `"${v}"`;
            return v;
        }).join(',');
        rows.push(row);
    });
    return rows.join('\n');
}

function generateReport() {
    showLoadingBar();
    try {
        const report = referenceManager.generateReport();
        
        const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `تقرير_المراجع_${new Date().toISOString().split('T')[0]}.txt`;
        link.click();
        
        showToast('تم إنشاء التقرير بنجاح!', 'success');
    } catch (error) {
        showToast('حدث خطأ أثناء إنشاء التقرير', 'error');
        console.error('خطأ في إنشاء التقرير:', error);
    }
    hideLoadingBar();
}

// ===== وظائف مساعدة =====
function updateElementText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = text;
    }
}

function getMemberKey(memberName) {
    const memberKeys = {
        'شهاب دعبس': 'shehab',
        'سماء الخشن': 'samaa',
        'فاطمة شريف': 'fatima'
    };
    return memberKeys[memberName] || 'unknown';
}

function formatDate(dateString) {
    if (!dateString) return 'غير محدد';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
// ===== شريط التحميل =====
function showLoadingBar() {
    const loadingBar = document.getElementById('loading-bar');
    if (loadingBar) {
        loadingBar.classList.add('active');
    }
}

function hideLoadingBar() {
    const loadingBar = document.getElementById('loading-bar');
    if (loadingBar) {
        setTimeout(() => {
            loadingBar.classList.remove('active');
        }, 300);
    }
}

// ===== رسائل التنبيه =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
        warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-message">${message}</div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// ===== اختصارات لوحة المفاتيح =====
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 's':
                e.preventDefault();
                const addForm = document.getElementById('add-reference-form');
                if (addForm && document.getElementById('add-reference').classList.contains('active')) {
                    addForm.dispatchEvent(new Event('submit'));
                }
                break;
            case 'f':
                e.preventDefault();
                const searchInput = document.getElementById('search-input');
                if (searchInput && document.getElementById('browse-references').classList.contains('active')) {
                    searchInput.focus();
                }
                break;
        }
    }
    
    // إغلاق النافذة المنبثقة بزر Escape
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== إغلاق النافذة المنبثقة عند النقر خارجها =====
document.addEventListener('click', function(e) {
    const modal = document.getElementById('reference-modal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// ===== تحميل تدريجي للبطاقات =====
function lazyLoadCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reference-card, .feature-card, .team-member, .stat-card').forEach(card => {
        card.classList.add('will-reveal');
        observer.observe(card);
    });
}

// ===== خلفية متحركة (كانفاس) + تأثير بارالاكس للبطل =====
function initBackgroundEffects() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    initParticleCanvas();
    initHeroParallax();
}

function initParticleCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const particles = [];
    const count = Math.max(18, Math.floor((w * h) / 150000));

    function rand(min, max) { return Math.random() * (max - min) + min; }

    const types = ['book','globe','doc','magnifier'];
    for (let i = 0; i < count; i++) {
        particles.push({
            x: rand(0, w),
            y: rand(0, h),
            size: rand(Math.min(w,h) * 0.012, Math.min(w,h) * 0.035),
            vx: rand(-0.15, 0.15),
            vy: rand(-0.05, 0.18),
            alpha: rand(0.08, 0.22),
            type: types[Math.floor(rand(0, types.length))],
            rot: rand(0, Math.PI * 2),
            rotSpeed: rand(-0.003, 0.003)
        });
    }

    let mouse = { x: w / 2, y: h / 2 };
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });

    function draw() {
        ctx.clearRect(0, 0, w, h);
        // soft radial gradient overlay
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, 'rgba(26,35,126,0.03)');
        g.addColorStop(1, 'rgba(13,71,161,0.02)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        particles.forEach(p => {
            // subtle motion influenced by mouse
            const dx = (mouse.x - p.x) * 0.0006;
            const dy = (mouse.y - p.y) * 0.0006;
            p.vx += dx;
            p.vy += dy * 0.25;

            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.rotSpeed;

            if (p.x > w + 40) p.x = -40;
            if (p.x < -40) p.x = w + 40;
            if (p.y > h + 40) p.y = -40;
            if (p.y < -40) p.y = h + 40;

            // draw semantic icon
            drawIcon(ctx, p);
        });

        requestAnimationFrame(draw);
    }

    draw();
}

// Draw semantic icons for particles
function drawIcon(ctx, p) {
    ctx.save();
    ctx.globalAlpha = Math.max(0.04, Math.min(0.95, p.alpha));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    const s = p.size || 18;

    // colors tuned for clarity on white background
    const stroke = 'rgba(18,30,80,0.12)';
    const fill = 'rgba(13,71,161,0.06)';

    if (p.type === 'book') {
        // book: rounded rectangle + spine
        const w = s * 1.1, h = s * 0.7;
        roundRect(ctx, -w/2, -h/2, w, h, Math.max(2, s*0.12));
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = Math.max(1, s*0.06);
        ctx.strokeStyle = stroke;
        ctx.stroke();
        // spine
        ctx.beginPath(); ctx.moveTo(-w/2 + 3, -h/2); ctx.lineTo(-w/2 + 3, h/2); ctx.stroke();
    } else if (p.type === 'doc') {
        // document with folded corner
        const w = s * 0.9, h = s * 1.15;
        ctx.beginPath();
        ctx.rect(-w/2, -h/2, w, h);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = Math.max(1, s*0.06);
        ctx.strokeStyle = stroke;
        ctx.stroke();
        // folded corner
        ctx.beginPath(); ctx.moveTo(w/4, -h/2); ctx.lineTo(w/2, -h/2); ctx.lineTo(w/2, -h/2 + h/4); ctx.stroke();
    } else if (p.type === 'magnifier') {
        // magnifier: circle + handle
        const r = s * 0.45;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(255,255,255,0)';
        ctx.fill();
        ctx.lineWidth = Math.max(1, s*0.07);
        ctx.strokeStyle = stroke;
        ctx.stroke();
        // handle
        ctx.beginPath(); ctx.moveTo(r*0.6, r*0.6); ctx.lineTo(r*1.6, r*1.6); ctx.lineWidth = Math.max(1, s*0.08); ctx.stroke();
    } else if (p.type === 'globe') {
        // globe: circle with meridian/parallels
        const r = s * 0.5;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI*2); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = Math.max(1, s*0.06); ctx.strokeStyle = stroke; ctx.stroke();
        // meridians
        ctx.beginPath(); ctx.ellipse(0, 0, r*0.85, r*0.35, 0, 0, Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
    }

    ctx.restore();
}

function roundRect(ctx, x, y, width, height, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
}

function initHeroParallax() {
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');
    if (!hero || !heroBg) return;

    let rect = hero.getBoundingClientRect();
    window.addEventListener('resize', () => { rect = hero.getBoundingClientRect(); });

    hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        // transform hero background slightly for depth
        const tx = x * 12; const ty = y * -8;
        heroBg.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.02)`;
    });

    hero.addEventListener('mouseleave', () => {
        heroBg.style.transform = '';
    });

    // touch support: use touchmove for mobile
    hero.addEventListener('touchmove', (e) => {
        if (!e.touches || !e.touches[0]) return;
        const t = e.touches[0];
        const x = (t.clientX - rect.left) / rect.width - 0.5;
        const y = (t.clientY - rect.top) / rect.height - 0.5;
        const tx = x * 8; const ty = y * -6;
        heroBg.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.02)`;
    }, { passive: true });

    // subtle parallax on scroll for smaller devices
    window.addEventListener('scroll', () => {
        const sc = window.scrollY || window.pageYOffset;
        const offset = Math.min(40, sc * 0.06);
        heroBg.style.transform = `translate3d(0, ${-offset}px, 0) scale(1.01)`;
    }, { passive: true });
}

/* ===== وضع داكن (Dark Mode) ===== */
function applyDarkModePreference() {
    const stored = localStorage.getItem('darkMode');
    let useDark = false;
    if (stored !== null) {
        useDark = stored === 'true';
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        useDark = true;
    }
    if (useDark) document.body.classList.add('dark');
    updateDarkIcon();

    const btn = document.getElementById('dark-mode-toggle');
    if (btn) btn.addEventListener('click', toggleDarkMode);
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark ? 'true' : 'false');
    showToast(isDark ? 'تم تفعيل الوضع الداكن' : 'تم تعطيل الوضع الداكن', 'info');
    updateDarkIcon();
}

function updateDarkIcon() {
    const icon = document.getElementById('dark-mode-icon');
    if (!icon) return;
    if (document.body.classList.contains('dark')) {
        icon.innerHTML = '<path d="M12 3v2"></path><path d="M12 19v2"></path><path d="M4.2 4.2l1.4 1.4"></path><path d="M18.4 18.4l1.4 1.4"></path><path d="M1 12h2"></path><path d="M21 12h2"></path><path d="M4.2 19.8l1.4-1.4"></path><path d="M18.4 5.6l1.4-1.4"></path><circle cx="12" cy="12" r="4"></circle>';
    } else {
        icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
}

// تشغيل التحميل التدريجي عند تحميل الصفحة
window.addEventListener('load', lazyLoadCards);
// ===== تصدير للاستخدام العام =====
window.referenceManager = referenceManager;
window.navigateTo = navigateTo;
window.closeModal = closeModal;
window.printReference = printReference;
window.shareReference = shareReference;
window.exportData = exportData;
window.generateReport = generateReport;

console.log('✅ نظام إدارة المراجع المتخصصة - جاهز للاستخدام');
console.log('📚 جامعة المنوفية - كلية الآداب - قسم المكتبات والمعلومات');