const storageKey = 'sea-x-fit.workouts';
const form = document.querySelector('#workout-form');
const history = document.querySelector('#history');
const empty = document.querySelector('#empty');
const status = document.querySelector('#status');
const dateFormatter = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short' });

let workouts = [];

function render() {
  history.replaceChildren();
  empty.hidden = workouts.length > 0;

  for (const { activity, minutes, date } of workouts) {
    const entry = document.createElement('li');
    entry.textContent = `${activity} · ${minutes} phút · ${dateFormatter.format(new Date(date))}`;
    history.append(entry);
  }
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (Array.isArray(saved)) {
    workouts = saved.filter((entry) =>
      entry && typeof entry.activity === 'string' &&
      Number.isInteger(entry.minutes) && Number.isFinite(Date.parse(entry.date))
    );
  }
} catch {
  status.textContent = 'Không thể đọc lịch sử tập luyện trên thiết bị này.';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const activity = data.get('activity').trim();
  const minutes = Number(data.get('minutes'));

  if (!activity) {
    status.textContent = 'Hãy nhập tên bài tập.';
    form.elements.activity.focus();
    return;
  }

  const updated = [{ activity, minutes, date: new Date().toISOString() }, ...workouts];
  try {
    localStorage.setItem(storageKey, JSON.stringify(updated));
  } catch {
    status.textContent = 'Không thể lưu buổi tập trên thiết bị này.';
    return;
  }

  workouts = updated;
  form.reset();
  status.textContent = 'Đã lưu buổi tập.';
  render();
});

render();
