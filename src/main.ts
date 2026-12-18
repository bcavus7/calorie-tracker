import './style.css'
const form = document.querySelector<HTMLFormElement>('#food-form')!
const foodInput = document.querySelector<HTMLInputElement>('#food-name')!
const calorieInput = document.querySelector<HTMLInputElement>('#calories')!
const foodList = document.querySelector<HTMLUListElement>('#food-list')!
const dailyTotal = document.querySelector<HTMLOutputElement>('#daily-total')!

type FoodEntry = { name: string; calories: number }
const savedFoodList = document.querySelector<HTMLUListElement>('#saved-food-list')!
const savedFoodsKey = 'calorie-tracker:saved-foods'
const savedFoods: FoodEntry[] = JSON.parse(localStorage.getItem(savedFoodsKey) ?? '[]')

function renderSavedFoods() {
  savedFoodList.replaceChildren()

  if (savedFoods.length === 0) {
    const empty = document.createElement('li')
    empty.textContent = 'No saved foods yet.'
    savedFoodList.append(empty)
    return
  }

  for (const [index, food] of savedFoods.entries()) {
    const item = document.createElement('li')
    item.textContent = `${food.name} (${food.calories} kcal)`
const addButton = document.createElement('button')
addButton.type = 'button'
addButton.textContent = 'Add to log'
addButton.addEventListener('click', () => {
  entries.push({ ...food })
  localStorage.setItem(storageKey, JSON.stringify(entries))
  render()
})
const removeButton = document.createElement('button')
removeButton.type = 'button'
removeButton.textContent = 'Remove from saved'
removeButton.addEventListener('click', () => {
  savedFoods.splice(index, 1)
  localStorage.setItem(savedFoodsKey, JSON.stringify(savedFoods))
  renderSavedFoods()
})
item.append(' ', addButton, ' ', removeButton)
    savedFoodList.append(item)
  }
}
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
const saveButton = document.createElement('button')
saveButton.type = 'button'
saveButton.textContent = 'Save food'
saveButton.addEventListener('click', () => {
  const alreadySaved = savedFoods.some(
    food => food.name.toLowerCase() === entry.name.toLowerCase()
      && food.calories === entry.calories,
  )
  if (alreadySaved) return

  savedFoods.push({ ...entry })
  localStorage.setItem(savedFoodsKey, JSON.stringify(savedFoods))
  renderSavedFoods()
})
item.append(' ', editButton, ' ', deleteButton, ' ', saveButton)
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
  render()
  resetForm()
  foodInput.focus()
})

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
renderSavedFoods()