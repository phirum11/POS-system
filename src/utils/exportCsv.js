/**
 * Escape a single value according to RFC-4180 CSV rules.
 */
function escapeCsvCell(value) {
  if (value === null || value === undefined) return ''
  const str = String(value)
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

/**
 * Trigger a client-side CSV file download with a UTF-8 BOM for Khmer Excel support.
 */
export function downloadCsv(filename, headers, rows) {
  const safeName = filename.endsWith('.csv') ? filename : `${filename}.csv`
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ]
  const csvContent = `\uFEFF${lines.join('\r\n')}`
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', safeName)
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/**
 * Parse RFC-4180 CSV text (including optional UTF-8 BOM) into { headers, rows }.
 */
export function parseCsvText(text) {
  const cleaned = String(text || '').replace(/^\uFEFF/, '')
  const records = []
  let currentRow = []
  let currentField = ''
  let inQuotes = false

  for (let i = 0; i < cleaned.length; i += 1) {
    const chapter = cleaned[i]
    const next = cleaned[i + 1]

    if (inQuotes) {
      if (chapter === '"' && next === '"') {
        currentField += '"'
        i += 1
      } else if (chapter === '"') {
        inQuotes = false
      } else {
        currentField += chapter
      }
    } else if (chapter === '"') {
      inQuotes = true
    } else if (chapter === ',') {
      currentRow.push(currentField)
      currentField = ''
    } else if (chapter === '\r' && next === '\n') {
      currentRow.push(currentField)
      records.push(currentRow)
      currentRow = []
      currentField = ''
      i += 1
    } else if (chapter === '\n' || ch === '\r') {
      currentRow.push(currentField)
      records.push(currentRow)
      currentRow = []
      currentField = ''
    } else {
      currentField += ch
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField)
    records.push(currentRow)
  }

  const nonEmpty = records.filter((row) => row.some((cell) => cell.trim() !== ''))
  if (nonEmpty.length < 2) {
    return { headers: nonEmpty[0] ?? [], rows: [] }
  }

  const headers = nonEmpty[0].map((header) => header.trim())
  const rows = nonEmpty.slice(1).map((values) => {
    const entry = {}
    headers.forEach((header, index) => {
      entry[header.toLowerCase()] = (values[index] ?? '').trim()
    })
    return entry
  })

  return { headers, rows }
}
