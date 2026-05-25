/* ============================================
   HourGlass — script.js
   Timezone Meeting Planner for Remote Teams
   ============================================ */

(() => {
  'use strict';

  // ---- City Database (50+ major cities with emoji flags) ----
  const CITIES = [
    { name: 'New York', tz: 'America/New_York', flag: '🇺🇸' },
    { name: 'Los Angeles', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { name: 'Chicago', tz: 'America/Chicago', flag: '🇺🇸' },
    { name: 'Denver', tz: 'America/Denver', flag: '🇺🇸' },
    { name: 'Anchorage', tz: 'America/Anchorage', flag: '🇺🇸' },
    { name: 'Honolulu', tz: 'Pacific/Honolulu', flag: '🇺🇸' },
    { name: 'Toronto', tz: 'America/Toronto', flag: '🇨🇦' },
    { name: 'Vancouver', tz: 'America/Vancouver', flag: '🇨🇦' },
    { name: 'Mexico City', tz: 'America/Mexico_City', flag: '🇲🇽' },
    { name: 'São Paulo', tz: 'America/Sao_Paulo', flag: '🇧🇷' },
    { name: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires', flag: '🇦🇷' },
    { name: 'Bogotá', tz: 'America/Bogota', flag: '🇨🇴' },
    { name: 'Lima', tz: 'America/Lima', flag: '🇵🇪' },
    { name: 'Santiago', tz: 'America/Santiago', flag: '🇨🇱' },
    { name: 'London', tz: 'Europe/London', flag: '🇬🇧' },
    { name: 'Dublin', tz: 'Europe/Dublin', flag: '🇮🇪' },
    { name: 'Paris', tz: 'Europe/Paris', flag: '🇫🇷' },
    { name: 'Berlin', tz: 'Europe/Berlin', flag: '🇩🇪' },
    { name: 'Amsterdam', tz: 'Europe/Amsterdam', flag: '🇳🇱' },
    { name: 'Brussels', tz: 'Europe/Brussels', flag: '🇧🇪' },
    { name: 'Madrid', tz: 'Europe/Madrid', flag: '🇪🇸' },
    { name: 'Barcelona', tz: 'Europe/Madrid', flag: '🇪🇸' },
    { name: 'Rome', tz: 'Europe/Rome', flag: '🇮🇹' },
    { name: 'Zurich', tz: 'Europe/Zurich', flag: '🇨🇭' },
    { name: 'Vienna', tz: 'Europe/Vienna', flag: '🇦🇹' },
    { name: 'Stockholm', tz: 'Europe/Stockholm', flag: '🇸🇪' },
    { name: 'Oslo', tz: 'Europe/Oslo', flag: '🇳🇴' },
    { name: 'Copenhagen', tz: 'Europe/Copenhagen', flag: '🇩🇰' },
    { name: 'Helsinki', tz: 'Europe/Helsinki', flag: '🇫🇮' },
    { name: 'Warsaw', tz: 'Europe/Warsaw', flag: '🇵🇱' },
    { name: 'Prague', tz: 'Europe/Prague', flag: '🇨🇿' },
    { name: 'Budapest', tz: 'Europe/Budapest', flag: '🇭🇺' },
    { name: 'Athens', tz: 'Europe/Athens', flag: '🇬🇷' },
    { name: 'Bucharest', tz: 'Europe/Bucharest', flag: '🇷🇴' },
    { name: 'Istanbul', tz: 'Europe/Istanbul', flag: '🇹🇷' },
    { name: 'Moscow', tz: 'Europe/Moscow', flag: '🇷🇺' },
    { name: 'Kyiv', tz: 'Europe/Kiev', flag: '🇺🇦' },
    { name: 'Lisbon', tz: 'Europe/Lisbon', flag: '🇵🇹' },
    { name: 'Dubai', tz: 'Asia/Dubai', flag: '🇦🇪' },
    { name: 'Abu Dhabi', tz: 'Asia/Dubai', flag: '🇦🇪' },
    { name: 'Riyadh', tz: 'Asia/Riyadh', flag: '🇸🇦' },
    { name: 'Tel Aviv', tz: 'Asia/Jerusalem', flag: '🇮🇱' },
    { name: 'Mumbai', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { name: 'Delhi', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { name: 'Bangalore', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { name: 'Karachi', tz: 'Asia/Karachi', flag: '🇵🇰' },
    { name: 'Dhaka', tz: 'Asia/Dhaka', flag: '🇧🇩' },
    { name: 'Bangkok', tz: 'Asia/Bangkok', flag: '🇹🇭' },
    { name: 'Ho Chi Minh City', tz: 'Asia/Ho_Chi_Minh', flag: '🇻🇳' },
    { name: 'Jakarta', tz: 'Asia/Jakarta', flag: '🇮🇩' },
    { name: 'Singapore', tz: 'Asia/Singapore', flag: '🇸🇬' },
    { name: 'Kuala Lumpur', tz: 'Asia/Kuala_Lumpur', flag: '🇲🇾' },
    { name: 'Hong Kong', tz: 'Asia/Hong_Kong', flag: '🇭🇰' },
    { name: 'Shanghai', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { name: 'Beijing', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { name: 'Shenzhen', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { name: 'Seoul', tz: 'Asia/Seoul', flag: '🇰🇷' },
    { name: 'Tokyo', tz: 'Asia/Tokyo', flag: '🇯🇵' },
    { name: 'Osaka', tz: 'Asia/Tokyo', flag: '🇯🇵' },
    { name: 'Sydney', tz: 'Australia/Sydney', flag: '🇦🇺' },
    { name: 'Melbourne', tz: 'Australia/Melbourne', flag: '🇦🇺' },
    { name: 'Brisbane', tz: 'Australia/Brisbane', flag: '🇦🇺' },
    { name: 'Perth', tz: 'Australia/Perth', flag: '🇦🇺' },
    { name: 'Auckland', tz: 'Pacific/Auckland', flag: '🇳🇿' },
    { name: 'Wellington', tz: 'Pacific/Auckland', flag: '🇳🇿' },
    { name: 'Nairobi', tz: 'Africa/Nairobi', flag: '🇰🇪' },
    { name: 'Cairo', tz: 'Africa/Cairo', flag: '🇪🇬' },
    { name: 'Johannesburg', tz: 'Africa/Johannesburg', flag: '🇿🇦' },
    { name: 'Lagos', tz: 'Africa/Lagos', flag: '🇳🇬' },
    { name: 'Casablanca', tz: 'Africa/Casablanca', flag: '🇲🇦' },
    { name: 'Honolulu', tz: 'Pacific/Honolulu', flag: '🇺🇸' },
    { name: 'Anchorage', tz: 'America/Anchorage', flag: '🇺🇸' },
    { name: 'Denver', tz: 'America/Denver', flag: '🇺🇸' },
    { name: 'Phoenix', tz: 'America/Phoenix', flag: '🇺🇸' },
  ].filter((city, index, self) =>
    index === self.findIndex(c => c.name === city.name)
  ).sort((a, b) => a.name.localeCompare(b.name));

  // ---- Avatar Colors ----
  const AVATAR_COLORS = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#ef4444',
    '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4',
    '#3b82f6', '#a855f7', '#d946ef', '#0ea5e9', '#10b981',
  ];

  // ---- State ----
  let members = [];
  let selectedDuration = 60; // minutes
  let meetingDuration = 60;
  let clockInterval = null;

  // ---- DOM Elements ----
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const memberNameInput = $('#memberName');
  const memberCitySelect = $('#memberCity');
  const addBtn = $('#addBtn');
  const themeToggle = $('#themeToggle');
  const themeIcon = $('#themeIcon');
  const clockEl = $('#clock');
  const emptyState = $('#emptyState');
  const timelineContainer = $('#timelineContainer');
  const timelineHoursEl = $('#timelineHours');
  const timelineRowsEl = $('#timelineRows');
  const suggestionSection = $('#suggestionSection');
  const suggestionText = $('#suggestionText');
  const durationSection = $('#durationSection');
  const selectionInfo = $('#selectionInfo');
  const selectionDetails = $('#selectionDetails');
  const selectionOverlay = $('#selectionOverlay');

  // ---- Initialization ----
  function init() {
    populateCities();
    loadTheme();
    loadMembers();
    startClock();
    bindEvents();
    render();
  }

  // ---- Populate Cities Dropdown ----
  function populateCities() {
    // Auto-detect current timezone
    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    let defaultCity = CITIES.find(c => c.tz === localTz);
    if (!defaultCity) {
      // Try partial match
      const localRegion = localTz.split('/').pop().replace(/_/g, ' ');
      defaultCity = CITIES.find(c => 
        c.tz.includes(localTz.split('/')[0]) || 
        c.name.toLowerCase().includes(localRegion.toLowerCase())
      );
    }

    CITIES.forEach(city => {
      const opt = document.createElement('option');
      opt.value = city.name;
      const offsetStr = getUTCOffsetString(city.tz);
      opt.textContent = `${city.flag} ${city.name} (UTC${offsetStr})`;
      if (defaultCity && city.name === defaultCity.name) {
        opt.selected = true;
      }
      memberCitySelect.appendChild(opt);
    });
  }

  // ---- Get UTC offset string ----
  function getUTCOffsetString(tz) {
    try {
      const now = new Date();
      const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
      const tzDate = new Date(now.toLocaleString('en-US', { timeZone: tz }));
      const diff = (tzDate - utcDate) / (60 * 60 * 1000);
      const sign = diff >= 0 ? '+' : '-';
      const absDiff = Math.abs(diff);
      const hours = Math.floor(absDiff);
      const minutes = (absDiff - hours) * 60;
      return minutes > 0 ? `${sign}${hours}:${String(minutes).padStart(2,'0')}` : `${sign}${hours}`;
    } catch {
      return '';
    }
  }

  // ---- Get current hour in a timezone ----
  function getCurrentHourInTz(tz) {
    try {
      const now = new Date();
      return parseInt(now.toLocaleString('en-US', { timeZone: tz, hour: 'numeric', hour12: false }));
    } catch {
      return 12;
    }
  }

  // ---- Get current time string ----
  function getCurrentTimeInTz(tz) {
    try {
      return new Date().toLocaleTimeString('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      return '--:--';
    }
  }

  // ---- Classify hour ----
  function getHourType(hour) {
    if (hour >= 9 && hour < 17) return 'work';    // 9 AM - 5 PM
    if (hour >= 7 && hour < 9) return 'day';      // 7-9 AM
    if (hour >= 17 && hour < 22) return 'day';    // 5-10 PM
    if (hour >= 22 || hour < 6) return 'sleep';   // 10 PM - 6 AM
    return 'night';                                 // 6-7 AM
  }

  // ---- Theme ----
  function loadTheme() {
    const saved = localStorage.getItem('hourglass-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('hourglass-theme', next);
    updateThemeIcon(next);
  }

  function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // ---- Clock ----
  function startClock() {
    updateClock();
    clockInterval = setInterval(updateClock, 1000);
  }

  function updateClock() {
    clockEl.textContent = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    // Update member times
    members.forEach((member, i) => {
      const timeEl = document.querySelector(`[data-member-time="${i}"]`);
      if (timeEl) {
        timeEl.textContent = getCurrentTimeInTz(member.city.tz);
      }
    });
    // Update current hour indicators
    updateCurrentHourIndicators();
  }

  function updateCurrentHourIndicators() {
    members.forEach((member, i) => {
      const currentHour = getCurrentHourInTz(member.city.tz);
      const cells = document.querySelectorAll(`[data-row="${i}"] .timeline-hour-cell`);
      cells.forEach((cell, h) => {
        cell.classList.toggle('hour-current', h === currentHour);
      });
    });
  }

  // ---- Members ----
  function loadMembers() {
    try {
      const saved = localStorage.getItem('hourglass-members');
      if (saved) {
        members = JSON.parse(saved);
      }
    } catch {}
  }

  function saveMembers() {
    localStorage.setItem('hourglass-members', JSON.stringify(members));
  }

  function addMember() {
    const name = memberNameInput.value.trim();
    const cityName = memberCitySelect.value;

    if (!name) {
      memberNameInput.focus();
      memberNameInput.style.borderColor = '#ef4444';
      setTimeout(() => memberNameInput.style.borderColor = '', 1500);
      return;
    }

    if (!cityName) {
      memberCitySelect.focus();
      memberCitySelect.style.borderColor = '#ef4444';
      setTimeout(() => memberCitySelect.style.borderColor = '', 1500);
      return;
    }

    const city = CITIES.find(c => c.name === cityName);
    if (!city) return;

    members.push({
      name,
      city: { name: city.name, tz: city.tz, flag: city.flag },
      color: AVATAR_COLORS[members.length % AVATAR_COLORS.length],
    });

    saveMembers();
    memberNameInput.value = '';
    memberNameInput.focus();
    render();
  }

  function removeMember(index) {
    members.splice(index, 1);
    saveMembers();
    render();
  }

  // ---- Render ----
  function render() {
    if (members.length === 0) {
      emptyState.classList.remove('hidden');
      timelineContainer.classList.add('hidden');
      suggestionSection.classList.add('hidden');
      durationSection.classList.add('hidden');
      selectionInfo.classList.add('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    timelineContainer.classList.remove('hidden');
    durationSection.classList.remove('hidden');

    renderTimelineHours();
    renderTimelineRows();
    renderSuggestion();
    updateCurrentHourIndicators();
  }

  function renderTimelineHours() {
    timelineHoursEl.innerHTML = '';
    for (let h = 0; h < 24; h++) {
      const label = document.createElement('div');
      label.className = 'hour-label';
      label.textContent = h === 0 ? '12a' : h < 12 ? `${h}a` : h === 12 ? '12p' : `${h-12}p`;
      timelineHoursEl.appendChild(label);
    }
  }

  function renderTimelineRows() {
    timelineRowsEl.innerHTML = '';

    members.forEach((member, i) => {
      const row = document.createElement('div');
      row.className = 'timeline-row';
      row.setAttribute('data-row', i);

      // Member info
      const info = document.createElement('div');
      info.className = 'timeline-member-info';
      info.innerHTML = `
        <div class="member-avatar" style="background:${member.color}">
          ${member.name.charAt(0).toUpperCase()}
        </div>
        <div class="member-details">
          <div class="member-name">${escapeHtml(member.name)}</div>
          <div class="member-meta">${member.city.flag} ${member.city.name}</div>
          <div class="member-current-time" data-member-time="${i}">${getCurrentTimeInTz(member.city.tz)}</div>
        </div>
        <button class="remove-btn" data-remove="${i}" title="Remove ${escapeHtml(member.name)}">×</button>
      `;

      // Timeline bar
      const barContainer = document.createElement('div');
      barContainer.className = 'timeline-bar-container';
      barContainer.setAttribute('data-bar', i);

      const currentHour = getCurrentHourInTz(member.city.tz);

      for (let h = 0; h < 24; h++) {
        const cell = document.createElement('div');
        const hourType = getHourType(h);
        cell.className = `timeline-hour-cell hour-${hourType}`;
        if (h === currentHour) cell.classList.add('hour-current');

        // Check if this hour overlaps with ALL other members' work hours
        if (isOverlapHour(member.city.tz, h, i)) {
          cell.classList.add('hour-overlap');
        }

        const cellLabel = document.createElement('span');
        cellLabel.className = 'hour-cell-label';
        cellLabel.textContent = h === 0 ? '12a' : h < 12 ? `${h}a` : h === 12 ? '12p' : `${h-12}p`;
        cell.appendChild(cellLabel);

        barContainer.appendChild(cell);
      }

      row.appendChild(info);
      row.appendChild(barContainer);
      timelineRowsEl.appendChild(row);
    });
  }

  // ---- Check overlap ----
  function isOverlapHour(tz, hour, memberIndex) {
    if (members.length < 2) return false;
    
    // Check if ALL other members have work hours at this local hour
    // We need to check what UTC time this hour represents for this member
    // and whether all other members are in work hours at that UTC time
    
    const utcHour = localHourToUTC(tz, hour);
    if (utcHour === null) return false;
    
    // Check if this UTC hour is a work hour for ALL members
    for (let i = 0; i < members.length; i++) {
      if (i === memberIndex) continue;
      const otherLocalHour = utcToLocalHour(members[i].city.tz, utcHour);
      if (otherLocalHour === null) return false;
      if (getHourType(otherLocalHour) !== 'work') return false;
    }
    
    return true;
  }

  function localHourToUTC(tz, localHour) {
    try {
      // Create a date for today in the given timezone at the localHour
      const now = new Date();
      const todayStr = now.toLocaleDateString('en-CA', { timeZone: tz }); // YYYY-MM-DD
      const dateInTz = new Date(`${todayStr}T${String(localHour).padStart(2, '0')}:00:00`);
      // Get the UTC offset
      const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
      const tzDate = new Date(now.toLocaleString('en-US', { timeZone: tz }));
      const offsetMs = tzDate - utcDate;
      const utcMs = dateInTz.getTime() - offsetMs;
      const utcDate2 = new Date(utcMs);
      return utcDate2.getUTCHours();
    } catch {
      return null;
    }
  }

  function utcToLocalHour(tz, utcHour) {
    try {
      const now = new Date();
      const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
      const tzDate = new Date(now.toLocaleString('en-US', { timeZone: tz }));
      const offsetHours = (tzDate - utcDate) / (60 * 60 * 1000);
      let localHour = (utcHour + offsetHours) % 24;
      if (localHour < 0) localHour += 24;
      return Math.floor(localHour);
    } catch {
      return null;
    }
  }

  // ---- Meeting Suggestion ----
  function renderSuggestion() {
    if (members.length < 2) {
      suggestionSection.classList.add('hidden');
      return;
    }

    suggestionSection.classList.remove('hidden');

    // Find the best overlap window
    // For each UTC hour, count how many members are in work hours
    const overlapCounts = new Array(24).fill(0);
    
    for (let utcH = 0; utcH < 24; utcH++) {
      let allWorking = true;
      for (const member of members) {
        const localH = utcToLocalHour(member.city.tz, utcH);
        if (localH === null || getHourType(localH) !== 'work') {
          allWorking = false;
          break;
        }
      }
      if (allWorking) overlapCounts[utcH] = members.length;
    }

    // Find best contiguous window
    let bestStart = -1;
    let bestLength = 0;
    let currentStart = -1;
    let currentLength = 0;

    for (let h = 0; h < 48; h++) {
      const hour = h % 24;
      if (overlapCounts[hour] === members.length) {
        if (currentLength === 0) currentStart = hour;
        currentLength++;
        if (currentLength > bestLength) {
          bestLength = currentLength;
          bestStart = currentStart;
        }
      } else {
        currentLength = 0;
      }
    }

    if (bestLength === 0) {
      // No full overlap — find partial overlap
      let maxOverlap = 0;
      let bestHour = 0;
      for (let utcH = 0; utcH < 24; utcH++) {
        let count = 0;
        for (const member of members) {
          const localH = utcToLocalHour(member.city.tz, utcH);
          if (localH !== null && getHourType(localH) === 'work') count++;
        }
        if (count > maxOverlap) {
          maxOverlap = count;
          bestHour = utcH;
        }
      }

      if (maxOverlap === 0) {
        suggestionText.innerHTML = '⚠️ No overlapping work hours found. Consider flexible scheduling or async communication.';
      } else {
        const windowEnd = (bestHour + Math.min(selectedDuration / 60, 24)) % 24;
        const timesStr = members.map(m => {
          const h = utcToLocalHour(m.city.tz, bestHour);
          return `${m.city.flag} ${formatHour(h)}`;
        }).join(' · ');
        suggestionText.innerHTML = `⚡ Partial overlap: <strong>${maxOverlap}/${members.length}</strong> members available. Try UTC ${formatHour(bestHour)}: ${timesStr}`;
      }
    } else {
      const windowEnd = (bestStart + Math.min(Math.ceil(selectedDuration / 60), bestLength)) % 24;
      const timesStr = members.map(m => {
        const h = utcToLocalHour(m.city.tz, bestStart);
        return `${m.city.flag} ${formatHour(h)}`;
      }).join(' · ');
      suggestionText.innerHTML = `✅ All <strong>${members.length} members</strong> are in work hours at <strong>UTC ${formatHour(bestStart)}–${formatHour(windowEnd)}</strong>: ${timesStr}`;
    }
  }

  function formatHour(h) {
    if (h === 0 || h === 24) return '12:00 AM';
    if (h === 12) return '12:00 PM';
    if (h < 12) return `${h}:00 AM`;
    return `${h - 12}:00 PM`;
  }

  // ---- Duration Buttons ----
  function bindEvents() {
    addBtn.addEventListener('click', addMember);
    
    memberNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addMember();
    });

    themeToggle.addEventListener('click', toggleTheme);

    // Duration buttons
    $$('.duration-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.duration-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDuration = parseInt(btn.dataset.minutes);
        meetingDuration = selectedDuration;
        renderSuggestion();
      });
    });

    // Remove member buttons (event delegation)
    timelineRowsEl.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        removeMember(parseInt(removeBtn.dataset.remove));
      }
    });

    // Drag to select meeting time
    let isDragging = false;
    let dragStartX = 0;
    let dragStartBar = null;

    timelineRowsEl.addEventListener('mousedown', (e) => {
      const bar = e.target.closest('.timeline-bar-container');
      if (!bar || e.target.closest('.remove-btn')) return;
      isDragging = true;
      dragStartBar = bar;
      dragStartX = e.clientX;
      selectionOverlay.classList.remove('hidden');
      updateSelection(e);
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updateSelection(e);
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        // Keep selection visible
      }
    });

    // Touch support
    timelineRowsEl.addEventListener('touchstart', (e) => {
      const bar = e.target.closest('.timeline-bar-container');
      if (!bar || e.target.closest('.remove-btn')) return;
      isDragging = true;
      dragStartBar = bar;
      dragStartX = e.touches[0].clientX;
      selectionOverlay.classList.remove('hidden');
      updateSelection(e.touches[0]);
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      updateSelection(e.touches[0]);
    }, { passive: true });

    document.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  function updateSelection(e) {
    const rect = timelineContainer.getBoundingClientRect();
    const timelineHoursEl2 = $('#timelineHours');
    const hoursRect = timelineHoursEl2.getBoundingClientRect();
    
    const startX = dragStartX;
    const endX = e.clientX;
    const left = Math.min(startX, endX) - hoursRect.left;
    const width = Math.abs(endX - startX);
    
    const totalWidth = hoursRect.width;
    const hourWidth = totalWidth / 24;
    
    const startHour = Math.max(0, Math.min(23, Math.floor(left / hourWidth)));
    const endHour = Math.max(0, Math.min(23, Math.floor((left + width) / hourWidth)));
    
    if (width < 5) return; // Too small

    selectionOverlay.style.left = `${Math.max(0, left)}px`;
    selectionOverlay.style.width = `${Math.min(width, totalWidth - Math.max(0, left))}px`;
    selectionOverlay.style.top = '0';

    // Show selection info
    const durHours = Math.max(1, endHour - startHour + 1);
    selectionInfo.classList.remove('hidden');
    
    const details = members.map(m => {
      const localStart = utcToLocalHour(m.city.tz, startHour);
      const localEnd = utcToLocalHour(m.city.tz, endHour);
      return `${m.city.flag} ${m.name}: ${formatHour(localStart)} – ${formatHour((localEnd + 1) % 24)}`;
    }).join(' · ');
    
    selectionDetails.innerHTML = `UTC ${formatHour(startHour)}–${formatHour((endHour + 1) % 24)} (${durHours}h) · ${details}`;
  }

  // ---- Helpers ----
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ---- Start ----
  document.addEventListener('DOMContentLoaded', init);
})();
