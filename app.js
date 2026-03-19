(function () {
  'use strict';

  var STORAGE_KEY = 'calendarApp_events';

  /* ============================================================
     Storage — read/write localStorage
     ============================================================ */
  var Storage = {
    load: function () {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      } catch (e) {
        return [];
      }
    },
    save: function (events) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    },
    add: function (event) {
      var events = this.load();
      events.push(event);
      this.save(events);
      return events;
    },
    update: function (updated) {
      var events = this.load().map(function (e) {
        return e.id === updated.id ? updated : e;
      });
      this.save(events);
      return events;
    },
    remove: function (id) {
      var events = this.load().filter(function (e) {
        return e.id !== id;
      });
      this.save(events);
      return events;
    }
  };

  /* ============================================================
     State
     ============================================================ */
  var State = {
    currentYear: 0,
    currentMonth: 0,
    events: [],
    editingId: null,

    init: function () {
      var today = new Date();
      this.currentYear = today.getFullYear();
      this.currentMonth = today.getMonth();
      this.events = Storage.load();
    },

    prevMonth: function () {
      if (this.currentMonth === 0) {
        this.currentMonth = 11;
        this.currentYear -= 1;
      } else {
        this.currentMonth -= 1;
      }
    },

    nextMonth: function () {
      if (this.currentMonth === 11) {
        this.currentMonth = 0;
        this.currentYear += 1;
      } else {
        this.currentMonth += 1;
      }
    },

    goToToday: function () {
      var today = new Date();
      this.currentYear = today.getFullYear();
      this.currentMonth = today.getMonth();
    }
  };

  /* ============================================================
     Helpers
     ============================================================ */
  function padTwo(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function toDateStr(year, month, day) {
    return year + '-' + padTwo(month + 1) + '-' + padTwo(day);
  }

  function todayStr() {
    var t = new Date();
    return toDateStr(t.getFullYear(), t.getMonth(), t.getDate());
  }

  function generateId() {
    return 'evt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
  }

  /* ============================================================
     Render
     ============================================================ */
  var Render = {
    renderCalendar: function () {
      var year = State.currentYear;
      var month = State.currentMonth;

      // Update header label
      var label = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(year, month, 1));
      document.getElementById('month-label').textContent = label;

      // Compute grid bounds
      var firstDayOfMonth = new Date(year, month, 1).getDay(); // 0=Sun
      var daysInMonth = new Date(year, month + 1, 0).getDate();
      var totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7;
      var today = todayStr();

      // Build event lookup: date → [events]
      var eventMap = {};
      State.events.forEach(function (ev) {
        if (!eventMap[ev.date]) eventMap[ev.date] = [];
        eventMap[ev.date].push(ev);
      });
      // Sort events within each day by startTime
      Object.keys(eventMap).forEach(function (d) {
        eventMap[d].sort(function (a, b) {
          return (a.startTime || '') < (b.startTime || '') ? -1 : 1;
        });
      });

      var grid = document.getElementById('cal-grid');
      grid.innerHTML = '';
      var fragment = document.createDocumentFragment();

      for (var i = 0; i < totalCells; i++) {
        var dayOffset = i - firstDayOfMonth + 1;
        var cellDate, isCurrentMonth;

        if (dayOffset < 1) {
          // Leading cells (previous month)
          var prevMonthDays = new Date(year, month, 0).getDate();
          var prevDay = prevMonthDays + dayOffset;
          var prevMonth = month === 0 ? 11 : month - 1;
          var prevYear = month === 0 ? year - 1 : year;
          cellDate = toDateStr(prevYear, prevMonth, prevDay);
          isCurrentMonth = false;
        } else if (dayOffset > daysInMonth) {
          // Trailing cells (next month)
          var nextDay = dayOffset - daysInMonth;
          var nextMonth = month === 11 ? 0 : month + 1;
          var nextYear = month === 11 ? year + 1 : year;
          cellDate = toDateStr(nextYear, nextMonth, nextDay);
          isCurrentMonth = false;
        } else {
          cellDate = toDateStr(year, month, dayOffset);
          isCurrentMonth = true;
        }

        var cell = document.createElement('div');
        cell.className = 'cal-cell';
        cell.dataset.date = cellDate;
        cell.setAttribute('role', 'button');
        cell.setAttribute('tabindex', '0');
        cell.setAttribute('aria-label', 'Add event on ' + cellDate);
        if (!isCurrentMonth) cell.classList.add('other-month');
        if (cellDate === today) cell.classList.add('today');

        // Day number
        var dayNum = document.createElement('span');
        dayNum.className = 'cell-day-number';
        dayNum.textContent = parseInt(cellDate.split('-')[2], 10);
        cell.appendChild(dayNum);

        // Event chips
        var dayEvents = eventMap[cellDate] || [];
        dayEvents.forEach(function (ev) {
          var chip = document.createElement('span');
          chip.className = 'event-chip';
          chip.dataset.id = ev.id;
          chip.setAttribute('role', 'button');
          chip.setAttribute('tabindex', '0');
          chip.setAttribute('aria-label', 'Edit event: ' + ev.title);
          chip.textContent = (ev.startTime ? ev.startTime + ' ' : '') + ev.title;
          cell.appendChild(chip);
        });

        fragment.appendChild(cell);
      }

      grid.appendChild(fragment);
    }
  };

  /* ============================================================
     Modal
     ============================================================ */
  var Modal = {
    overlay: null,
    form: null,
    _triggerEl: null,

    _getEl: function (id) { return document.getElementById(id); },

    _focusableSelectors: 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',

    _trapFocus: function (e) {
      var modal = document.getElementById('modal');
      var focusable = Array.prototype.slice.call(modal.querySelectorAll(Modal._focusableSelectors));
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    },

    openAdd: function (dateStr, triggerEl) {
      State.editingId = null;
      this._triggerEl = triggerEl || null;
      this._getEl('modal-title').textContent = 'Add Event';
      this._getEl('event-form').reset();
      this._clearErrors();
      this._getEl('field-date').value = dateStr;
      this._getEl('btn-delete').classList.add('hidden');
      this._getEl('modal-overlay').classList.remove('hidden');
      this._getEl('field-title').focus();
      document.addEventListener('keydown', this._trapFocus);
    },

    openEdit: function (eventId, triggerEl) {
      var ev = State.events.find(function (e) { return e.id === eventId; });
      if (!ev) return;
      State.editingId = eventId;
      this._triggerEl = triggerEl || null;
      this._getEl('modal-title').textContent = 'Edit Event';
      this._clearErrors();
      this._getEl('field-title').value = ev.title;
      this._getEl('field-date').value = ev.date;
      this._getEl('field-start').value = ev.startTime || '';
      this._getEl('field-end').value = ev.endTime || '';
      this._getEl('field-desc').value = ev.description || '';
      this._getEl('btn-delete').classList.remove('hidden');
      this._getEl('modal-overlay').classList.remove('hidden');
      this._getEl('field-title').focus();
      document.addEventListener('keydown', this._trapFocus);
    },

    close: function () {
      this._getEl('modal-overlay').classList.add('hidden');
      this._getEl('event-form').reset();
      this._clearErrors();
      State.editingId = null;
      document.removeEventListener('keydown', this._trapFocus);
      if (this._triggerEl) {
        this._triggerEl.focus();
        this._triggerEl = null;
      }
    },

    getFormData: function () {
      return {
        title: this._getEl('field-title').value.trim(),
        date: this._getEl('field-date').value.trim(),
        startTime: this._getEl('field-start').value.trim(),
        endTime: this._getEl('field-end').value.trim(),
        description: this._getEl('field-desc').value.trim()
      };
    },

    _clearErrors: function () {
      ['err-title', 'err-date', 'err-time'].forEach(function (id) {
        document.getElementById(id).textContent = '';
      });
    },

    showErrors: function (errors) {
      this._clearErrors();
      if (errors.title) this._getEl('err-title').textContent = errors.title;
      if (errors.date) this._getEl('err-date').textContent = errors.date;
      if (errors.time) this._getEl('err-time').textContent = errors.time;
    }
  };

  /* ============================================================
     Validation
     ============================================================ */
  var Validation = {
    validate: function (data) {
      var errors = {};

      if (!data.title) {
        errors.title = 'Title is required.';
      } else if (data.title.length > 80) {
        errors.title = 'Title must be 80 characters or fewer.';
      }

      if (!data.date) {
        errors.date = 'Date is required.';
      } else if (isNaN(new Date(data.date + 'T00:00').getTime())) {
        errors.date = 'Please enter a valid date.';
      }

      if (data.startTime && data.endTime && data.endTime < data.startTime) {
        errors.time = 'End time must be after start time.';
      }

      return { valid: Object.keys(errors).length === 0, errors: errors };
    }
  };

  /* ============================================================
     Events — DOM wiring
     ============================================================ */
  var Events = {
    init: function () {
      // Navigation
      document.getElementById('btn-prev').addEventListener('click', function () {
        State.prevMonth();
        Render.renderCalendar();
      });

      document.getElementById('btn-next').addEventListener('click', function () {
        State.nextMonth();
        Render.renderCalendar();
      });

      document.getElementById('btn-today').addEventListener('click', function () {
        State.goToToday();
        Render.renderCalendar();
      });

      // Calendar grid — delegated click and keyboard
      function handleGridActivate(e) {
        var chip = e.target.closest('.event-chip');
        if (chip) {
          e.stopPropagation();
          Modal.openEdit(chip.dataset.id, chip);
          return;
        }
        var cell = e.target.closest('.cal-cell');
        if (cell) {
          Modal.openAdd(cell.dataset.date, cell);
        }
      }

      document.getElementById('cal-grid').addEventListener('click', handleGridActivate);
      document.getElementById('cal-grid').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleGridActivate(e);
        }
      });

      // Modal close paths
      document.getElementById('btn-modal-close').addEventListener('click', function () {
        Modal.close();
      });

      document.getElementById('btn-cancel').addEventListener('click', function () {
        Modal.close();
      });

      document.getElementById('modal-overlay').addEventListener('click', function (e) {
        if (e.target === document.getElementById('modal-overlay')) {
          Modal.close();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !document.getElementById('modal-overlay').classList.contains('hidden')) {
          Modal.close();
        }
      });

      // Form submit — add or edit
      document.getElementById('event-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var data = Modal.getFormData();
        var result = Validation.validate(data);

        if (!result.valid) {
          Modal.showErrors(result.errors);
          return;
        }

        if (State.editingId) {
          // Edit mode
          var updated = {
            id: State.editingId,
            title: data.title,
            date: data.date,
            startTime: data.startTime,
            endTime: data.endTime,
            description: data.description
          };
          State.events = Storage.update(updated);
        } else {
          // Add mode
          var newEvent = {
            id: generateId(),
            title: data.title,
            date: data.date,
            startTime: data.startTime,
            endTime: data.endTime,
            description: data.description
          };
          State.events = Storage.add(newEvent);
        }

        Render.renderCalendar();
        Modal.close();
      });

      // Delete
      document.getElementById('btn-delete').addEventListener('click', function () {
        if (!State.editingId) return;
        if (window.confirm('Delete this event?')) {
          State.events = Storage.remove(State.editingId);
          Render.renderCalendar();
          Modal.close();
        }
      });
    }
  };

  /* ============================================================
     Bootstrap
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    State.init();
    Render.renderCalendar();
    Events.init();
  });

})();
