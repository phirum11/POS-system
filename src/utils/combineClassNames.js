export function combineClassNames(...classNameValues) {
  const combinedClassNames = []

  for (const classNameValue of classNameValues) {
    if (!classNameValue) continue

    if (typeof classNameValue === 'string') {
      combinedClassNames.push(classNameValue)
    } else if (Array.isArray(classNameValue)) {
      const nestedClassNames = combineClassNames(...classNameValue)
      if (nestedClassNames) {
        combinedClassNames.push(nestedClassNames)
      }
    } else if (typeof classNameValue === 'object') {
      for (const [conditionalClassName, shouldInclude] of Object.entries(classNameValue)) {
        if (shouldInclude) combinedClassNames.push(conditionalClassName)
      }
    }
  }

  return combinedClassNames.join(' ')
}
