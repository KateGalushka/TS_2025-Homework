import CashManager from './cashManager.js';

const cashManager = new CashManager();


cashManager.set('user1', { name: 'Alice', age: 30 }, 5000); 
cashManager.set('user2', { name: 'Bob', age: 25 }, 2000);

console.log('user1', cashManager.get('user1'));
console.log('user2:', cashManager.get('user2'));
console.log('user3 (not set):', cashManager.get('user3'));