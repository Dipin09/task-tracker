const STORAGE_KEY = "tasks";

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

export const mockApi = {
  async getTasks() {
    await delay();
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  },

  async saveTasks(tasks) {
    await delay();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return tasks;
  },
};
