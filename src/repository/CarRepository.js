class CarRepository {
    #cars

    constructor() {
        this.#cars = []
    }

    save(car) {
        this.#cars.push(car);
    }

    tryMoveAll() {
        this.#cars.forEach(v => v.tryMove());
    }

    findAll() {
        return [...this.#cars];
    }

    count() {
        return this.#cars.length;
    }

    clear() {
        this.#cars = [];
    }
}

export default CarRepository;