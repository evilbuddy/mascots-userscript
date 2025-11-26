// ==UserScript==
// @name        Mascots
// @namespace   Mascots
// @match       https://*.*/*
// @version     1.0
// @author      Evil Buddy
// @grant       GM_getValue
// @grant       GM_setValue
// @grant       GM_addStyle
// @grant       GM_addElement
// @description OneeChat-like mascots for every website
// @downloadURL https://raw.githubusercontent.com/evilbuddy/mascots-userscript/refs/heads/main/mascots.user.js
// @updateURL   https://raw.githubusercontent.com/evilbuddy/mascots-userscript/refs/heads/main/mascots.meta.js
// ==/UserScript==

let mascots = JSON.parse(GM_getValue('Mascots', `[
"https://catbox.moe/pictures/qts/1363382418078.png",
"https://catbox.moe/pictures/qts/141000167429.png",
"https://catbox.moe/pictures/qts/1410001686910.png",
"https://catbox.moe/pictures/qts/1410306398205.png",
"https://catbox.moe/pictures/qts/1416301704148.png",
"https://catbox.moe/pictures/qts/1422254058570.png",
"https://catbox.moe/pictures/qts/1422254999827.png",
"https://catbox.moe/pictures/qts/1424092566613.png",
"https://catbox.moe/pictures/qts/1428177826695.png",
"https://catbox.moe/pictures/qts/1428177904344.png",
"https://catbox.moe/pictures/qts/1428178080167.png",
"https://catbox.moe/pictures/qts/1428178155255.png",
"https://catbox.moe/pictures/qts/1428178187507.png",
"https://catbox.moe/pictures/qts/1428254016467.png",
"https://catbox.moe/pictures/qts/1428423289437.png",
"https://catbox.moe/pictures/qts/1428707759205.png",
"https://catbox.moe/pictures/qts/1429510703681.png",
"https://catbox.moe/pictures/qts/14350958102351.png",
"https://catbox.moe/pictures/qts/1435095810963.png",
"https://catbox.moe/pictures/qts/1435212506997.png",
"https://catbox.moe/pictures/qts/1436240851027.png",
"https://catbox.moe/pictures/qts/1444797684947.png",
"https://catbox.moe/pictures/qts/1444797896875.png",
"https://catbox.moe/pictures/qts/1444912076567.png",
"https://catbox.moe/pictures/qts/1444925656945.png",
"https://catbox.moe/pictures/qts/1444932063639.png",
"https://catbox.moe/pictures/qts/1445288849940.png",
"https://catbox.moe/pictures/qts/1445289056206.png",
"https://catbox.moe/pictures/qts/1445902711571.png",
"https://catbox.moe/pictures/qts/1446055508030.png",
"https://catbox.moe/pictures/qts/1446382234634.png",
"https://catbox.moe/pictures/qts/1446463082730.png",
"https://catbox.moe/pictures/qts/1446543984763.png",
"https://catbox.moe/pictures/qts/1446567791227.png",
"https://catbox.moe/pictures/qts/1446781681255.png",
"https://catbox.moe/pictures/qts/1447699627084.png",
"https://catbox.moe/pictures/qts/1448061734635.png",
"https://catbox.moe/pictures/qts/1448184200057.png",
"https://catbox.moe/pictures/qts/1448242472700.png",
"https://catbox.moe/pictures/qts/1448242666775.png",
"https://catbox.moe/pictures/qts/1448491901093.png",
"https://catbox.moe/pictures/qts/1450726187259.png",
"https://catbox.moe/pictures/qts/1448856052869.png",
"https://catbox.moe/pictures/qts/1449726465401.png",
"https://catbox.moe/pictures/qts/1450354879735.png",
"https://catbox.moe/pictures/qts/1450722871010.png",
"https://catbox.moe/pictures/qts/1450724583409.png",
"https://catbox.moe/pictures/qts/1450726187259.png",
"https://catbox.moe/pictures/qts/1453766877670.png",
"https://catbox.moe/pictures/qts/1456435736475.png",
"https://catbox.moe/pictures/qts/1456626037119.png",
"https://catbox.moe/pictures/qts/1456795820199.png",
"https://catbox.moe/pictures/qts/1457227943457.png",
"https://catbox.moe/pictures/qts/1457343592535.png",
"https://catbox.moe/pictures/qts/1457740113058.png",
"https://catbox.moe/pictures/qts/1457765150963.png",
"https://catbox.moe/pictures/qts/1457903809526.png",
"https://catbox.moe/pictures/qts/1458107401807.png",
"https://catbox.moe/pictures/qts/1458114655716.png",
"https://catbox.moe/pictures/qts/1458179149667.png",
"https://catbox.moe/pictures/qts/1458181302393.png",
"https://catbox.moe/pictures/qts/1458378445396.png",
"https://catbox.moe/pictures/qts/1458438424722.png",
"https://catbox.moe/pictures/qts/1458593213144.png",
"https://catbox.moe/pictures/qts/1458602218407.png",
"https://catbox.moe/pictures/qts/1458689827974.png",
"https://catbox.moe/pictures/qts/1458695854180.png",
"https://catbox.moe/pictures/qts/1458701216283.png",
"https://catbox.moe/pictures/qts/1458879883654.png",
"https://catbox.moe/pictures/qts/1459005360759.png",
"https://catbox.moe/pictures/qts/1459039594461.png",
"https://catbox.moe/pictures/qts/1466924283295.png",
"https://catbox.moe/pictures/qts/1468421480662.png",
"https://catbox.moe/pictures/qts/1471262460053.png",
"https://catbox.moe/pictures/qts/1471285748918.png",
"https://catbox.moe/pictures/qts/1472894659994.png",
"https://catbox.moe/pictures/qts/1480486527028.png",
"https://catbox.moe/pictures/qts/1484879057343.png",
"https://catbox.moe/pictures/qts/1486346829409.png",
"https://catbox.moe/pictures/qts/1489034771085.png",
"https://catbox.moe/pictures/qts/1489257402500.png",
"https://catbox.moe/pictures/qts/1489281927118.png",
"https://catbox.moe/pictures/qts/1489297097940.png",
"https://catbox.moe/pictures/qts/1490418851494.png",
"https://catbox.moe/pictures/qts/1494909700688.png",
"https://catbox.moe/pictures/qts/1506616576326.png",
"https://catbox.moe/pictures/qts/1512072270390.png",
"https://catbox.moe/pictures/qts/1512276789957.png",
"https://catbox.moe/pictures/qts/7ckzd1.png",
"https://catbox.moe/pictures/qts/e1c25e2f18430875d15fdcfbb14257e8.png",
"https://catbox.moe/pictures/qts/megumin_1.png",
"https://catbox.moe/pictures/qts/megumin_2.png",
"https://catbox.moe/pictures/qts/nz5vnb.png",
"https://catbox.moe/pictures/qts/patreon-1.png",
"https://catbox.moe/pictures/qts/patreon-2.png",
"https://catbox.moe/pictures/qts/patreon-3.png",
"https://catbox.moe/pictures/qts/patreon-4.png",
"https://catbox.moe/pictures/qts/patreon-5.png",
"https://catbox.moe/pictures/qts/e9b96c420ce18817342e49c48a6474c589e681ba.png",
"https://catbox.moe/pictures/qts/e5fb6b20a0c08e4c1e8b8240311b086649ee22e5.png",
"https://catbox.moe/pictures/qts/d4eab1c1e9ed18b875bf126ca2695a3f6eb19572.png",
"https://catbox.moe/pictures/qts/c2289fbdd0c68b41ab577b5aea13ce57244ae761.png",
"https://catbox.moe/pictures/qts/c7a2402a46d629ecbc4ede1013725579ed5bfad8.png",
"https://catbox.moe/pictures/qts/b938a56e8a244d36ad95d03747c885e113f85c2a.png",
"https://catbox.moe/pictures/qts/b3bbb9663ede2787c679ed87bb275989b87a92d7.png",
"https://catbox.moe/pictures/qts/ae317675248165f9eb0e5d1e8acb4133313c5338.png",
"https://catbox.moe/pictures/qts/ac0d60cadc20650dc2b1909d986d6c2c0b851957.png",
"https://catbox.moe/pictures/qts/a33ae892991a84c1b5bc21e0a94a2cd112983d8a.png",
"https://catbox.moe/pictures/qts/a5f8a60024d2e767c4f914c7959f3bf3af6c310e.png",
"https://catbox.moe/pictures/qts/05231e2b5d3b8a349e05a8faeeb811238c936a87.png",
"https://catbox.moe/pictures/qts/0708bf53626f99a3d48af309bd68726e6cf3069b.png",
"https://catbox.moe/pictures/qts/0405c517061c231de1b82ae64cdc705d84309bec.png",
"https://catbox.moe/pictures/qts/300c90359065eff5d5bd8b7f7960b97c6b038698.png",
"https://catbox.moe/pictures/qts/85bc49d77b4d6c6b8de30ba8dcb09fd8953c998f.png",
"https://catbox.moe/pictures/qts/73a31b9f354dcf44d613ad260ad3fb3b050c4e1b.png",
"https://catbox.moe/pictures/qts/041b992b2d1d471f4c9141ce6d7693feba846661.png",
"https://catbox.moe/pictures/qts/027f2e9193b1421b57f8c346864b5e76a4dcf06e.png",
"https://catbox.moe/pictures/qts/9f02075ced49095a4b0af001204b86b59a37fc64.png",
"https://catbox.moe/pictures/qts/9b2c84b3e011ab903073ce52c0b6ba0bdf620aea.png",
"https://catbox.moe/pictures/qts/8c3320676e921e900f0ff432afb3774179250c50.png",
"https://catbox.moe/pictures/qts/7fd5965f41dcc6d73b13a9338ff9d90f76f712fe.png",
"https://catbox.moe/pictures/qts/5db1e4e942be929fd139d895f6ada111941a0806.png",
"https://catbox.moe/pictures/qts/5c48162e4446d4c0597813804f8a8f65e60791b5.png",
"https://catbox.moe/pictures/qts/5a1998883c5f117fd913cbc2bfa9ea86d2f47e37.png",
"https://catbox.moe/pictures/qts/4babdfe8cc20226b619089b55e613eacdcadf77b.png",
"https://catbox.moe/pictures/qts/3d31d92b4fdfa126bca3aa0c3d9210350f3b8943.png",
"https://catbox.moe/pictures/qts/3c15b632c4d1cf2406585f335f69c201011e033b.png",
"https://catbox.moe/pictures/qts/2c003b12e53212fc13595e092d96b6282f86d456.png"
]`));

GM_addStyle(`
#ebMascot {
  position: fixed;
  bottom: 0;
  right: 0;
  opacity: 0.5;
  pointer-events: none;
  transition: ease .1s all;
}

#ebMascot.active-click,#ebMascot.menu-click {
  opacity: 1;
  pointer-events: auto !important;
  cursor: pointer !important;
}

#ebMenu {
  background: #eeddff;
  border: 1px solid #cab7d9;
  position: fixed;
  left: 50%;
  top: 50%;
  width: 50%;
  height: 50%;
  transform: translate(-50%, -50%);
}

#ebMenu.hidden {
  width: 0;
  height: 0;
  display: none;
}

#ebMenu > .title {
  background: rgba(222,205,239,.2);
  border-bottom: 1px solid rgb(242,225,255);
  width: calc(100% - 26px);
  height: 18px;
  padding: 2px 13px 5px 13px;
  font-size: 13px;
}

#ebMenu > .title > button {
  display: inline-block;
  padding: 2px 10px;
  text-align: center;
  border-radius: 3px;
  font-size: 12px;
  background: linear-gradient(rgb(253,236,255),rgb(238,221,255));
  color: #962594;
  border-width: 1px;
  border-style: solid;
  border-color: rgb(223,206,240) rgb(223,206,240) rgb(208,191,225);
  cursor: pointer;
}

#ebMenu > .content {
  width: 100%;
  height: calc(100% - 25px);
  overflow: scroll;
}

#ebMenu > .content > div {
  display: inline-block;
  vertical-align: top;
  height: 15rem;
  width: 20%;
  margin: 5px;
  border: 3px ridge black;
}

#ebMenu > .content > div > img {
  display: block;
  margin-top: auto;
  margin: 0 auto;
  max-width: 100%;
  max-height: calc(100% - 22px);
}

#ebMenu > .content > div > input, #ebMenu > .content > div > button {
  display: inline-block;
  width: calc(47%);
}
`);

function randomMascot() {
  // If this ever returns undefined I'll make sure JS doesn't exist anymore
  let num = Math.round(Math.random() * (mascots.length - 1));
  return mascots[num];
}

const mascot = GM_addElement('img', { src: randomMascot(), id: 'ebMascot'});
const menu = GM_addElement('div', { class: 'hidden', id: 'ebMenu' });
const menu_title = GM_addElement(menu, 'div', { class: 'title' });
const menu_title_save = GM_addElement(menu_title, 'button');
menu_title_save.innerText = "Save";
menu_title_save.addEventListener("click", () => { save(); });
const menu_title_add = GM_addElement(menu_title, 'button');
menu_title_add.innerText = "Add";
menu_title_add.addEventListener("click", () => { addToMenu(''); });
const menu_content = GM_addElement(menu, 'div', { class: 'content' });

function updateMenu(input) {
  const img = input.parentElement.getElementsByTagName('img')[0];
  img.src = input.value;
}

function addToMenu(url) {
  const box = GM_addElement(menu_content, 'div');
  const img = GM_addElement(box, 'img', { src: url });
  const input = GM_addElement(box, 'input', { value: url });
  input.addEventListener("change", () => { updateMenu(input); });
  const remove = GM_addElement(box, 'button')
  remove.innerText = "Remove"
  remove.addEventListener("click", () => { box.remove(); });
}

mascots.forEach((url) => {
  addToMenu(url);
});

document.addEventListener('keydown', (event) => {
  if(event.ctrlKey) {
    mascot.classList.add('active-click');
    if(event.shiftKey) {
      mascot.classList.remove('active-click');
      mascot.classList.add('menu-click')
    }
  }
});

document.addEventListener('keyup', (event) => {
  if(!event.ctrlKey || !event.shiftKey) {
    mascot.classList.remove('active-click');
    mascot.classList.remove('menu-click');
  }
});

mascot.addEventListener('click', () => {
  if(mascot.classList.contains('active-click')) {
    mascot.src = randomMascot();
  } else if(mascot.classList.contains('menu-click')) {
    menu.classList.toggle('hidden');
  }
});

function save() {
  mascots = [];
  Array.prototype.forEach.call(menu_content.children, (mascot) => {
    const url = mascot.getElementsByTagName("input")[0].value.trim();
    if(url != "") {
      mascots.push(url);
    }
  });
  GM_setValue("Mascots", JSON.stringify(mascots));
  mascot.src = randomMascot();
}
