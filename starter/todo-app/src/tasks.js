const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (trimmedTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  const isValidDue = value => {
    if (value === null) {
      return true;
    }
    if (typeof value !== 'string') {
      return false;
    }
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) {
      return false;
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const date = new Date(0);
    date.setUTCFullYear(year, month - 1, day);
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  };

  if (!isValidDue(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }

  let maxId = 0;
  for (const task of list) {
    const idMatch = /^T(\d+)$/.exec(task.id);
    if (idMatch) {
      const num = Number(idMatch[1]);
      if (num > maxId) {
        maxId = num;
      }
    }
  }

  const newTask = {
    id: `T${maxId + 1}`,
    title: trimmedTitle,
    due,
    done: false,
  };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
