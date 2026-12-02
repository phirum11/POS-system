const KHMER_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩']

const KHMER_DAYS = [
  'ថ្ងៃអាទិត្យ',
  'ថ្ងៃច័ន្ទ',
  'ថ្ងៃអង្គារ',
  'ថ្ងៃពុធ',
  'ថ្ងៃព្រហស្បតិ៍',
  'ថ្ងៃសុក្រ',
  'ថ្ងៃសៅរ៍',
]

const KHMER_MONTHS = [
  'មករា',
  'កុម្ភៈ',
  'មីនា',
  'មេសា',
  'ឧសភា',
  'មិថុនា',
  'កក្កដា',
  'សីហា',
  'កញ្ញា',
  'តុលា',
  'វិច្ឆិកា',
  'ធ្នូ',
]

const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const EN_SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function toKhmerDigits(value) {
  return String(value ?? '').replace(/\d/g, (d) => KHMER_DIGITS[Number(d)])
}

export function formatNumberByLanguage(value, language = 'km') {
  return language === 'en' ? String(value ?? '') : toKhmerDigits(value)
}

export function formatKhmerDate(dateInput = new Date(), language = 'km') {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return ''
  if (language === 'en') {
    const dayName = EN_DAYS[date.getDay()]
    const day = String(date.getDate()).padStart(2, '0')
    const month = EN_MONTHS[date.getMonth()]
    const year = date.getFullYear()
    return `${dayName}, ${day} ${month} ${year}`
  }
  const dayName = KHMER_DAYS[date.getDay()]
  const day = toKhmerDigits(String(date.getDate()).padStart(2, '0'))
  const month = KHMER_MONTHS[date.getMonth()]
  const year = toKhmerDigits(date.getFullYear())
  return `${dayName} ទី${day} ${month} ${year}`
}

export function formatTime(dateInput) {
  if (!dateInput) return ''
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return String(dateInput)
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

export function formatShortDate(dateInput, language = 'km') {
  if (!dateInput) return ''
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput)
  if (Number.isNaN(date.getTime())) return String(dateInput)
  if (language === 'en') {
    return `${date.getDate()} ${EN_SHORT_MONTHS[date.getMonth()]}`
  }
  return `${date.getDate()} ${KHMER_MONTHS[date.getMonth()]}`
}
