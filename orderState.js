// Базовый класс состояния
class OrderState {
    constructor(name) {
        this.name = name;
    }

    pay(order) { throw new Error(`Нельзя оплатить заказ в состоянии: ${this.name}`); }
    ship(order) { throw new Error(`Нельзя отправить заказ в состоянии: ${this.name}`); }
    deliver(order) { throw new Error(`Нельзя доставить заказ в состоянии: ${this.name}`); }
    cancel(order) { throw new Error(`Нельзя отменить заказ в состоянии: ${this.name}`); }
}

// Конкретные состояния
class CreatedState extends OrderState {
    constructor() {
        super('Created');
    }

    pay(order) {
        order.setState(new PaidState());
        order.addToHistory('pay');
    }

    cancel(order) {
        order.setState(new CancelledState());
        order.addToHistory('cancel');
    }
}

class PaidState extends OrderState {
    constructor() {
        super('Paid');
    }

    ship(order) {
        order.setState(new ShippedState());
        order.addToHistory('ship');
    }

    cancel(order) {
        // Возвращаем деньги при отмене
        order.user.balance += order.totalAmount;
        order.setState(new CancelledState());
        order.addToHistory('cancel', 'Возврат средств');
    }
}

class ShippedState extends OrderState {
    constructor() {
        super('Shipped');
    }

    deliver(order) {
        order.setState(new DeliveredState());
        order.addToHistory('deliver');
    }
}

class DeliveredState extends OrderState {
    constructor() {
        super('Delivered');
    }
}

class CancelledState extends OrderState {
    constructor() {
        super('Cancelled');
    }
}

module.exports = {
    OrderState,
    CreatedState,
    PaidState,
    ShippedState,
    DeliveredState,
    CancelledState
};