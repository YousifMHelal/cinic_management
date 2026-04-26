const addPatientMedicineForm = document.getElementById('addPatientMedicineFormId')
const closeAddPatientMedicineButton = document.getElementById('closeAddPatientMedicineButtonId')
const addPatientMedicineSelect = document.getElementById('addPatientMedicineSelectId')
const addPatientMedicineAmount = document.getElementById('addPatientMedicineAmountId')
const submitAddPatientMedicineButton = document.getElementById('submitAddPatientMedicineButtonId')
const addPatientMedicineCategorySelect = document.getElementById('addPatientMedicineCategorySelectId')

var params = {}

addPatientMedicineCategorySelect.addEventListener('change', fillMedicineSelect)

function fillMedicineSelect() {
    params.categoryId = addPatientMedicineCategorySelect.options[addPatientMedicineCategorySelect.selectedIndex].value
    loadMedicineSelectOptions(addPatientMedicineSelect, params)
}

function submitAddPatientMedicine(patientId, visitId) {
    const amount = addPatientMedicineAmount.value.trim()
    if (addPatientMedicineSelect.selectedIndex === -1) {
        return alert('الدواء فارغة')
    }
    const medicineId = addPatientMedicineSelect.options[addPatientMedicineSelect.selectedIndex].value
    if (amount.length === 0) {
        return alert('الكمية فارغة')
    }
    return axios.post('/api/patients/medicine', { patientId, visitId, medicineId, amount }).catch(handleError)
}

function handleError(error) {
    alert(error.response.data.message)
}