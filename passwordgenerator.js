class PasswordGenerator {
    static n = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
    static u = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
    static l = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    static sp = [
        '!', '@', '#', '$', '%', '^', '&', '*', '(', ')',
        '-', '_', '=', '+', '[', ']', '{', '}', ';', ':',
        "'", '"', ',', '.', '<', '>', '/', '?', '|', '\\',
        '`', '~'
    ];

    // To shuffle string
    shuffleString(str) {
        return str.split('').sort(() => Math.random() - 0.5).join('');
    }

    // Function to generate random strings

    generateRandom(arr, length) {
        let result = ""
        for (let i = 0; i < length; i++) {
            result += arr[Math.floor(Math.random() * arr.length)]

        }
        return result
    }


    // code for generating weak Password
    weak() {
        let rn = this.generateRandom(PasswordGenerator.n, 2)
        let ru = this.generateRandom(PasswordGenerator.u, 2)
        let rl = this.generateRandom(PasswordGenerator.l, 2)
        let rsp = this.generateRandom(PasswordGenerator.sp, 2)

        let combined = (`${rn}${ru}${rl}${rsp}`)
        let weak_password = this.shuffleString(combined)
        return weak_password
    }

    // Code for generating Medium Password
    medium() {
        let rn = this.generateRandom(PasswordGenerator.n, 3)
        let ru = this.generateRandom(PasswordGenerator.u, 3)
        let rl = this.generateRandom(PasswordGenerator.l, 3)
        let rsp = this.generateRandom(PasswordGenerator.sp, 3)

        let combined = (`${rn}${ru}${rl}${rsp}`)
        let medium_password = this.shuffleString(combined)

        return medium_password
    }

    // Code for genearting Hard password
    hard() {
        let rn = this.generateRandom(PasswordGenerator.n, 4)
        let ru = this.generateRandom(PasswordGenerator.u, 4)
        let rl = this.generateRandom(PasswordGenerator.l, 4)
        let rsp = this.generateRandom(PasswordGenerator.sp, 4)

        let combined = (`${rn}${ru}${rl}${rsp}`)
        let hard_password = this.shuffleString(combined)

        return hard_password
    }

}


// declearing the required variables 
let username = document.querySelector("#username");
let weakBtn = document.querySelector("#weakBtn");
let mediumBtn = document.querySelector("#mediumBtn");
let hardBtn = document.querySelector("#hardBtn");
let showName = document.querySelector("#outputName");
let strength = document.querySelector("#strength")
let password = document.querySelector("#passwordOutput")


// Function for disabeling buttons
function disableButtons() {
    weakBtn.disabled = true;
    mediumBtn.disabled = true;
    hardBtn.disabled = true;
}

// function for enabling buttons
function enableButtons() {
    weakBtn.disabled = false;
    mediumBtn.disabled = false;
    hardBtn.disabled = false;
}

// Copy Button 

copyBtn.addEventListener("click", function () {
    let passwordText = password.textContent;
    if (passwordText === "—" || !passwordText) {
        alert("No password has been generated to be copied");
        return;
    }

    // Copy to clipboard
    navigator.clipboard.writeText(passwordText).then(function () {
       
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("copied");

        // Reset button after 2 seconds
        setTimeout(function () {
            copyBtn.textContent = "Copy";
            copyBtn.classList.remove("copied");
        }, 2000);
    }).catch(function (err) {
        alert("Failed to copy password. Please try again.");
        console.error("Copy failed:", err);
    });
});


// for WEAK Password
weakBtn.addEventListener("click", function () {
    let name = username.value.trim();
    if (!username.value.trim()) {
        alert("Please enter your name")
        return
    }
    showName.textContent = name;
    let p = new PasswordGenerator(name);
    password.textContent = p.weak()
    strength.textContent = "WEAK"
    strength.style.color = "#f87171"
    username.value = "";

    disableButtons()
});


// For MEDIUM Password
mediumBtn.addEventListener("click", function () {
    let name = username.value.trim();
    if (!username.value.trim()) {
        alert("Please enter your name")
        return
    }
    showName.textContent = name;
    let p = new PasswordGenerator(name);
    password.textContent = p.medium()
    strength.textContent = "MEDIUM"
    strength.style.color = "#f59e0b"
    username.value = "";
    disableButtons()

});

// For HARD Password
hardBtn.addEventListener("click", function () {
    let name = username.value.trim();
    if (!username.value.trim()) {
        alert("Please enter your name")
        return
    }
    showName.textContent = name;
    let p = new PasswordGenerator(name);
    password.textContent = p.hard()
    strength.textContent = "STRONG"
    strength.style.color = "#34d399"
    username.value = "";
    disableButtons()
});


// Re-enabling buttons

username.addEventListener('input', enableButtons)



