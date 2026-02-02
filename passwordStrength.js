
function checkPasswordStrength(password) {
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  if (password.length < 6) {
    return "Weak";
  }

  if (
    password.length >= 8 &&
    hasLetter &&
    hasNumber &&
    hasSpecial
  ) {
    return "Strong";
  }

  if (hasLetter && hasNumber) {
    return "Medium";
  }

  return "Weak";
}


const input = document.getElementById('userPassword');
const label = document.getElementById('resultLabel');

input.addEventListener('input', () => {
    const strength = checkPasswordStrength(input.value);
    label.textContent = strength;
    
    // Optional: add visual feedback
    if (strength === "Strong") label.style.color = "green";
    else if (strength === "Medium") label.style.color = "orange";
    else label.style.color = "red";
});

// Your original console logs
console.log(checkPasswordStrength("abc"));
console.log(checkPasswordStrength("abc123"));
console.log(checkPasswordStrength("abc123!AAno"));