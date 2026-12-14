const car = {
    speedometer: 13
}

// Task is require to implement Fluent-interface API design pattern to this object
// But it also applied it to getSpeedometer method, which is misunderstanding as i think
// Cause i cannot return speedometer and this at the same time
Object.assign(car, {
    setSpeedometer(speedometer) {
        if (speedometer < 0) return this

        this.speedometer = speedometer
        return this
    },
    getSpeedometer() {
        return this.speedometer
    },
    clearSpeedomenter() {
        this.speedometer = 0
        return this
    }
});

car.setSpeedometer(200)
    .setSpeedometer(300)
    .clearSpeedomenter()

console.log(car.speedometer)