class CarRepository {
    #cars

    constructor() {
        this.#cars = []
    }

    save(car) {
        this.#cars.push(car);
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