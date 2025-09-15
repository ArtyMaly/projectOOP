const { CreatedState } = require('./orderState');

// Класс заказа
class Order {
    constructor(id, user) {
        this.id = id;
        this.user = user;
        this.state = new CreatedState();
        this.items = [];
        this.totalAmount = 0;
        this.history = [];
        this.addToHistory('create');
    }

    setState(newState) {
        this.state = newState;
    }

    addToHistory(action, note = '') {
        this.history.push({
            action,
            state: this.state.name,
            timestamp: new Date().toISOString(),
            note
        });
    }

    addItem(product, quantity, price) {
        if (this.state.name !== 'Created') {
            throw new Error('Можно добавлять товары только в созданный заказ');
        }

        this.items.push({ product, quantity, price });
        this.totalAmount += quantity * price;
    }

    // Методы, делегируемые состоянию
    pay() {
        if (this.user.balance < this.totalAmount) {
            throw new Error('Недостаточно средств на счете');
        }
        this.user.balance -= this.totalAmount;
        this.state.pay(this);
    }

    ship() {
        this.state.ship(this);
    }

    deliver() {
        this.state.deliver(this);
    }

    cancel() {
        this.state.cancel(this);
    }

    getStatus() {
        return this.state.name;
    }

    getHistory() {
        return this.history;
    }
}

module.exports = Order;