const EVENTS_DATA = [
    { id: 'e1', title: 'Zapin Foundation Workshop', date: '18 Jan 2027', venue: 'Studio Seni BJ', category: 'workshop', status: 'upcoming', desc: 'Guided Zapin and Joget training for newcomers led by senior choreographers.', detail: 'Open to all UNISEL students. Comfortable attire recommended. Participants receive verified HEP e-Merit points.' },
    { id: 'e2', title: 'Campus Theater Auditions', date: '25 Jan 2027', venue: 'Auditorium FCVAC', category: 'performance', status: 'upcoming', desc: 'Open casting for actors, backstage crew, lighting technicians, and scriptwriters.', detail: 'Prepare a short 2-minute monologue or portfolio walkthrough. Beginners are warmly welcome.' },
    { id: 'e3', title: 'Malam Gala Citra Seni 2027', date: '14 Feb 2027', venue: 'Dewan Canselor UNISEL', category: 'performance', status: 'upcoming', desc: 'Our flagship annual cultural showcase uniting dance, dikir barat, and drama.', detail: 'Doors open at 7:30 PM. Dress code: Modern Traditional / Formal Gold & Black.' },
    { id: 'e4', title: 'Acoustic & Heritage Night', date: '12 Nov 2026', venue: 'Dataran HEP', category: 'past', status: 'past', desc: 'An intimate evening of acoustic music, spoken word poetry, and kompang.', detail: 'Successfully completed with over 250 student attendees across both campuses.' }
];

const GALLERY_DATA = [
    { id: 'g1', title: 'Zapin Heritage Showcase', sub: 'Dance Division • Dewan Canselor', symbol: '&#10022;', grad: 'from-charcoal to-[#3A2E0D]' },
    { id: 'g2', title: 'Campus Theater Production', sub: 'Theater Division • Auditorium FCVAC', symbol: '&#9733;', grad: 'from-[#2A220B] to-charcoal' },
    { id: 'g3', title: 'Acoustic & Dikir Barat Night', sub: 'Music Division • Dataran HEP', symbol: '&#9835;', grad: 'from-charcoal to-[#453408]' }
];

const FAQ_DATA = [
    { q: 'Do I need prior experience in dance, theater, or music to join?', a: 'Not at all! Beginners are warmly welcomed. We run guided foundation workshops every semester.' },
    { q: 'Can UNISEL Shah Alam students join Citra Seni UNISEL?', a: 'Yes! Students from the Shah Alam campus are welcome to join as long as they are willing to commute to the Bestari Jaya (BJ) campus for scheduled rehearsals and activities.' },
    { q: 'Will active members receive official HEP UNISEL e-Merit points?', a: 'Yes! Active members attending rehearsals, workshops, and performances receive verified co-curricular e-Merit points.' },
    { q: 'When and where are weekly rehearsals held?', a: 'Rehearsals are held every Wednesday from 8:30 PM to 10:30 PM at Studio Seni / Dewan Canselor.' },
    { q: 'How does the Membership Fee Calculator work?', a: 'It calculates semester dues, 10%/15% bundle discounts for 2 or 4 semesters, and optional hoodie add-ons in real time.' }
];

const MERCH_DATA = [
    { id: 'm1', name: 'Citra Seni Gold Hoodie', price: 68, tag: 'Bestseller', symbol: '&#128085;' },
    { id: 'm2', name: 'Heritage Tote Bag', price: 28, tag: 'Canvas', symbol: '&#128092;' },
    { id: 'm3', name: 'Gold Emblem Pin Set', price: 18, tag: 'Limited', symbol: '&#10022;' },
    { id: 'm4', name: 'Arts Sketchbook A5', price: 24, tag: '160gsm', symbol: '&#128211;' }
];

let currentSlide = 0;
let currentEventFilter = 'all';
let cart = JSON.parse(localStorage.getItem('citra_cart') || '[]');

// 1. Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('hamburgerIcon');
    const btn = document.getElementById('mobileToggle');
    if (!menu) return;
    const willOpen = menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    icon.innerHTML = willOpen ? '&#10005;' : '&#9776;';
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
}

// 2. Dark Mode Toggle
function applySavedTheme() {
    const isDark = localStorage.getItem('citraSeniTheme') === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.innerHTML = isDark ? '&#9728;' : '&#9790;';
}
function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('citraSeniTheme', isDark ? 'dark' : 'light');
    const icon = document.getElementById('themeIcon');
    if (icon) icon.innerHTML = isDark ? '&#9728;' : '&#9790;';
}

// 3. Countdown Timer (Home Page)
function updateCountdown() {
    const daysEl = document.getElementById('cd-days');
    if (!daysEl) return;
    const diff = Math.max(0, new Date('February 14, 2027 20:00:00').getTime() - Date.now());
    daysEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}

// 4. Featured Carousel (Home Page)
function renderCarousel() {
    const track = document.getElementById('carouselTrack');
    const dots = document.getElementById('carouselDots');
    if (!track || !dots) return;
    track.innerHTML = GALLERY_DATA.map(g => `
        <div class="min-w-full h-56 sm:h-64 bg-gradient-to-br ${g.grad} flex flex-col items-center justify-center text-center px-6">
            <div class="text-5xl text-goldLight mb-3">${g.symbol}</div>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-white">${g.title}</h3>
            <p class="text-xs sm:text-sm text-gray-300 mt-1">${g.sub}</p>
        </div>
    `).join('');
    dots.innerHTML = GALLERY_DATA.map((_, i) => `
        <button onclick="setSlide(${i})" aria-label="Go to slide ${i + 1}" class="w-2.5 h-2.5 rounded-full transition ${i === currentSlide ? 'bg-gold scale-125' : 'bg-gray-400/50'}"></button>
    `).join('');
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}
function moveSlide(dir) { setSlide(currentSlide + dir); }
function setSlide(idx) {
    currentSlide = (idx + GALLERY_DATA.length) % GALLERY_DATA.length;
    renderCarousel();
}

// 5. Render Home Upcoming & Events Page
function renderHomeUpcoming() {
    const grid = document.getElementById('homeUpcomingGrid');
    if (!grid) return;
    grid.innerHTML = EVENTS_DATA.filter(e => e.status === 'upcoming').map(e => `
        <article class="soft-card bg-white dark:bg-darkSurface rounded-2xl p-6 flex flex-col justify-between">
            <div>
                <span class="inline-block px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-semibold mb-3">${e.category}</span>
                <h3 class="font-serif text-xl font-bold mb-2 dark:text-white">${e.title}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">${e.desc}</p>
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10 text-xs text-gray-500">
                <span>${e.date}</span>
                <button onclick="inspectEvent('${e.id}')" class="text-gold font-semibold hover:underline">Inspect &rarr;</button>
            </div>
        </article>
    `).join('');
}

function setEventFilter(cat, btn) {
    currentEventFilter = cat;
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.className = 'filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-darkSurface border border-gray-200 dark:border-white/10 hover:border-gold transition';
    });
    btn.className = 'filter-btn active px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-charcoal text-goldLight border border-charcoal transition';
    renderEvents();
}

function renderEvents() {
    const grid = document.getElementById('eventsGrid');
    const search = document.getElementById('eventSearch');
    if (!grid) return;
    const q = search ? search.value.trim().toLowerCase() : '';
    const list = EVENTS_DATA.filter(e => {
        const matchCat = currentEventFilter === 'all' || e.category === currentEventFilter || e.status === currentEventFilter;
        const matchQ = !q || `${e.title} ${e.venue} ${e.desc}`.toLowerCase().includes(q);
        return matchCat && matchQ;
    });
    if (!list.length) {
        grid.innerHTML = `<div class="col-span-full soft-card bg-white dark:bg-darkSurface rounded-2xl p-8 text-center text-sm text-gray-500">No events match your search. Try another keyword or filter.</div>`;
        return;
    }
    grid.innerHTML = list.map(e => `
        <article class="soft-card bg-white dark:bg-darkSurface rounded-2xl p-6 flex flex-col justify-between">
            <div>
                <div class="flex justify-between items-center mb-3">
                    <span class="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold text-xs font-semibold capitalize">${e.category}</span>
                    <span class="text-xs text-gray-500">${e.date}</span>
                </div>
                <h3 class="font-serif text-xl font-bold mb-1 dark:text-white">${e.title}</h3>
                <p class="text-xs text-gold font-medium mb-3">${e.venue}</p>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">${e.desc}</p>
            </div>
            <button onclick="inspectEvent('${e.id}')" class="w-full py-2.5 rounded-full bg-charcoal hover:bg-neutral-800 text-goldLight text-xs font-semibold transition">Inspect Event</button>
        </article>
    `).join('');
}

function inspectEvent(id) {
    const e = EVENTS_DATA.find(x => x.id === id);
    if (!e) return;
    openModal(e.title, `
        <p class="text-gold font-semibold text-xs mb-2">${e.date} &bull; ${e.venue}</p>
        <p class="mb-3 leading-relaxed">${e.desc}</p>
        <p class="p-3.5 rounded-xl bg-ivoryAlt dark:bg-darkBg text-xs leading-relaxed">${e.detail}</p>
    `);
}

// 6. Gallery, FAQ & Merch
function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = GALLERY_DATA.map(g => `
        <button onclick="openModal('${g.title}', '<div class=\\'h-40 rounded-xl bg-gradient-to-br ${g.grad} flex items-center justify-center text-5xl text-goldLight mb-4\\'>${g.symbol}</div><p class=\\'text-center\\'>${g.sub}</p>')" class="soft-card bg-white dark:bg-darkSurface rounded-2xl overflow-hidden text-left group">
            <div class="h-48 bg-gradient-to-br ${g.grad} flex items-center justify-center text-5xl text-goldLight group-hover:scale-105 transition-transform duration-300">${g.symbol}</div>
            <div class="p-5">
                <h3 class="font-serif text-lg font-bold dark:text-white">${g.title}</h3>
                <p class="text-xs text-gray-500 mt-1">${g.sub}</p>
            </div>
        </button>
    `).join('');
}

function renderFAQ() {
    const acc = document.getElementById('faqAccordion');
    if (!acc) return;
    acc.innerHTML = FAQ_DATA.map((f, i) => `
        <div class="faq-item soft-card bg-white dark:bg-darkSurface rounded-2xl overflow-hidden">
            <button onclick="toggleFaq(this)" aria-expanded="false" aria-controls="faq-${i}" class="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-sm sm:text-base dark:text-white">
                <span>${f.q}</span>
                <span class="faq-icon text-gold text-lg ml-4 shrink-0">&#9662;</span>
            </button>
            <div id="faq-${i}" class="faq-answer">
                <div class="px-6 pb-5 pt-2 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-white/10">${f.a}</div>
            </div>
        </div>
    `).join('');
}

function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('open');
        el.querySelector('button').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
    }
}

function updateCartBadges() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const b1 = document.getElementById('cartBadge');
    const b2 = document.getElementById('merchCartCount');
    if (b1) b1.textContent = count;
    if (b2) b2.textContent = count;
    localStorage.setItem('citra_cart', JSON.stringify(cart));
}

function renderMerch() {
    const grid = document.getElementById('merchGrid');
    if (!grid) return;
    grid.innerHTML = MERCH_DATA.map(m => `
        <article class="soft-card bg-white dark:bg-darkSurface rounded-2xl p-5 flex flex-col justify-between">
            <div>
                <div class="h-40 rounded-xl bg-gradient-to-br from-charcoal to-[#3A2E0D] flex items-center justify-center text-5xl mb-4">${m.symbol}</div>
                <span class="inline-block px-2.5 py-0.5 rounded-full bg-gold/15 text-gold text-[11px] font-semibold mb-2">${m.tag}</span>
                <h3 class="font-serif text-lg font-bold dark:text-white">${m.name}</h3>
                <p class="font-serif text-xl font-bold text-gold mt-1">RM ${m.price.toFixed(2)}</p>
            </div>
            <button onclick="addToCart('${m.id}')" class="mt-4 w-full py-2.5 rounded-full bg-charcoal hover:bg-neutral-800 text-goldLight text-xs font-semibold transition">Add to Bag</button>
        </article>
    `).join('');
}

function addToCart(id) {
    const item = MERCH_DATA.find(m => m.id === id);
    if (!item) return;
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ ...item, qty: 1 });
    updateCartBadges();
    openCartModal();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartBadges();
    openCartModal();
}

function openCartModal() {
    if (!cart.length) {
        openModal('Merchandise Bag', `<p class="text-center text-gray-500 py-4">Your bag is currently empty.</p>`);
        return;
    }
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const rows = cart.map(i => `
        <div class="flex justify-between items-center py-2.5 border-b border-gray-200 dark:border-white/10">
            <div><strong>${i.name}</strong><div class="text-xs text-gray-500">RM ${i.price.toFixed(2)} &times; ${i.qty}</div></div>
            <button onclick="removeFromCart('${i.id}')" class="text-xs text-red-500 hover:underline font-semibold">Remove</button>
        </div>
    `).join('');
    openModal('Merchandise Bag (Demo)', `
        ${rows}
        <div class="flex justify-between text-base font-bold mt-4"><span>Total</span><span class="text-gold font-serif">RM ${total.toFixed(2)}</span></div>
        <button onclick="cart=[]; updateCartBadges(); openModal('Reservation Confirmed', '<p>Demo reservation confirmed! No real payment was processed.</p>');" class="mt-5 w-full py-3 rounded-full bg-goldLight hover:bg-yellow-400 text-charcoal font-semibold text-sm transition">Confirm Demo Checkout</button>
    `);
}

// 7. Membership Fee Calculator
function updateCalculator() {
    const tierEl = document.getElementById('calcTier');
    if (!tierEl) return;
    const tier = Number(tierEl.value);
    const sems = Number(document.getElementById('calcSemesters').value);
    const hoodie = document.getElementById('calcHoodie').checked ? 28 : 0;
    const subtotal = (tier * sems) + hoodie;
    const rate = sems === 4 ? 0.15 : sems === 2 ? 0.10 : 0;
    const discount = (tier * sems) * rate;
    const total = Math.max(0, subtotal - discount);

    document.getElementById('calcSubtotal').textContent = `RM ${subtotal.toFixed(2)}`;
    document.getElementById('calcDiscount').textContent = `-RM ${discount.toFixed(2)}`;
    document.getElementById('calcTotal').textContent = `RM ${total.toFixed(2)}`;
}

// 8. Modal Helpers & Escape Key
function openModal(title, html) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = html;
    const m = document.getElementById('modalBackdrop');
    m.classList.remove('hidden');
    m.classList.add('flex');
}
function closeModal() {
    const m = document.getElementById('modalBackdrop');
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeModal();
        const menu = document.getElementById('mobileMenu');
        if (menu && !menu.classList.contains('hidden')) toggleMobileMenu();
    }
});

// 9. Form Validation
function validateField(id, ruleFn, msg) {
    const input = document.getElementById(id);
    if (!input) return true;
    const err = input.nextElementSibling;
    const ok = ruleFn(input.value.trim());
    input.classList.toggle('border-red-500', !ok);
    if (err) { err.textContent = ok ? '' : msg; err.classList.toggle('hidden', ok); }
    return ok;
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    applySavedTheme();
    updateCartBadges();
    renderCarousel();
    renderHomeUpcoming();
    renderEvents();
    renderGallery();
    renderFAQ();
    renderMerch();
    updateCalculator();
    updateCountdown();

    if (document.getElementById('cd-days')) {
        setInterval(updateCountdown, 1000);
    }
    if (document.getElementById('carouselTrack')) {
        setInterval(() => moveSlide(1), 6500);
    }

    const memForm = document.getElementById('membershipForm');
    if (memForm) {
        memForm.addEventListener('submit', e => {
            e.preventDefault();
            let valid = true;
            valid = validateField('memName', v => v.length >= 3, 'Enter at least 3 characters.') && valid;
            valid = validateField('memId', v => /^[0-9]{6,12}$/.test(v), 'Enter a valid 6–12 digit Student ID.') && valid;
            valid = validateField('memEmail', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.') && valid;
            valid = validateField('memFaculty', v => v !== '', 'Select your faculty.') && valid;
            valid = validateField('memDivision', v => v !== '', 'Select a preferred division.') && valid;

            const consent = document.getElementById('memConsent').checked;
            const consentErr = document.getElementById('err-memConsent');
            consentErr.textContent = consent ? '' : 'Please acknowledge the demo disclaimer.';
            consentErr.classList.toggle('hidden', consent);
            valid = valid && consent;

            if (valid) {
                const ref = 'CS-DEMO-' + Math.floor(100000 + Math.random() * 900000);
                const name = document.getElementById('memName').value.trim();
                const total = document.getElementById('calcTotal').textContent;
                openModal('Membership Demo Receipt', `
                    <p class="mb-3">Application validated locally (no real PII stored).</p>
                    <div class="p-4 rounded-xl bg-ivoryAlt dark:bg-darkBg space-y-1.5 text-xs">
                        <div><strong>Reference:</strong> ${ref}</div>
                        <div><strong>Name:</strong> ${name}</div>
                        <div><strong>Division:</strong> ${document.getElementById('memDivision').value}</div>
                        <div><strong>Estimated Fee:</strong> ${total}</div>
                    </div>
                `);
                e.target.reset();
                updateCalculator();
            }
        });
    }

    const conForm = document.getElementById('contactForm');
    if (conForm) {
        conForm.addEventListener('submit', e => {
            e.preventDefault();
            let valid = true;
            valid = validateField('conName', v => v.length >= 2, 'Enter your name.') && valid;
            valid = validateField('conEmail', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.') && valid;
            valid = validateField('conTopic', v => v !== '', 'Choose a topic.') && valid;
            valid = validateField('conMessage', v => v.length >= 10, 'Message must be at least 10 characters.') && valid;

            if (valid) {
                openModal('Enquiry Sent (Demo)', `<p>Thank you, <strong>${document.getElementById('conName').value.trim()}</strong>! Your enquiry has been logged for this IAS1113 demonstration.</p>`);
                e.target.reset();
            }
        });
    }
});