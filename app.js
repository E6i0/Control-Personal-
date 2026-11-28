const STORAGE_KEY = "control_personal_11_areas_v1";
let editingMissionKey = null; // Formato: "areaId::missionIndex"

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getMonthKey() {
  return new Date().toISOString().slice(0, 7);
}

function cloneDefaultMissions() {
  return JSON.parse(JSON.stringify(MISSIONS_BY_AREA));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    return {
      areas: parsed.areas || INITIAL_AREAS.map((a, idx) => ({ ...a, rank: idx + 1 })),
      missions: parsed.missions || cloneDefaultMissions(),
      logs: parsed.logs || [],
      monthHistory: parsed.monthHistory || []
    };
  }
  return {
    areas: INITIAL_AREAS.map((a, idx) => ({ ...a, rank: idx + 1 })),
    missions: cloneDefaultMissions(),
    logs: [],
    monthHistory: []
  };
}

let state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function addMissionLog(areaId, missionIndex, minutes) {
  const area = state.areas.find((a) => a.id === areaId);
  if (!area) return;
  const today = getTodayKey();
  const month = getMonthKey();

  state.logs.push({
    date: today,
    month,
    areaId,
    missionIndex,
    minutes,
    points: area.basePoints
  });

  saveState();
  render();
}

function subtractFiveMinutes(areaId) {
  const month = getMonthKey();
  const monthAreaLogs = state.logs.filter((l) => l.month === month && l.areaId === areaId);
  const currentMinutes = monthAreaLogs.reduce((acc, item) => acc + item.minutes, 0);

  if (currentMinutes <= 0) return;

  let remainingToDeduct = Math.min(5, currentMinutes);

  for (let i = state.logs.length - 1; i >= 0 && remainingToDeduct > 0; i--) {
    const item = state.logs[i];
    if (item.month === month && item.areaId === areaId && item.minutes > 0) {
      const removeFromItem = Math.min(remainingToDeduct, item.minutes);
      item.minutes -= removeFromItem;
      remainingToDeduct -= removeFromItem;
    }
  }

  saveState();
  render();
}

function startEditingMission(areaId, missionIndex) {
  editingMissionKey = `${areaId}::${missionIndex}`;
  render();
  const input = document.getElementById("inlineMissionInput");
  if (input) {
    input.focus();
    input.select();
  }
}

function cancelEditingMission() {
  editingMissionKey = null;
  render();
}

function saveEditedMission(areaId, missionIndex) {
  const input = document.getElementById("inlineMissionInput");
  if (!input) return;

  const trimmed = input.value.trim();
  if (!trimmed) return;

  if (!state.missions[areaId]) {
    state.missions[areaId] = [...(MISSIONS_BY_AREA[areaId] || [])];
  }

  state.missions[areaId][missionIndex] = trimmed;
  editingMissionKey = null;
  saveState();
  render();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function recalculateMonthlyPriorities() {
  const currentMonth = getMonthKey();
  const monthLogs = state.logs.filter((l) => l.month === currentMonth);

  const scored = state.areas.map((area) => {
    const areaLogs = monthLogs.filter((l) => l.areaId === area.id);
    const missionCount = areaLogs.length;
    const totalMinutes = areaLogs.reduce((acc, item) => acc + item.minutes, 0);
    const iim = missionCount * 10 + totalMinutes;
    return { ...area, missionCount, totalMinutes, iim };
  });

  scored.sort((a, b) => b.iim - a.iim);

  const pointBrackets = [15, 15, 12, 12, 12, 10, 10, 8, 8, 5, 5];

  state.monthHistory.push({
    closedAt: new Date().toISOString(),
    month: currentMonth,
    ranking: scored.map((s, idx) => ({
      rank: idx + 1,
      id: s.id,
      name: s.name,
      missionCount: s.missionCount,
      totalMinutes: s.totalMinutes,
      iim: s.iim,
      newPoints: pointBrackets[idx]
    }))
  });

  state.areas = scored.map((s, idx) => ({
    id: s.id,
    name: s.name,
    defaultMinutes: s.defaultMinutes,
    rank: idx + 1,
    basePoints: pointBrackets[idx]
  }));

  saveState();
  render();
  alert("Mes cerrado y prioridades recalculadas según cantidad de misiones y tiempo invertido.");
}

function calculateStreak11of11() {
  const byDate = {};
  state.logs.forEach((l) => {
    if (!byDate[l.date]) byDate[l.date] = new Set();
    byDate[l.date].add(l.areaId);
  });

  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (byDate[key] && byDate[key].size === 11) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function render() {
  const today = getTodayKey();
  const month = getMonthKey();
  const todayLogs = state.logs.filter((l) => l.date === today);
  const monthLogs = state.logs.filter((l) => l.month === month);

  const areasDoneToday = new Set(todayLogs.map((l) => l.areaId));
  const pointsToday = todayLogs.reduce((sum, l) => sum + l.points, 0);
  const monthMinutes = monthLogs.reduce((sum, l) => sum + l.minutes, 0);

  document.getElementById("areasTodayCount").textContent = `${areasDoneToday.size} / 11`;
  document.getElementById("pointsTodayCount").textContent = `${pointsToday} PTS`;
  document.getElementById("streakCount").textContent = `${calculateStreak11of11()} días`;
  document.getElementById("monthTimeCount").textContent = `${monthMinutes}m`;

  const container = document.getElementById("areasContainer");
  container.innerHTML = "";

  const sortedAreas = [...state.areas].sort((a, b) => a.rank - b.rank);

  sortedAreas.forEach((area, idx) => {
    const isDoneToday = areasDoneToday.has(area.id);
    const mLogs = monthLogs.filter((l) => l.areaId === area.id);
    const mCount = mLogs.length;
    const mMins = mLogs.reduce((sum, l) => sum + l.minutes, 0);
    const iim = mCount * 10 + mMins;
    const areaMissions = (state.missions && state.missions[area.id]) || MISSIONS_BY_AREA[area.id] || [];

    const card = document.createElement("article");
    card.className = `area-card ${isDoneToday ? "done-today" : ""}`;

    const missionsHtml = areaMissions
      .map((mText, mIdx) => {
        const currentKey = `${area.id}::${mIdx}`;
        const isEditing = editingMissionKey === currentKey;

        if (isEditing) {
          return `
            <div class="mission-item">
              <input
                id="inlineMissionInput"
                class="inline-edit-input"
                type="text"
                value="${escapeHtml(mText)}"
                onkeydown="if(event.key==='Enter'){saveEditedMission('${area.id}', ${mIdx});}else if(event.key==='Escape'){cancelEditingMission();}"
              />
              <div class="time-btns">
                <button class="time-btn save-btn" onclick="saveEditedMission('${area.id}', ${mIdx})">Guardar</button>
                <button class="time-btn" onclick="cancelEditingMission()">Cancelar</button>
              </div>
            </div>
          `;
        }

        return `
          <div class="mission-item">
            <span class="mission-text">${mIdx + 1}. ${escapeHtml(mText)}</span>
            <button class="edit-btn" title="Editar misión" onclick="startEditingMission('${area.id}', ${mIdx})">✎</button>
            <div class="time-btns">
              <button class="time-btn time-btn-minus" title="Restar 5 min del mes" onclick="subtractFiveMinutes('${area.id}')">-5m</button>
              <button class="time-btn" onclick="addMissionLog('${area.id}', ${mIdx}, 5)">+5m</button>
              <button class="time-btn" onclick="addMissionLog('${area.id}', ${mIdx}, 15)">+15m</button>
              <button class="time-btn" onclick="addMissionLog('${area.id}', ${mIdx}, 30)">+30m</button>
            </div>
          </div>
        `;
      })
      .join("");

    card.innerHTML = `
      <div class="area-header">
        <span class="area-title">#${idx + 1} ${escapeHtml(area.name)}</span>
        <span class="badge-pts">${area.basePoints} PTS</span>
      </div>
      <div class="area-stats">
        Hoy: ${isDoneToday ? "✅ Presente" : "⏳ Pendiente"} · Mes: ${mCount} misiones · ${mMins}m (IIM ${iim})
      </div>
      <div class="mission-list">${missionsHtml}</div>
    `;

    container.appendChild(card);
  });
}

document.getElementById("closeMonthBtn").addEventListener("click", recalculateMonthlyPriorities);

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `control-personal-${getTodayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const imported = JSON.parse(reader.result);
    state = {
      areas: imported.areas || INITIAL_AREAS.map((a, idx) => ({ ...a, rank: idx + 1 })),
      missions: imported.missions || cloneDefaultMissions(),
      logs: imported.logs || [],
      monthHistory: imported.monthHistory || []
    };
    saveState();
    render();
  };
  reader.readAsText(file);
});

render();
