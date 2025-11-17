export type Event = 'Meeting' | 'Deadline' | 'Reminder';

export type Importance = 'Mandatory' | 'Optional';

export type CalendarEvent =
	| { type: 'Meeting'; participants: string[] } & { importance: Importance }
	| { type: 'Deadline'; dueDate: Date } & { importance: Importance }
	| { type: 'Reminder'; note: string } & { importance: Importance };