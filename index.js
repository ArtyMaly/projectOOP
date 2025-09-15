const OrderManager = require('./orderManager');
const readline = require('readline');

// CLI интерфейс
function startCLI() {
    const manager = new OrderManager();
    
    // Создаем тестового пользователя
    manager.createUser('user1', 'Иван Иванов', 5000);
    
    console.log('=== Система управления заказами ===');
    console.log('Доступные команды:');
    console.log('create [orderId] - создать заказ');
    console.log('add [orderId] [product] [quantity] [price] - добавить товар');
    console.log('pay [orderId] - оплатить заказ');
    console.log('ship [orderId] - отправить заказ');
    console.log('deliver [orderId] - доставить заказ');
    console.log('cancel [orderId] - отменить заказ');
    console.log('status [orderId] - статус заказа');
    console.log('history [orderId] - история заказа');
    console.log('user [userId] - информация о пользователе');
    console.log('exit - выход');
    console.log('');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    function prompt() {
        rl.question('> ', (command) => {
            const parts = command.split(' ');
            const cmd = parts[0];
            const args = parts.slice(1);

            try {
                switch (cmd) {
                    case 'create':
                        const order = manager.createOrder(args[0], 'user1');
                        console.log(`Заказ ${order.id} создан`);
                        break;

                    case 'add':
                        const orderToAdd = manager.getOrder(args[0]);
                        orderToAdd.addItem(args[1], parseInt(args[2]), parseInt(args[3]));
                        console.log(`Товар добавлен. Сумма: ${orderToAdd.totalAmount}`);
                        break;

                    case 'pay':
                        const orderToPay = manager.getOrder(args[0]);
                        orderToPay.pay();
                        console.log(`Заказ оплачен. Баланс: ${orderToPay.user.balance}`);
                        break;

                    case 'ship':
                        const orderToShip = manager.getOrder(args[0]);
                        orderToShip.ship();
                        console.log('Заказ отправлен');
                        break;

                    case 'deliver':
                        const orderToDeliver = manager.getOrder(args[0]);
                        orderToDeliver.deliver();
                        console.log('Заказ доставлен');
                        break;

                    case 'cancel':
                        const orderToCancel = manager.getOrder(args[0]);
                        orderToCancel.cancel();
                        console.log('Заказ отменен');
                        break;

                    case 'status':
                        const orderStatus = manager.getOrder(args[0]);
                        console.log(`Статус: ${orderStatus.getStatus()}`);
                        break;

                    case 'history':
                        const orderHistory = manager.getOrder(args[0]);
                        console.log('История заказа:');
                        orderHistory.getHistory().forEach(entry => {
                            console.log(`  [${entry.timestamp}] ${entry.action} -> ${entry.state} ${entry.note ? `(${entry.note})` : ''}`);
                        });
                        break;

                    case 'user':
                        const user = manager.users.get(args[0]);
                        if (user) {
                            console.log(`Пользователь: ${user.name}, Баланс: ${user.balance}`);
                        } else {
                            console.log('Пользователь не найден');
                        }
                        break;
                 
                    case 'exit':
                        rl.close();
                        return;

                    default:
                        console.log('Неизвестная команда');
                }
            } catch (error) {
                console.error(`Ошибка: ${error.message}`);
            }

            prompt();
        });
    }

    prompt();
}

// Запуск программы
if (require.main === module) {
   
  startCLI();
}