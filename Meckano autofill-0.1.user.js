// ==UserScript==
// @name         Meckano autofill
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  autofill Meckano timesheet
// @author       You
// @match        https://app.meckano.co.il/*
// @require      http://ajax.googleapis.com/ajax/libs/jquery/2.1.0/jquery.min.js
// @require      https://gist.github.com/raw/2625891/waitForKeyElements.js
// @icon         https://www.google.com/s2/favicons?sz=64&domain=papayaglobal.com
// @grant        GM_addStyle
// ==/UserScript==

function autofill() {
    const getRandom = (start, end) => {
        const rand = start + Math.random() * (end - start) | 0;
        return (rand.toString().length == 1) ? "0"+rand : rand;
    }
    const rows = Array.from(document.querySelectorAll('.hours-report tr'));
    // first row is the table header
    for(let i = 1; i< rows.length; i++) {

        const dateStr = rows[i].querySelector('.dateText').innerText;
        const specialDayDescription = rows[i].querySelector('.specialDayDescription').innerText ;

        // this is a weekend!
        if(['Fri', 'Sat', 'ו','ש'].some(substring=>dateStr.includes(substring))) {
            continue;
        }

        // this is holiday!
        if(specialDayDescription === "Holiday") {
            continue;
        }

        const isHolidayEve = specialDayDescription.includes("Eve");

        const getWorkingHoursCount = (isHolidayEve ? 4 : 9);

        const startHour = getRandom(9, 10);
        const endHour = parseInt(startHour, 10) + getWorkingHoursCount;
        rows[i].querySelector('.checkIn input').value = `${startHour}:${getRandom(0, 25)}`;
        rows[i].querySelector('.checkOut input').value = `${endHour}:${getRandom(25, 59)}`;

        if(['Sun', 'Wed', 'ד','א'].some(substring=>dateStr.includes(substring))) {
            rows[i].querySelector('.select-box').value=50808; // work from home
        } else {
            rows[i].querySelector('.select-box').value=50807; // work from office
        }

    }
}

function clearAll() {
    const rows = Array.from(document.querySelectorAll('.hours-report tr'));
    // first row is the table header
    for(let i = 1; i< rows.length; i++) {
        const dateStr = rows[i].querySelector('.dateText').innerText;
        const specialDayDescription = rows[i].querySelector('.specialDayDescription').innerText ;

        // this is a weekend!
        if(['Fri', 'Sat', 'ו','ש'].some(substring=>dateStr.includes(substring))) {
            continue;
        }

        // this is holiday!
        if(specialDayDescription === "Holiday") {
            continue;
        }

        rows[i].querySelector('.checkIn input').value = "";
        rows[i].querySelector('.checkOut input').value = "";
        rows[i].querySelector('.select-box').value=0; // no event
    }
}

GM_addStyle(`
.create-branch-btn {
    width: 122px !important;
    height: 36px !important;
    margin-top: 20px;
    place-content: center;
    flex-wrap: wrap-reverse;
    cursor: pointer;
    -webkit-box-align: baseline;
    align-items: baseline;
    box-sizing: border-box;
    display: inline-flex;
    font-size: inherit;
    font-style: normal;
    font-weight: normal;
    max-width: 100%;
    text-align: center;
    white-space: nowrap;
    line-height: inherit;
    vertical-align: baseline;
    border-width: 0px;
    text-decoration: none;
    outline: none !important;
    position: relavent;
    text-align: center;
    background-image: linear-gradient(to right, #818aae 0%, #bcb9ab 51%, #1c9f1e 100%);
    text-transform: uppercase;
    transition: .5s;
    background-size: 200% auto;
    color: #fff;
    box-shadow: 0 0 20px #eee;
    border-radius: 20px;
    outline: none;
}`);



GM_addStyle(`
.create-branch-btn:hover {
    background-position: right center;
    color: #fff;
    text-decoration: none;
}
`);



GM_addStyle(`
.create-branch-btn:active, .create-branch-btn:focus {
    background-position: left center;
    color: #fff;
    text-decoration: none;
}
`);

waitForKeyElements (".popReportButton", jNd => {
    if($('.autofill-container').length === 0) {
        $($('.popReportButton')[0]).one().append(`
            <div class="autofill-container" style="position: absolute;top:50px;left: 0px;">
                <div class="report-month-selector-button">
                    <div class="button-refresh-data update-freeReporting create-branch-btn button-autofill" style="width:100px; height: 60px;">Autofill</div>
                    <div class="button-refresh-data update-freeReporting create-branch-btn button-clear-all">Clear all</div>
                </div>
            </div>
        `);

        $(".button-autofill").on("click", () => {
            autofill();
        });
        $(".button-clear-all").on("click", () => {
            clearAll();
        });
    }
}, true);