const Order = require('./order');
const User = require('./user');

// Менеджер заказов
class OrderManager {
    constructor() {
        this.orders = new Map();
        this.users = new Map();
    }

    createUser(id, name, balance = 1000) {
        const user = new User(id, name, balance);
        this.users.set(id, user);
        return user;
    }

    createOrder(id, userId) {
        const user = this.users.get(userId);
        if (!user) throw new Error('Пользователь не найден');

        const order = new Order(id, user);
        this.orders.set(id, order);
        return order;
    }

    getOrder(id) {
        const order = this.orders.get(id);
        if (!order) throw new Error('Заказ не найден');
        return order;
    }

    getAllOrders() {
        return Array.from(this.orders.values());
    }

    getOrdersByStatus(status) {
        return this.getAllOrders().filter(order => order.getStatus() === status);
    }
}

module.exports = OrderManager;