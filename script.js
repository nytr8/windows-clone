let windowlogo = document.querySelector(".windows-logo");
let display = document.querySelector("#display");
let container = document.querySelector("#container");
let barMid = document.querySelector("#logoClick-div");
let mid = document.querySelector("#bar #mid");
let bar = document.querySelector("#bar");

let cluster = "";
windowlogo.addEventListener("click", () => {
  if (barMid.style.display === "block") {
    barMid.style.display = "none";
    return;
  }
  cluster += `  <div id="top">
                        <i class="ri-search-line"></i>
                        <p>search</p>
                    </div>
                    <div id="mid">
                        <div id="logos">
                            <img src="
                            https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/500px-Instagram_icon.png"
                                alt="#">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Visual_Studio_Code_1.35_icon.svg/2048px-Visual_Studio_Code_1.35_icon.svg.png"
                                alt="#">
                            <img src="images-removebg-preview.png" alt="#">
                        </div>
                    </div>
                    <div id="bottom">
                        <div id="profile">
                            <i class="ri-account-circle-2-fill"></i>
                            <h4>srutidev</h4>
                        </div>

                        <i class="ri-shut-down-line"></i>
                    </div> `;
  barMid.innerHTML = cluster;
  barMid.style.display = "block";
});
display.addEventListener("click", () => {
  if (barMid.style.display === "block") {
    barMid.style.display = "none";
  }
});

bar.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});

display.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  console.log(e.pageX, e.pageY);
  if (e.pageX && e.pageY) {
    container.style.left = `${e.pageX}px`;
    container.style.top = `${e.pageY}px`;
    container.style.display = "block";
  }
});
display.addEventListener("click", () => {
  container.style.display = "none";
});
