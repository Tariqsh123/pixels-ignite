




function calculateSettingAsThemeString({ localStorageTheme, systemSettingDark }) {
    if (localStorageTheme !== null) {
        return localStorageTheme;
    }
    if (systemSettingDark.matches) {
        return "dark";
    }
    return "light";
}

function updateButton({ buttonEl, isDark }) {
    const newCta = isDark ? "Change to light theme" : "Change to dark theme";
    buttonEl.setAttribute("aria-label", newCta);
    buttonEl.value = newCta;

}

function updateThemeOnHtmlEl({ theme }) {
    document.querySelector("html").setAttribute("data-theme", theme);
}

const button = document.querySelector("[data-theme-toggle]");
const localStorageTheme = localStorage.getItem("theme");
const systemSettingDark = window.matchMedia("(prefers-color-scheme: dark)");
const switchBtn = document.querySelector('.switchBtn');
const htmlTag = document.querySelector("html");
let currentThemeSetting = calculateSettingAsThemeString({ localStorageTheme, systemSettingDark });


updateButton({ buttonEl: button, isDark: currentThemeSetting === "dark" });
updateThemeOnHtmlEl({ theme: currentThemeSetting });

button.addEventListener("change", (event) => {
    const newTheme = currentThemeSetting === "dark" ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    updateButton({ buttonEl: button, isDark: newTheme === "dark" });
    updateThemeOnHtmlEl({ theme: newTheme });
    currentThemeSetting = newTheme;

    if (htmlTag.getAttribute("data-theme") === 'light') {
        switchBtn.classList.remove('darkActive')
        awardImg.forEach((item, index)=>{
            item.setAttribute('src',`assets/images/awardlight${index}.webp`);
        });
    }
    else{
        switchBtn.classList.add('darkActive');
        awardImg.forEach((item, index)=>{
            item.setAttribute('src',`assets/images/awarddark${index}.webp`);
        });
    }
  
}); 

if (htmlTag.getAttribute("data-theme") === 'light') {
  switchBtn.classList.remove('darkActive')
}
else{
  switchBtn.classList.add('darkActive');
}


let html = document.querySelector('html');
let awardImg = document.querySelectorAll('.awardImg');

if (html.getAttribute('data-theme') === "light") {
    awardImg.forEach((item, index)=>{
        item.setAttribute('src',`assets/images/awardlight${index}.webp`);
    });
}
else{
    awardImg.forEach((item, index)=>{
        item.setAttribute('src',`assets/images/awarddark${index}.webp`);
    });
}