// - створити щонайменше 3 функції конструктори (класи), Можна застосовувати, навіть бажано, ES6 синтаксис

class Product {
    constructor(id, title, price) {
        this.id = id
        this.title = title
        this.price = price
    }

    getFormattedPrice() {
        return `${this.price.toFixed(2)} UAH`
    }
}

class Cart {
    constructor() {
        this.items = []
    }

    addItem(product, quantity = 1) {
        this.items.push({ product, quantity })
    }

    getTotal() {
        return this.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
    }
}

class Order {
    constructor(orderId, cart) {
        this.orderId = orderId
        this.items = [...cart.items]
        this.totalAmount = cart.getTotal()
        this.status = 'new'
    }

    confirm() {
        this.status = 'confirmed'
        return `Order #${this.orderId} for ${this.totalAmount} UAH has been confirmed.`
    }
}

const laptop = new Product(1, 'Laptop', 32000)
console.log(laptop.getFormattedPrice())

const cart = new Cart()
cart.addItem(laptop, 1)
console.log(cart.getTotal())

const order = new Order(101, cart)
console.log(order.confirm())

// - проілюструвати на прикладі трьох і більше класах прототипне наслідування в JS

class BaseRepository {
    constructor(entityName) {
        if (new.target === BaseRepository) {
            throw new Error('Cannot instantiate abstract class BaseRepository')
        }
        this.entityName = entityName
    }

    getAll() {
        throw new Error('Method must be realized in derived class')
    }

    getById(id) {
        throw new Error('Method must be realized in derived class')
    }

    save(entity) {
        throw new Error('Method must be realized in derived class')
    }
}

class InMemoryRepository extends BaseRepository {
    constructor(entityName) {
        super(entityName)
        this.storage = new Map()
    }

    getAll() {
        return Array.from(this.storage.values())
    }

    getById(id) {
        return this.storage.get(id) || null
    }

    save(entity) {
        if (entity.id === null || entity.id === undefined) {
            throw new Error(`Entity ${this.entityName} must have an id property`)
        }
        this.storage.set(entity.id, entity)
        return entity
    }

    delete(id) {
        return this.storage.delete(id)
    }
}

class UserRepository extends InMemoryRepository {
    constructor() {
        super('User')
    }

    findByEmail(email) {
        return this.getAll().find(user => user.email === email) || null
    }
}

class ProductRepository extends InMemoryRepository {
    constructor() {
        super('Product')
    }

    findByMaxPrice(maxPrice) {
        return this.getAll().filter(product => product.price <= maxPrice)
    }
}

const userRepo = new UserRepository()
userRepo.save({ id: 1, name: 'Taras', email: 'taras@example.com' })
userRepo.save({ id: 2, name: 'Maria', email: 'maria@example.com' })

console.log(userRepo.findByEmail('maria@example.com'))
console.log(userRepo.getAll())

const productRepo = new ProductRepository()
productRepo.save({ id: 10, title: 'Mouse', price: 800 })
productRepo.save({ id: 11, title: 'Monitor', price: 9500 })

console.log(productRepo.findByMaxPrice(1000))

console.log(userRepo instanceof UserRepository)
console.log(userRepo instanceof InMemoryRepository)
console.log(userRepo instanceof BaseRepository)
console.log(userRepo instanceof Object)

console.log(Object.getPrototypeOf(UserRepository.prototype) === InMemoryRepository.prototype)
console.log(Object.getPrototypeOf(InMemoryRepository.prototype) === BaseRepository.prototype)