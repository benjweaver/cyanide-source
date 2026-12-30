// Copies the source's address. The button stays hidden without this script,
// and the address can always be selected by hand.
const button = document.querySelector('#copy')
button.hidden = false
button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('.address').textContent)
    button.textContent = 'Copied'
  } catch {
    button.textContent = 'Select the address to copy it'
  }
  setTimeout(() => (button.textContent = 'Copy address'), 2500)
})
