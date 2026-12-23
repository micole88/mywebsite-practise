// 宣告一個常數
const myName="Mico"
const moreBtn=(document.querySelector("#more-btn"));
const moreIntro=(document.querySelector("#more-intro"));
document.querySelector("#nav-name").textContent=myName;
document.querySelector("#footer-name").textContent=myName;
document.querySelector("#title").textContent=`${myName}的個人網站`;
function toggleIntro(){moreIntro.classList.toggle("d-none")};
moreBtn.addEventListener("click",toggleIntro);