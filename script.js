let hour = 0;
let minute = 0;
let second = 0;
let millisecond = 0;

let interval = null;

let elementHour = document.querySelector(".hour");
let elementMinute = document.querySelector(".minute");
let elementSecond = document.querySelector(".second");
let elementMillisecond = document.querySelector(".millisecond");

function updateElement () {
    elementMillisecond.textContent = formatMillisecond(millisecond)
    elementMinute.textContent = format(minute)
    elementSecond.textContent = format(second)
    elementHour.textContent = format(hour)
}

function handleStart() {
    interval = setInterval(() => {
        millisecond += 10
        updateElement()

        if(millisecond === 1000){
            millisecond = 0
            second++
            updateElement()
        }

        if(second === 60){
            second = 0
            minute ++
            updateElement()
        }

        if(minute === 60){
            minute = 0
            hour ++
            updateElement()
        }

    }, 10)

}

function handleStop() {
    clearInterval(interval)
}

function handleReset() {
    handleStop()

    millisecond = 0
    second = 0
    minute = 0
    hour = 0

    updateElement()
}

function format(value) {
    return value < 10 ? "0" + value : value
}

function formatMillisecond(value){
    return value < 100 ? "0" + value : value
}