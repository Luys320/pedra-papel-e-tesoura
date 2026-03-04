input.onGesture(Gesture.Shake, function () {
    Jogada = randint(1, 3)
    if (Jogada == 0) {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # # # .
            . # # # .
            . . . . .
            `)
    }
    if (Jogada == 2) {
        basic.showLeds(`
            . . . . .
            # # # # #
            # # # # #
            # # # # #
            . . . . .
            `)
    }
    if (Jogada == 3) {
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            . # . # .
            `)
    }
})
let Jogada = 0
Jogada = 0
basic.forever(function () {
	
})
