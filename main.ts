radio.setFrequencyBand(9) //O<->83
radio.setTransmitPower(4) //0<->7 dBm
radio.setGroup(64) //0<->255
type States= "end" ;"ready"; "running" 

input.onButtonPressed(Button.A, function() {
    radio.sendValue("start", 0)
})
radio.onReceivedValue(function(name: string, value: number) {
    if (name === "start" && value === 0){}
})