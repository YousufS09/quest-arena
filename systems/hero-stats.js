export function mount(container) {
  container.innerHTML = `
    <h2>🧙 Hero Stats</h2>
    <label>Hero name
      <input id="hero-name" type="text" placeholder="Arjun">
    </label>
    <label>Level (1–100)
      <input id="hero-level" type="number" placeholder="5">
    </label>
    <label>Base attack
      <input id="hero-attack" type="number" placeholder="12">
    </label>
    <label>Weapon bonus %
      <input id="hero-bonus" type="number" placeholder="25">
    </label>
    <label>Gold
      <input id="hero-gold" type="text" placeholder="1500">
    </label>
    <label>Gold display
      <select id="gold-style">
        <option value="standard">Standard (1,500)</option>
        <option value="compact">Compact (1.5K)</option>
      </select>
    </label>
    <button id="calc-btn">Calculate stats</button>
    <p id="error" class="error"></p>
    <div id="result"></div>
  `;

const calculatorButton = document.getElementById("calc-btn");
const errorParagraph  = document.getElementById("error");
const resultElement =  document.getElementById("result");
const heroLevel = document.getElementById("hero-level");
const heroName = document.getElementById("hero-name");
const heroAttack = document.getElementById("hero-attack");
const heroBonus = document.getElementById("hero-bonus");
const heroGold = document.getElementById("hero-gold");
console.log(calculatorButton);
console.log(errorParagraph);
console.log(resultElement);

calculatorButton.addEventListener("click" , ()=>
    {
    errorParagraph.textContent = "";
    console.log("Clicked!");
    const level = Number(heroLevel.value);
    const name = heroName.value;
    const bonus = Number(heroBonus.value);
    const gold = heroGold.value;
    const attack =  Number(heroAttack.value);
    console.log(level);
    console.log(name);
    console.log(gold);
    console.log(bonus);
    console.log(attack);
// Number(heroLevel.addEventListener("click" , ()=>console.log(heroLevel.value)));
// heroName.addEventListener("click" , ()=>console.log(heroName.value));
// Number(heroAttack.addEventListener("click" , ()=>console.log(typeof heroAttack.value)));
// Number(heroBonus.addEventListener("click" , ()=>console.log(heroBonus.value)));
// heroGold.addEventListener("click" , ()=>console.log(heroGold.value));
})};