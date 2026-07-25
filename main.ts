let distancia = 0
basic.forever(function () {
    distancia = sonar.ping(
    DigitalPin.P0,
    DigitalPin.P1,
    PingUnit.Centimeters
    )
    if (distancia == 15) {
        radio.sendString("GOL1")
        basic.showString("GOOOOLLLL")
    }
})
