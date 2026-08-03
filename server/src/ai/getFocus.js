function daysFromToday(dateInput) {
     const today = new Date();
     today.setHours(0, 0, 0, 0);
     const dateObj = dateInput instanceof Date ? dateInput : new Date(dateInput);
     const target = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
     const diffMs = target - today;
     return Math.round(diffMs / (1000 * 60 * 60 * 24));
   }

function deadlineReason(item) {
  const days = daysFromToday(item.deadline);
  if (days < 0) return `Overdue by ${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'}`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `Due in ${days} days`;
}

function stalenessReason(item) {
  const created = new Date(item.created_at);
  const days = Math.floor((new Date() - created) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "One of your most recently added items";
  return `Sitting untouched for ${days} day${days === 1 ? '' : 's'} — the longest of your items`;
}

function getFocus(items) {
  if (!items || items.length === 0) {
    return { empty: true, groups: [], focus: [] };
  }

  const withDeadline = items
    .filter((i) => i.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const withoutDeadline = items
    .filter((i) => !i.deadline)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

  const focus = [];
  const usedIds = new Set();

  for (const item of withDeadline) {
    if (focus.length >= 3) break;
    focus.push({ itemId: item.id, reason: deadlineReason(item) });
    usedIds.add(item.id);
  }

  for (const item of withoutDeadline) {
    if (focus.length >= 5) break;
    if (usedIds.has(item.id)) continue;
    focus.push({ itemId: item.id, reason: stalenessReason(item) });
    usedIds.add(item.id);
  }

  const typeLabels = { task: 'Tasks', note: 'Notes', link: 'Links' };
  const groupsMap = { task: [], note: [], link: [] };
  for (const item of items) {
    if (groupsMap[item.type]) groupsMap[item.type].push(item.id);
  }

  const groups = Object.entries(groupsMap)
    .filter(([, ids]) => ids.length > 0)
    .map(([type, ids]) => ({ label: typeLabels[type], itemIds: ids }));

  return { empty: false, groups, focus };
}

module.exports = getFocus;