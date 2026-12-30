$ = q => document.querySelector(q);

let newyear = new Date(2027, 0, 1);
let refresher;

// newyear = new Date();

function refresh() {
    const now = new Date ();
    let diff = newyear - now;
    if (diff < 0) {
        clearInterval(refresher)
        $('#timeContainer').style.display = 'none'
        fireworksSetup()
    }
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / ( 1000 * 60 *  60));
    let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((diff % (1000 * 60)) / 1000);
    let s = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    if (days > 0 || hours > 0) {
        s = `${hours.toString().padStart(2, '0')}:${s}`
    }
    if (days > 0) {
        s = `${days}:${s}`
    }
    $('#time').innerHTML = s
}

function setup() {
    refresher = setInterval(refresh,100)
}