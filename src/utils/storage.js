export const saveSubmission = (submission) => {
  const key = 'icacset_submissions';
  const existing = JSON.parse(localStorage.getItem(key) || '[]');
  existing.unshift({ id: Date.now(), ...submission });
  localStorage.setItem(key, JSON.stringify(existing));
  return existing[0];
};

export const getSubmissions = () => {
  return JSON.parse(localStorage.getItem('icacset_submissions') || '[]');
};

export const saveRegistration = (reg) => {
  const key = 'icacset_registrations';
  const existing = JSON.parse(localStorage.getItem(key) || '[]');
  const record = { id: Date.now(), invoice: `INV-${Date.now()}`, ...reg };
  existing.unshift(record);
  localStorage.setItem(key, JSON.stringify(existing));
  return record;
};

export const getRegistrations = () => {
  return JSON.parse(localStorage.getItem('icacset_registrations') || '[]');
};
