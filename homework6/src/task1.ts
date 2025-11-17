type Ticket = {
	 destination: string;
	 price: number;
	 passengerName: string;
	 date: Date;
};

function checkIfIsTicket(obj: unknown): obj is Ticket {
	 return (
		!!obj &&
		(typeof obj === 'object') &&
		('destination' in obj) &&
		('price' in obj) &&
		('passengerName' in obj) &&
		('date' in obj)
		);
	}

function assertIsTicket(obj: unknown): asserts obj is Ticket {
	 if (
		typeof obj !== 'object' ||
		obj === null ||
		!['destination', 'price', 'passengerName', 'date'].every(key => key in obj)
	) {
		throw new Error('Object is not of type Ticket');
		}	
	}

const maybeTicket: unknown = {
	 destination: 'Kyiv',
	 price: 150,
	 passengerName: 'John Doe',
	 date: new Date('2025-07-11'),
};

const notATicket: unknown = {
	 destination: 'Kyiv',
	 price: 150,
};

console.log(`checkIfIsTicket({
	destination: 'Kyiv',
	price: 150,
	passengerName: 'John Doe',
	ate: new Date('2025-07-11')
	}: `, checkIfIsTicket(maybeTicket)); 

console.log(checkIfIsTicket(notATicket));	

console.log(assertIsTicket(maybeTicket));
console.log(assertIsTicket(notATicket)); 	