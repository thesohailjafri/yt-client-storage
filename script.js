/* COOKIES */

// Set a cookie (expires in 7 days)
function setCookie(name, value, days) {
  const date = new Date()
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
  const expires = 'expires=' + date.toUTCString()
  document.cookie = name + '=' + value + ';' + expires + ';path=/'
}

// Get a cookie
function getCookie(name) {
  const cookies = document.cookie.split('; ')
  for (let cookie of cookies) {
    const [key, val] = cookie.split('=')
    if (key === name) return val
  }
  return null
}

// Delete a cookie
function deleteCookie(name) {
  document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
}

// Usage
setCookie('username', 'sohail', 7)
console.log(getCookie('username')) // "sohail"
deleteCookie('username')

/* LOCAL STORAGE */
// Set item
localStorage.setItem('theme', 'dark')

// Get item
console.log(localStorage.getItem('theme')) // "dark"

// Remove single item
localStorage.removeItem('theme')

// Clear all localStorage
localStorage.clear()

/* SESSION STORAGE */
// Set item
sessionStorage.setItem('sessionId', '12345')

// Get item
console.log(sessionStorage.getItem('sessionId')) // "12345"

// Remove single item
sessionStorage.removeItem('sessionId')

// Clear all sessionStorage
sessionStorage.clear()
