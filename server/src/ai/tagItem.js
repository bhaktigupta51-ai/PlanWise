const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

function nextWeekday(targetDayName) {
  const targetIndex = WEEKDAYS.indexOf(targetDayName.toLowerCase());
  if (targetIndex === -1) return null;
  const today = new Date();
  const todayIndex = today.getDay();
  let daysAhead = targetIndex - todayIndex;
  if (daysAhead <= 0) daysAhead += 7;
  const result = new Date(today);
  result.setDate(today.getDate() + daysAhead);
  return result.toISOString().slice(0, 10);
}

function findDeadline(text) {
  const lower = text.toLowerCase();

  if (/\btomorrow\b/.test(lower)) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }
  if (/\btoday\b/.test(lower)) {
    return new Date().toISOString().slice(0, 10);
  }
  for (const day of WEEKDAYS) {
    if (lower.includes(day)) {
      return nextWeekday(day);
    }
  }
  return null;
}

function tagItem(rawText) {
  const text = rawText.trim();
  const lower = text.toLowerCase();

  const urlPattern = /(https?:\/\/|www\.)[^\s]+/i;
  if (urlPattern.test(text)) {
    return { type: 'link', deadline: null };
  }

  const taskWords = ['finish', 'submit', 'call', 'email', 'send', 'complete', 'meet', 'due', 'deadline', 'buy', 'pay', 'schedule', 'book', 'review', 'fix', 'update', 'prepare', 'clean', 'pick up', 'renew'];
  const deadline = findDeadline(text);
  const hasTaskWord = taskWords.some((w) => lower.includes(w));

  if (deadline || hasTaskWord) {
    return { type: 'task', deadline };
  }

  return { type: 'note', deadline: null };
}

module.exports = tagItem;