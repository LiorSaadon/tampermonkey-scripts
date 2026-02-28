// ==UserScript==
// @name         JIRA branch name generator
// @namespace    http://tampermonkey.net/
// @version      0.1
// @author       You
// @match        https://*.atlassian.net/*
// @require http://code.jquery.com/jquery-latest.js
// @require https://cdn.jsdelivr.net/npm/clipboard@2/dist/clipboard.min.js
// @require https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.15/lodash.min.js
// @require https://gist.github.com/raw/2625891/waitForKeyElements.js
// @grant          GM_addStyle
// ==/UserScript==



function GM_addStyle(css) {
    const style =
        document.getElementById("GM_addStyleBy8626") ||
        (function () {
            const style = document.createElement("style");
            style.type = "text/css";
            style.id = "GM_addStyleBy8626";
            document.head.appendChild(style);
            return style;
        })();
    const sheet = style.sheet;
    sheet.insertRule(css, (sheet.rules || sheet.cssRules || []).length);
}



GM_addStyle(`
.copy-branch-btn-wrapper {
    display: flex;
    position: relative;
}
`);



GM_addStyle(`
.create-branch-btn {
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
    height: auto;
    line-height: inherit;
    vertical-align: baseline;
    width: auto;
    border-width: 0px;
    text-decoration: none;
    outline: none !important;
    position: relavent;
    text-align: center;
    background-image: linear-gradient(to right, #16A085 0%, #F4D03F  51%, #16A085  100%);
    text-transform: uppercase;
    transition: .5s;
    background-size: 200% auto;
    color: #fff;
    box-shadow: 0 0 20px #eee;
    border-radius: 5px;
    border-bottom-right-radius: 5px !important;
    outline: none;
    height: 26px;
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



function addBranchButton() {
    "use strict";



   const lastBreadcrumbsContainer = _.last(
        document.querySelectorAll('div[data-testid*="breadcrumbs"]')
    );



   function createBranchName() {
        const jiraTitle = _.first(
            document.querySelectorAll(
                'h1[data-testid*="issue.views.issue-base.foundation.summary.heading"]'
            )
        ).innerText;
        const jiraId = lastBreadcrumbsContainer.innerText;



       copy(`${jiraId}-${_.kebabCase(jiraTitle)}`);
    }



   function copy(value) {
        const copyText = document.querySelector("#copy-branch-name");
        copyText.value = value;
        copyText.select();
        document.execCommand("copy");
    }



   const existingButton = document.querySelector(".branch-name-ge");
    if (!_.isNil(existingButton)) {
        existingButton.remove();
    }



   $(lastBreadcrumbsContainer).append(`
            <div class="copy-branch-btn-wrapper branch-name-ge">
               <input type="button" class="create-branch-btn" value="Copy branch name" id="create-branch-name">
               <textarea style="opacity: 0" id="copy-branch-name">
            </div>
    `);



   $("#create-branch-name").on("click", () => {
        createBranchName();
        $(".copy-branch-btn-wrapper").append(
            `<span id="copied-txt" style="position: absolute; top: 0; left: 60%; color: green;">Copied</span>`
        );
        setTimeout(() => $("#copied-txt").remove(), 3000);
    });
}


waitForKeyElements ("#jira-issue-header", jNd => {
    setTimeout(() =>
    addBranchButton(), 1000);
});
// addBranchButton();



let oldURL = "";
let currentURL = window.location.href;
function checkURLChange(currentURL) {
    if (currentURL != oldURL) {
        addBranchButton();
        oldURL = currentURL;
    } else {
        const branchNameGeButton = document.querySelector(".branch-name-ge");
        if (!branchNameGeButton) {
            addBranchButton();
        }
    }



   oldURL = window.location.href;
    setTimeout(function () {
        checkURLChange(window.location.href);
    }, 1000);
}