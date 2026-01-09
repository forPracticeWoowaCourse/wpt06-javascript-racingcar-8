import {MissionUtils} from "@woowacourse/mission-utils/src";

class Car {
    #name
    #position

    constructor(name) {
        this.#name = name;
        this.#position = 0;
    }

    tryMove() {
        if (MissionUtils.Random.pickNumberInRange(0, 9) >= 4) this.#position++;
    }

    getPosition() {
        return this.#position;
    }
}

export default Car;