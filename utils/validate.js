// 檢查是否為空字串
const isStringValid = (str) => typeof str === "string" && str.trim() !== "";

// 檢查密碼是否符合格式 (至少含一個大寫英文、小寫英文及一個數字，長度為 8-16)
const isPasswordValid = (pwd) =>
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)\S{8,16}$/.test(pwd);

// 檢查信箱是否符合格式
const isEmailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

// 檢查是否為正確 uuid 格式
// XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
const isUUIDValid = (value) =>
  /^[a-z0-9]{8}-[a-z0-9]{4}-4[a-z0-9]{3}-[89abAB][a-z0-9]{3}-[a-z0-9]{12}$/.test(
    value,
  );

module.exports = { isStringValid, isPasswordValid, isEmailValid, isUUIDValid };
