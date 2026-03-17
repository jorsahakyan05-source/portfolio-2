const begin = document.querySelector('.begin');
const one = document.querySelector('.one');
const open_closed = document.querySelector('.open');
const rotate = document.querySelector('.rotate');
const square = document.querySelectorAll('.square');
const section = document.querySelectorAll('section');
const my_money = document.querySelector('.my_money');

// Ինչպես Փոփոխել Գումարններին > Ամեն Անգամ F5 Սեխմելուց;
var chip = 700 + Math.ceil((Math.random() * 750) * 20);
my_money.textContent = chip + 'Դ.';

// 1ին;
begin.onclick = function () {
    begin.style.transform = 'scale(5) translateY(-75px)';

    setTimeout(() => {
        begin.style.opacity = '0';
    }, 1000);

    setTimeout(() => {
        one.style.clipPath = "polygon(0 0, 100% 0, 100% 0, 0 0)";
    }, 2000);
}
// 1ին Վերջ;

// 2րդ;

// 1ին Անգամ Սեխեմլուց;
const comon = function () {
    rotate.style.top = "100%";
    open_closed.style.left = '0%';
    open_closed.style.top = '0%';
    open_closed.style.transform = 'translate(0%, 0%)';
    open_closed.textContent = 'Closed';
    square.forEach((elem, index) => {
        setTimeout(() => {
            elem.style.transform = `rotateX(calc(var(--w) * 24deg)) translateZ(345px)`;
        }, 500);
    });
    section[0].style.left = "0px";
    section[1].style.top = "0px";
    section[2].style.left = "0px";
}

// 2րդ Անգամ Սեխեմլուց;
const go = function () {
    rotate.style.top = "-100%";
    open_closed.style.left = '50%';
    open_closed.style.top = '50%';
    open_closed.style.transform = 'translate(-50%, -50%)';
    open_closed.textContent = 'Open';
    square.forEach((elem, index) => {
        elem.style.transform = `rotateX(calc(var(--w) * 0deg)) translateZ(0px)`;
    });
    section[0].style.left = '2000px';
    section[1].style.top = '2000px';
    section[2].style.left = '-2000px';
}

let count = 0;
open_closed.onclick = function () {
    count++;
    if (count === 1) {
        comon();
    }
    else {
        count = 0;
        go();
    }
}
// 2րդ Վերջ;

// Բոլոր Նկարնները ըստ տեղերի;
const array_winer = [24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336, 360];

rotate.onclick = function () {
    if (chip < 1500) {
        alert("Չկա Հաշվին Բավարար Գումար;");
        return false;
    }
    else {
        const a = Math.round(Math.random() * 2);
        const b = Math.round(Math.random() * 2);
        const c = Math.round(Math.random() * 2);

        section[0].style.transform = `rotateX(${array_winer[a] * 100}deg)`;
        section[1].style.transform = `rotateX(${array_winer[b] * 100}deg)`;
        section[2].style.transform = `rotateX(${array_winer[c] * 100}deg)`;

        if (a === b && b === c) {
            setTimeout(() => {
                go();
                chip += chip;
                my_money.textContent = chip + 'Դ․';
                open_closed.style.left = "200%";
            }, 3500);

            setTimeout(() => {
                winner();
            }, 5000);

            setTimeout(() => {
                comon();
                open_closed.style.left = "0%";
            }, 17000);
        }
        else {
            // Երբ Պարտվենք;
            chip -= 1500;
            my_money.textContent = chip + 'Դ․';
        }
    }
}

// Ծրագրել Ներքևից, կանչել վերևում;
const jack_one = document.createElement('div');
const jack_two = document.createElement('div');
jack_one.className = 'jack_one';
jack_two.className = 'jack_two';
jack_one.style.top = '-150%';
jack_two.style.right = '-100%';

function winner() {
    document.body.append(jack_one);
    document.body.append(jack_two);

    setTimeout(() => {
        jack_one.style.top = '50%';
        jack_two.style.right = '0%';
    }, 1000);

    let begin = setInterval(() => {
        const cent = document.createElement("img");
        document.body.append(cent);
        cent.src = "winner/cent.gif";
        cent.className = "cent";
        cent.style.left = Math.round(Math.random() * 95) + "%";
        cent.style.width = Math.round(Math.random() * 75) + "px";

        setTimeout(() => {
            cent.style.top        = "2500px";
            cent.style.transition = Math.round(Math.random() * 3) +'s';
        }, 1000);

        setTimeout(() => {
            cent.remove();
        }, 5000);
    }, 30);

    setTimeout(() => {
        jack_one.style.top = '-150%';
        jack_two.style.right = '-100%';
        clearInterval(begin);
    }, 11000);

}




