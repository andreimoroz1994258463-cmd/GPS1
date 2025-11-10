// utils/logger.js
export class EventLogger {
  constructor() {
    this.events = [];
  }

  log(type, message, data = {}) {
    const event = {
      id: Date.now(),
      type,
      message,
      timestamp: new Date().toLocaleTimeString('ru-RU'),
      data
    };
    this.events.unshift(event); // Новые события в начало
    if (this.events.length > 50) this.events.pop(); // Максимум 50 событий
    return event;
  }

  getEvents() {
    return this.events;
  }

  clear() {
    this.events = [];
  }
}