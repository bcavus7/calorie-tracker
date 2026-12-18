import './style.css'
const form = document.querySelector<HTMLFormElement>('#food-form')!
const foodInput = document.querySelector<HTMLInputElement>('#food-name')!
const calorieInput = document.querySelector<HTMLInputElement>('#calories')!
const foodList = document.querySelector<HTMLUListElement>('#food-list')!
const dailyTotal = document.querySelector<HTMLOutputElement>('#daily-total')!

type FoodEntry = { name: string; calories: number }

const dateInput = document.querySelector<HTMLInputElement>('#log-date')!
const today = new Date()
const month = String(today.getMonth() + 1).padStart(2, '0')
const day = String(today.getDate()).padStart(2, '0')
let selectedDate = `${today.getFullYear()}-${month}-${day}`
dateInput.value = selectedDate

let storageKey = `calorie-tracker:${selectedDate}`
let entries: FoodEntry[] = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!
let editing: FoodEntry | null = null

function resetForm() {
  editing = null
  submitButton.textContent = 'Add food'
  form.reset()
}
function render() {
  foodList.replaceChildren()
  for (const [index, entry] of entries.entries()) {
    const item = document.createElement('li')
    item.textContent = `${entry.name}: ${entry.calories} kcal`
	const deleteButton = document.createElement('button')
	deleteButton.type = 'button'
	deleteButton.textContent = 'Delete'
	deleteButton.addEventListener('click', () => {
  if (editing === entry) resetForm()
  entries.splice(index, 1)
  localStorage.setItem(storageKey, JSON.stringify(entries))
  render()
})
const editButton = document.createElement('button')
editButton.type = 'button'
editButton.textContent = 'Edit'
editButton.addEventListener('click', () => {
  editing = entry
  foodInput.value = entry.name
  calorieInput.value = String(entry.calories)
  submitButton.textContent = 'Save changes'
  foodInput.focus()
})
item.append(' ', editButton, ' ', deleteButton)
    foodList.append(item)
  }
  dailyTotal.value = String(entries.reduce((sum, entry) => sum + entry.calories, 0))
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const name = foodInput.value.trim()
  const calories = calorieInput.valueAsNumber
  if (!name || !Number.isInteger(calories) || calories < 0) return

  if (editing) {
  editing.name = name
  editing.calories = calories
} else {
  entries.push({ name, calories })
}
  localStorage.setItem(storageKey, JSON.stringify(entries))
dateInput.addEventListener('change', () => {
  if (!dateInput.value) {
    dateInput.value = selectedDate
    return
  }
  if (dateInput.value === selectedDate) return

  selectedDate = dateInput.value
  storageKey = `calorie-tracker:${selectedDate}`
  entries = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
  resetForm()
  render()
})
  render()
  resetForm()
  foodInput.focus()
})

render()