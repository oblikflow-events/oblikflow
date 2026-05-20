// ===================================================
// ОБЛИК — Date Picker
// Перенесён из ver40_oblikflow_seo_upgraded_.html
// ===================================================

const DP_LOCALE = {
    ru: {
        months: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
        weekdays: ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],
        placeholder: 'дд.мм.гггг',
        clear: 'Очистить',
        today: 'Сегодня',
        format: function(d) {
            return String(d.getDate()).padStart(2,'0') + '.'
                 + String(d.getMonth()+1).padStart(2,'0') + '.'
                 + d.getFullYear();
        }
    },
    en: {
        months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
        weekdays: ['Mo','Tu','We','Th','Fr','Sa','Su'],
        placeholder: 'dd.mm.yyyy',
        clear: 'Clear',
        today: 'Today',
        format: function(d) {
            return String(d.getDate()).padStart(2,'0') + '.'
                 + String(d.getMonth()+1).padStart(2,'0') + '.'
                 + d.getFullYear();
        }
    }
};

var dpLang      = document.documentElement.lang === 'en' ? 'en' : 'ru';
var dpSelected  = null;
var dpViewYear  = null;
var dpViewMonth = null;
var dpIsOpen    = false;

var elTrigger, elTriggerText, elPopup,
    elMonthLabel, elWeekdays, elGrid,
    elClearBtn, elTodayBtn, elHidden;

function dpInit() {
    elTrigger     = document.getElementById('dpTrigger');
    elTriggerText = document.getElementById('dpTriggerText');
    elPopup       = document.getElementById('dpPopup');
    elMonthLabel  = document.getElementById('dpMonthLabel');
    elWeekdays    = document.getElementById('dpWeekdays');
    elGrid        = document.getElementById('dpGrid');
    elClearBtn    = document.getElementById('dpClearBtn');
    elTodayBtn    = document.getElementById('dpTodayBtn');
    elHidden      = document.getElementById('pcDate');

    if (!elTrigger) return;

    elTrigger.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dpOpen(); }
        if (e.key === 'Escape') dpClose();
    });
    document.addEventListener('mousedown', function(e) {
        if (dpIsOpen && elPopup && !elPopup.contains(e.target) && !elTrigger.contains(e.target)) dpClose();
    });
    document.addEventListener('touchstart', function(e) {
        if (dpIsOpen && elPopup && !elPopup.contains(e.target) && !elTrigger.contains(e.target)) dpClose();
    }, {passive: true});

    var now = new Date();
    dpViewYear  = now.getFullYear();
    dpViewMonth = now.getMonth();
    dpApplyLocale();
}

window.dpOpen = function() {
    if (!elTrigger) { dpInit(); }
    if (!elTrigger) return;
    if (dpIsOpen) { dpClose(); return; }
    if (dpSelected) {
        dpViewYear  = dpSelected.getFullYear();
        dpViewMonth = dpSelected.getMonth();
    } else {
        var now = new Date();
        dpViewYear  = now.getFullYear();
        dpViewMonth = now.getMonth();
    }
    dpIsOpen = true;
    elPopup.classList.add('dp-open');
    elTrigger.setAttribute('aria-expanded', 'true');
    dpRender();
};

window.dpClose = function() {
    dpIsOpen = false;
    if (elPopup) elPopup.classList.remove('dp-open');
    if (elTrigger) elTrigger.setAttribute('aria-expanded', 'false');
};

window.dpChangeMonth = function(delta) {
    dpViewMonth += delta;
    if (dpViewMonth < 0)  { dpViewMonth = 11; dpViewYear--; }
    if (dpViewMonth > 11) { dpViewMonth = 0;  dpViewYear++; }
    dpRender();
};

window.dpClear = function() {
    dpSelected = null;
    if (elHidden) elHidden.value = '';
    if (elTriggerText) {
        elTriggerText.textContent = DP_LOCALE[dpLang].placeholder;
        elTriggerText.classList.remove('has-value');
    }
    var btn = document.getElementById('pcOrderBtn');
    if (btn) btn.classList.add('date-required');
    dpClose();
};

window.dpGoToday = function() {
    var now = new Date();
    dpViewYear  = now.getFullYear();
    dpViewMonth = now.getMonth();
    dpRender();
};

window.dpSelectDay = function(y, m, d) {
    var date  = new Date(y, m, d);
    var today = new Date(); today.setHours(0,0,0,0);
    if (date < today) return;
    dpSelected = date;
    var loc = DP_LOCALE[dpLang];
    elTriggerText.textContent = loc.format(date);
    elTriggerText.classList.add('has-value');
    elHidden.value = y + '-' + String(m+1).padStart(2,'0') + '-' + String(d).padStart(2,'0');
    var btn = document.getElementById('pcOrderBtn');
    if (btn) btn.classList.remove('date-required');
    var hint = document.getElementById('dpDateHint');
    if (hint) hint.classList.remove('visible');
    dpClose();
};

function dpRender() {
    var loc   = DP_LOCALE[dpLang];
    var today = new Date(); today.setHours(0,0,0,0);

    elMonthLabel.textContent = loc.months[dpViewMonth] + ' ' + dpViewYear;
    elClearBtn.textContent   = loc.clear;
    elTodayBtn.textContent   = loc.today;

    elWeekdays.innerHTML = '';
    loc.weekdays.forEach(function(wd) {
        var el = document.createElement('div');
        el.className = 'dp-wd';
        el.textContent = wd;
        elWeekdays.appendChild(el);
    });

    elGrid.innerHTML = '';
    var firstDay  = new Date(dpViewYear, dpViewMonth, 1);
    var lastDay   = new Date(dpViewYear, dpViewMonth + 1, 0);
    var totalDays = lastDay.getDate();
    var startDow  = (firstDay.getDay() + 6) % 7;

    var prevLast = new Date(dpViewYear, dpViewMonth, 0).getDate();
    for (var i = startDow - 1; i >= 0; i--) {
        var btn = document.createElement('button');
        btn.className = 'dp-day dp-day--other-month dp-day--disabled';
        btn.textContent = prevLast - i;
        btn.type = 'button';
        btn.disabled = true;
        elGrid.appendChild(btn);
    }

    for (var day = 1; day <= totalDays; day++) {
        var date   = new Date(dpViewYear, dpViewMonth, day);
        var dayBtn = document.createElement('button');
        dayBtn.type = 'button';
        dayBtn.textContent = day;
        var isPast  = date < today;
        var isToday = date.getTime() === today.getTime();
        var isSel   = dpSelected
            && dpSelected.getFullYear() === dpViewYear
            && dpSelected.getMonth()    === dpViewMonth
            && dpSelected.getDate()     === day;
        var cls = 'dp-day';
        if (isPast)  { cls += ' dp-day--disabled'; dayBtn.disabled = true; }
        if (isToday) cls += ' dp-day--today';
        if (isSel)   cls += ' dp-day--selected';
        dayBtn.className = cls;
        if (!isPast) {
            (function(_y, _m, _d) {
                dayBtn.addEventListener('click', function() { dpSelectDay(_y, _m, _d); });
            })(dpViewYear, dpViewMonth, day);
        }
        elGrid.appendChild(dayBtn);
    }

    var cellsFilled = startDow + totalDays;
    var remainder   = cellsFilled % 7 === 0 ? 0 : 7 - (cellsFilled % 7);
    for (var nd = 1; nd <= remainder; nd++) {
        var endBtn = document.createElement('button');
        endBtn.className = 'dp-day dp-day--other-month dp-day--disabled';
        endBtn.textContent = nd;
        endBtn.type = 'button';
        endBtn.disabled = true;
        elGrid.appendChild(endBtn);
    }
}

function dpApplyLocale() {
    if (!elTrigger) return;
    var loc = DP_LOCALE[dpLang];
    if (dpSelected) {
        elTriggerText.textContent = loc.format(dpSelected);
        elTriggerText.classList.add('has-value');
    } else {
        elTriggerText.textContent = loc.placeholder;
        elTriggerText.classList.remove('has-value');
    }
    elClearBtn && (elClearBtn.textContent = loc.clear);
    elTodayBtn && (elTodayBtn.textContent = loc.today);
    if (dpIsOpen) dpRender();
}

window.dpSetLang = function(lang) {
    dpLang = (lang === 'en') ? 'en' : 'ru';
    dpApplyLocale();
};

window.dpReset = function() {
    dpSelected = null;
    if (elHidden) elHidden.value = '';
    if (elTriggerText) {
        elTriggerText.textContent = DP_LOCALE[dpLang].placeholder;
        elTriggerText.classList.remove('has-value');
    }
    dpClose();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', dpInit);
} else {
    dpInit();
}
