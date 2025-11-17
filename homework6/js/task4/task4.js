let event1 = {
    type: 'Meeting',
    participants: ['Alice', 'Bob'],
    importance: 'Mandatory'
};
console.log('Event 1:', event1);
let event2 = {
    type: 'Deadline',
    dueDate: new Date('2025-12-31'),
    importance: 'Mandatory'
};
console.log('Event 2:', event2);
let event3 = {
    type: 'Reminder',
    note: 'Buy groceries',
    importance: 'Optional'
};
console.log('Event 3:', event3);
export {};
