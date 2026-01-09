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

    findWinners() {
        const maxPosition = Math.max(...this.#cars.map(p => p.getPosition()));
        return this.#cars.filter(p => p.getPosition() === maxPosition);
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