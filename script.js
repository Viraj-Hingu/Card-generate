let addnote = document.querySelector("#add-note");
let form = document.querySelector(".form-container");
let closeForm = document.querySelector(".closeForm");
let formm = document.querySelector("form");

let upBtn = document.querySelector("#upBtn");
let downBtn = document.querySelector("#downBtn");

addnote.addEventListener("click", function () {
    form.style.display = "inline";
});

closeForm.addEventListener("click", function () {
    form.style.display = "none";
});

function savetasks(obj) {

    if (localStorage.getItem("tasks") === null) {
        let oldtask = [];
        oldtask.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldtask));
    } else {
        let oldtask = localStorage.getItem("tasks");
        oldtask = JSON.parse(oldtask);
        oldtask.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldtask));
    }
}
form.addEventListener("submit", function (val) {
    val.preventDefault();

    let ImageURL = document.querySelector(".ImageURL").value.trim();
    let FullName = document.querySelector(".FullName").value.trim();
    let HomeTown = document.querySelector(".HomeTown").value.trim();
    let Purpose = document.querySelector(".Purpose").value.trim();
    let categoryChecked = document.querySelector('input[name="category"]:checked');

    if (ImageURL === "") {
        alert("Please Enter URL");
        return;
    }
    if (FullName === "") {
        alert("Please Enter Full Name");
        return;
    }
    if (HomeTown === "") {
        alert("Please Enter Home Town");
        return;
    }
    if (Purpose === "") {
        alert("Please Enter Purpose");
        return;
    }
    if (!categoryChecked) {
        alert("Please Select a Category");
        return;
    }
    console.log("Saved successfully!");
    formm.reset();
    form.style.display = "none";

    savetasks({
        ImageURL,
        FullName,
        HomeTown,
        Purpose,
        category: categoryChecked.value
    })
    formm.reset();
    formm.style.display = "none";
});
function adddata() {
    let alltask = JSON.parse(localStorage.getItem("tasks")) || [];
    let stack = document.querySelector(".stack");

    alltask.forEach(task => {

        let card = document.createElement("div");
        card.classList.add("card");


        let img = document.createElement("img");
        img.src = task.ImageURL;
        img.alt = "Avatar";
        img.classList.add("avatar");
        card.appendChild(img);


        let carddetails = document.createElement("div");
        carddetails.classList.add("card-details");

        let h2 = document.createElement("h2");
        h2.innerText = task.FullName;
        carddetails.appendChild(h2);

        let info = document.createElement("div");
        info.classList.add("info");

        let row1 = document.createElement("div");
        row1.classList.add("info-row");
        let homeSpan = document.createElement("span");
        homeSpan.classList.add("home");
        homeSpan.innerText = task.HomeTown;
        let citySpan = document.createElement("span");
        citySpan.classList.add("city");
        citySpan.innerText = task.Purpose;
        row1.appendChild(homeSpan);
        row1.appendChild(document.createElement("br"));
        row1.appendChild(citySpan);

        info.appendChild(row1);


        let row2 = document.createElement("div");
        row2.classList.add("info-row");
        let bookingsSpan = document.createElement("span");
        bookingsSpan.innerText = "Bookings";
        let timesSpan = document.createElement("span");
        timesSpan.innerText = "3 times";
        row2.appendChild(bookingsSpan);
        row2.appendChild(document.createElement("br"));
        row2.appendChild(timesSpan);

        info.appendChild(row2);

        carddetails.appendChild(info);
        card.appendChild(carddetails);

        let buttons = document.createElement("div");
        buttons.classList.add("buttons");

        let call = document.createElement("button");
        call.classList.add("call");
        call.innerText = "Call";

        let msg = document.createElement("button");
        msg.classList.add("msg");
        msg.innerText = "Message";

        buttons.appendChild(call);
        buttons.appendChild(msg);

        carddetails.appendChild(buttons);

        card.appendChild(carddetails);

        stack.appendChild(card);
    });
}
adddata();
function updatecard() {
    let cards = document.querySelectorAll(".stack .card");
    cards.forEach((card, i) => {
        card.style.zIndex = cards.length - i;
        card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`;
        card.style.opacity = `${1 - i * 0.02}`;
    });
}

upBtn.addEventListener("click", function () {
    let stack = document.querySelector(".stack");
    let lastchild = stack.lastElementChild;
    stack.insertBefore(lastchild, stack.firstElementChild);
    updatecard();
});

downBtn.addEventListener("click", function () {
    let stack = document.querySelector(".stack");
    let firstchild = stack.firstElementChild;
    stack.appendChild(firstchild);
    updatecard();
});
