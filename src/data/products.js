const RAW_PRODUCT_IMAGES = import.meta.glob('../assets/images/products/*', {
  eager: true,
  import: 'default',
})

const IMAGE_BY_INDEX = Object.entries(RAW_PRODUCT_IMAGES).reduce((acc, [filePath, assetUrl]) => {
  const fileName = filePath.split('/').pop() || ''
  const idx = Number.parseInt(fileName.split('-')[0], 10)
  if (Number.isFinite(idx)) {
    acc[idx] = assetUrl
  }
  return acc
}, {})

const RAW_PRODUCT_CATALOG = [
  // 01 - 12: Original store showcase items
  { index: 1, name: 'កាហ្វេឡាតេទឹកកក', category: 'coffee', price: 10000, cost: 4200, unit: 'កែវ', stock: 48, minStock: 10, isFavorite: true },
  { index: 2, name: 'នំក្រូសង់ប៊ឺស្រួយ', category: 'bakery', price: 8500, cost: 3800, unit: 'ដុំ', stock: 26, minStock: 8, isFavorite: true },
  { index: 3, name: 'នំប៉័ងប័រ និងពងទា', category: 'food', price: 16000, cost: 7200, unit: 'ចាន', stock: 18, minStock: 5, isFavorite: true },
  { index: 4, name: 'ម៉ាត់ឆាទឹកដោះគោទឹកកក', category: 'drinks', price: 12000, cost: 5000, unit: 'កែវ', stock: 34, minStock: 10, isFavorite: true },
  { index: 5, name: 'ស្មូទីស្វាយទុំ', category: 'drinks', price: 10500, cost: 4300, unit: 'កែវ', stock: 30, minStock: 8, isFavorite: true },
  { index: 6, name: 'នំម៉ាហ្វីនសូកូឡា', category: 'bakery', price: 7500, cost: 3200, unit: 'ដុំ', stock: 22, minStock: 6 },
  { index: 7, name: 'នំឃុកឃីសូកូឡា', category: 'bakery', price: 6000, cost: 2400, unit: 'ដុំ', stock: 40, minStock: 10 },
  { index: 8, name: 'នំប៉័ងអាំងប៊ឺទឹកឃ្មុំ', category: 'food', price: 12500, cost: 5400, unit: 'ចាន', stock: 20, minStock: 6 },
  { index: 9, name: 'តែក្រូចឆ្មារផ្លែប៉េស', category: 'drinks', price: 9000, cost: 3500, unit: 'កែវ', stock: 44, minStock: 10, isFavorite: true },
  { index: 10, name: 'នំរមូលក្លិនឈើអែម', category: 'bakery', price: 9500, cost: 4000, unit: 'ដុំ', stock: 19, minStock: 6 },
  { index: 11, name: 'កាហ្វេខ្មៅទឹកកក', category: 'coffee', price: 7000, cost: 2600, unit: 'កែវ', stock: 65, minStock: 12, isFavorite: true },
  { index: 12, name: 'ទឹកបរិសុទ្ធ ៥០០មល', category: 'groceries', price: 2000, cost: 900, unit: 'ដប', stock: 120, minStock: 24, isFavorite: true },

  // 13 - 30: Coffee (18)
  { index: 13, name: 'គ្រាប់កាហ្វេលីង អារ៉ាប៊ីកា', category: 'coffee', price: 32000, cost: 18000, unit: 'កញ្ចប់ 250g', stock: 15, minStock: 5 },
  { index: 14, name: 'កាហ្វេហ្វូមទឹកដោះគោពិសេស', category: 'coffee', price: 13000, cost: 5500, unit: 'កែវ', stock: 28, minStock: 8 },
  { index: 15, name: 'អេសប្រេសូទ្វេដង (Double)', category: 'coffee', price: 8000, cost: 3100, unit: 'ពែង', stock: 50, minStock: 10 },
  { index: 16, name: 'កាហ្វេអាមេរិកាណូក្តៅ', category: 'coffee', price: 7500, cost: 2800, unit: 'ពែង', stock: 54, minStock: 10 },
  { index: 17, name: 'កាហ្វេកាពូឈីណូ', category: 'coffee', price: 10500, cost: 4300, unit: 'ពែង', stock: 36, minStock: 8, isFavorite: true },
  { index: 18, name: 'កាហ្វេម៉ូកាក្តៅ', category: 'coffee', price: 11500, cost: 4800, unit: 'ពែង', stock: 32, minStock: 8 },
  { index: 19, name: 'កាហ្វេដូងក្រអូបទឹកកក', category: 'coffee', price: 12000, cost: 5100, unit: 'កែវ', stock: 29, minStock: 8, isFavorite: true },
  { index: 20, name: 'កាហ្វេទឹកដោះគោខាប់ទឹកកក', category: 'coffee', price: 7500, cost: 3000, unit: 'កែវ', stock: 62, minStock: 15, isFavorite: true },
  { index: 21, name: 'កាហ្វេការ៉ាមែលម៉ាគីយ៉ាតូ', category: 'coffee', price: 12500, cost: 5200, unit: 'កែវ', stock: 24, minStock: 8 },
  { index: 22, name: 'កាហ្វេហ្វ្លែតវ៉ាយ (Flat White)', category: 'coffee', price: 11000, cost: 4500, unit: 'ពែង', stock: 30, minStock: 8 },
  { index: 23, name: 'កាហ្វេត្រជាក់ Cold Brew', category: 'coffee', price: 11500, cost: 4700, unit: 'ដប', stock: 4, minStock: 8 },
  { index: 24, name: 'កាហ្វេវ៉ានីឡាឡាតេ', category: 'coffee', price: 12000, cost: 4900, unit: 'កែវ', stock: 31, minStock: 8 },
  { index: 25, name: 'គ្រាប់កាហ្វេលីងមណ្ឌលគិរី', category: 'coffee', price: 28000, cost: 16000, unit: 'កញ្ចប់ 250g', stock: 16, minStock: 5 },
  { index: 26, name: 'កាហ្វេក្រែមប្រៃទឹកកក', category: 'coffee', price: 12500, cost: 5300, unit: 'កែវ', stock: 27, minStock: 8 },
  { index: 27, name: 'កាហ្វេហ្សែលណាត់ (Hazelnut)', category: 'coffee', price: 12500, cost: 5200, unit: 'កែវ', stock: 21, minStock: 6 },
  { index: 28, name: 'កាហ្វេចម្រោះដៃ (Pour Over)', category: 'coffee', price: 13500, cost: 5800, unit: 'ពែង', stock: 14, minStock: 5 },
  { index: 29, name: 'កាហ្វេម៉ាត់ឆាអេសប្រេសូ', category: 'coffee', price: 14000, cost: 6100, unit: 'កែវ', stock: 22, minStock: 6 },
  { index: 30, name: 'កាហ្វេខ្មៅមណ្ឌលគិរី', category: 'coffee', price: 6500, cost: 2400, unit: 'ពែង', stock: 45, minStock: 10 },

  // 31 - 47: Drinks (17)
  { index: 31, name: 'ទឹកក្រូចចម្រុះស្រស់ (Afterglow)', category: 'drinks', price: 9500, cost: 3900, unit: 'កែវ', stock: 30, minStock: 8 },
  { index: 32, name: 'ភេសជ្ជៈផ្លែឈើទឹកដោះគោស្រស់', category: 'drinks', price: 11000, cost: 4600, unit: 'កែវ', stock: 25, minStock: 6 },
  { index: 33, name: 'ទឹកផ្លែឈើត្រូពិកស្រស់', category: 'drinks', price: 10000, cost: 4100, unit: 'កែវ', stock: 33, minStock: 8 },
  { index: 34, name: 'ទឹកផ្លែប៉ោម និងការ៉ុតស្រស់', category: 'drinks', price: 9500, cost: 3800, unit: 'កែវ', stock: 22, minStock: 6 },
  { index: 35, name: 'ស្មូទីប្ល៊ូបឺរី និងប៉ោម', category: 'drinks', price: 12500, cost: 5200, unit: 'កែវ', stock: 26, minStock: 8 },
  { index: 36, name: 'ទឹកផ្លែប៉ោមខ្ញីស្រស់', category: 'drinks', price: 9000, cost: 3600, unit: 'កែវ', stock: 20, minStock: 6 },
  { index: 37, name: 'ស្មូទីចេក និងត្រសក់ស្រូវ', category: 'drinks', price: 11000, cost: 4500, unit: 'កែវ', stock: 18, minStock: 6 },
  { index: 38, name: 'ទឹកដោះគោចេកក្រឡុក', category: 'drinks', price: 10500, cost: 4300, unit: 'កែវ', stock: 28, minStock: 8 },
  { index: 39, name: 'ស្ត្រប៊ឺរីចេកក្រឡុក', category: 'drinks', price: 12000, cost: 5000, unit: 'កែវ', stock: 24, minStock: 8 },
  { index: 40, name: 'ស្មូទីស្ត្រប៊ឺរីទឹកកកឈូស', category: 'drinks', price: 11500, cost: 4800, unit: 'កែវ', stock: 3, minStock: 8 },
  { index: 41, name: 'សូដាផ្លែប៉ាស្យុងស្រស់', category: 'drinks', price: 9500, cost: 3700, unit: 'កែវ', stock: 38, minStock: 10 },
  { index: 42, name: 'សូកូឡាក្តៅបុរាណ', category: 'drinks', price: 11000, cost: 4600, unit: 'ពែង', stock: 25, minStock: 6 },
  { index: 43, name: 'ភេសជ្ជៈកូឡាក្រូចឆ្មារ', category: 'drinks', price: 6500, cost: 2500, unit: 'កែវ', stock: 46, minStock: 10 },
  { index: 44, name: 'ទឹកក្រានបឺរីស្រស់', category: 'drinks', price: 10000, cost: 4100, unit: 'កែវ', stock: 19, minStock: 6 },
  { index: 45, name: 'សូដាក្រែមវ៉ានីឡា', category: 'drinks', price: 9500, cost: 3900, unit: 'កែវ', stock: 21, minStock: 6 },
  { index: 46, name: 'ហ្វ្រាប៉េទឹកដោះគោត្រជាក់', category: 'drinks', price: 12500, cost: 5300, unit: 'កែវ', stock: 27, minStock: 8 },
  { index: 47, name: 'ទឹកផ្លែឈើត្រជាក់ស្រស់', category: 'drinks', price: 9500, cost: 3800, unit: 'កែវ', stock: 34, minStock: 8 },

  // 48 - 63: Bakery (16)
  { index: 48, name: 'នំប៊ីស្គីតស្រួយអូតមីល', category: 'bakery', price: 6500, cost: 2700, unit: 'កញ្ចប់', stock: 32, minStock: 8 },
  { index: 49, name: 'នំខេកផ្លែប៉ោមទន់', category: 'bakery', price: 13500, cost: 6000, unit: 'ចំណិត', stock: 14, minStock: 5 },
  { index: 50, name: 'នំតាតផ្លែប៉ោមអាល់ម៉ុន', category: 'bakery', price: 14500, cost: 6500, unit: 'ចំណិត', stock: 12, minStock: 5 },
  { index: 51, name: 'នំផាយផ្លែប៉ោមដុតថ្មី', category: 'bakery', price: 13000, cost: 5800, unit: 'ចំណិត', stock: 16, minStock: 5 },
  { index: 52, name: 'នំផាយតូចឈើអែម', category: 'bakery', price: 8000, cost: 3400, unit: 'ដុំ', stock: 24, minStock: 6 },
  { index: 53, name: 'នំចេកខ្ទិះគ្រាប់សាគូ', category: 'bakery', price: 7500, cost: 3100, unit: 'ចាន', stock: 18, minStock: 5 },
  { index: 54, name: 'នំតាតរ៉ាសបឺរីប៊ឺ', category: 'bakery', price: 12000, cost: 5200, unit: 'ដុំ', stock: 15, minStock: 5 },
  { index: 55, name: 'នំប៉ាខ្លាវ៉ាសូកូឡាគ្រាប់ធញ្ញជាតិ', category: 'bakery', price: 15000, cost: 6800, unit: 'ដុំ', stock: 11, minStock: 5 },
  { index: 56, name: 'ផេនខេកចេកទឹកឃ្មុំ', category: 'bakery', price: 12500, cost: 5200, unit: 'ចាន', stock: 20, minStock: 6 },
  { index: 57, name: 'នំខេកបួនពណ៌អាល់ម៉ុន', category: 'bakery', price: 14000, cost: 6300, unit: 'ចំណិត', stock: 0, minStock: 5 },
  { index: 58, name: 'ផេនខេកមើមឆៃថាវក្រហម', category: 'bakery', price: 13000, cost: 5600, unit: 'ចាន', stock: 12, minStock: 5 },
  { index: 59, name: 'នំខេកប៊ឺហូឡង់', category: 'bakery', price: 12500, cost: 5400, unit: 'ចំណិត', stock: 17, minStock: 5 },
  { index: 60, name: 'នំខេកការ៉ុតសូកូឡា', category: 'bakery', price: 13500, cost: 5900, unit: 'ចំណិត', stock: 15, minStock: 5 },
  { index: 61, name: 'សូកូឡាត្រាហ្វលទន់ (Truffles)', category: 'bakery', price: 9500, cost: 4000, unit: 'ប្រអប់ ៤ គ្រាប់', stock: 26, minStock: 6 },
  { index: 62, name: 'នំប៉័ងពូឌីងប៊ឺស្រស់', category: 'bakery', price: 11500, cost: 4900, unit: 'ចាន', stock: 14, minStock: 5 },
  { index: 63, name: 'នំឃុកឃីទឹកឃ្មុំស្រួយ', category: 'bakery', price: 7000, cost: 2800, unit: 'កញ្ចប់', stock: 35, minStock: 8 },

  // 64 - 81: Food (18)
  { index: 64, name: 'ឈុតអាហារពេលព្រឹកត្រីអំបិល', category: 'food', price: 19500, cost: 9200, unit: 'ចាន', stock: 15, minStock: 5 },
  { index: 65, name: 'នំប៉័ងចៀនស៊ុតអូមែលឡែត', category: 'food', price: 11000, cost: 4600, unit: 'ចាន', stock: 28, minStock: 8 },
  { index: 66, name: 'ដំឡូងបារាំងចៀនអាហារព្រឹក', category: 'food', price: 12000, cost: 4800, unit: 'ចាន', stock: 25, minStock: 6 },
  { index: 67, name: 'ផេនខេកតូចៗជាមួយស្ករ', category: 'food', price: 13500, cost: 5600, unit: 'ចាន', stock: 22, minStock: 6 },
  { index: 68, name: 'អាហារពេលព្រឹកបែបអង់គ្លេស', category: 'food', price: 24000, cost: 11200, unit: 'ឈុត', stock: 16, minStock: 5 },
  { index: 69, name: 'នំស្រទាប់ស្តើងអាំងក្រែម', category: 'food', price: 15000, cost: 6500, unit: 'ចាន', stock: 14, minStock: 5 },
  { index: 70, name: 'នំស្រួយផ្លែឈើនិងឈីសក្រែម', category: 'food', price: 14000, cost: 6100, unit: 'ចាន', stock: 18, minStock: 5 },
  { index: 71, name: 'ឈុតអាហារព្រឹកសាច់ក្រកពងទា', category: 'food', price: 26000, cost: 12500, unit: 'ឈុត', stock: 14, minStock: 5, isFavorite: true },
  { index: 72, name: 'បបរពោតក្រឡុកប៊ឺក្តៅ', category: 'food', price: 11500, cost: 4500, unit: 'ចាន', stock: 20, minStock: 6 },
  { index: 73, name: 'នំបំពងខ្ទិះដូងក្តៅ', category: 'food', price: 8500, cost: 3400, unit: 'ចាន', stock: 24, minStock: 6 },
  { index: 74, name: 'បបរគ្រាប់ពោតផ្អែមឈើអែម', category: 'food', price: 10500, cost: 4100, unit: 'ចាន', stock: 18, minStock: 5 },
  { index: 75, name: 'ផេនខេកអូតមីលសុខភាព', category: 'food', price: 13000, cost: 5300, unit: 'ចាន', stock: 19, minStock: 5 },
  { index: 76, name: 'ប៊ឺហ្គឺសាច់មាន់អាំងឈីស', category: 'food', price: 21000, cost: 9800, unit: 'ឈុត', stock: 23, minStock: 6 },
  { index: 77, name: 'សាច់មាន់អាំងគ្រឿងខ្ទិះដូង', category: 'food', price: 23500, cost: 11000, unit: 'ចាន', stock: 17, minStock: 5 },
  { index: 78, name: 'ស៊ុបសាច់មាន់បន្លែគ្រប់មុខ', category: 'food', price: 22000, cost: 10200, unit: 'ចាន', stock: 13, minStock: 5 },
  { index: 79, name: 'ការីសាច់មាន់ដំឡូងបារាំង', category: 'food', price: 20500, cost: 9500, unit: 'ចាន', stock: 19, minStock: 5 },
  { index: 80, name: 'មាន់ខទឹកស៊ីអ៊ីវពិសេស', category: 'food', price: 21500, cost: 10000, unit: 'ចាន', stock: 2, minStock: 5 },
  { index: 81, name: 'សាំងវិចសាច់មាន់បំពងស្រួយ', category: 'food', price: 18500, cost: 8400, unit: 'ដុំ', stock: 27, minStock: 8 },

  // 82 - 100: Groceries (19)
  { index: 82, name: 'ផ្លែប៉ោមក្រហមស្រស់', category: 'groceries', price: 14000, cost: 8500, unit: 'គីឡូក្រាម', stock: 42, minStock: 10 },
  { index: 83, name: 'សាច់គោស្ទេកក្លាស្សេ', category: 'groceries', price: 48000, cost: 34000, unit: 'កញ្ចប់ 500g', stock: 16, minStock: 5 },
  { index: 84, name: 'សាច់ទ្រូងមាន់ស្រស់', category: 'groceries', price: 18500, cost: 12500, unit: 'គីឡូក្រាម', stock: 24, minStock: 8 },
  { index: 85, name: 'ប្រេងឆាបន្លែ ១ លីត្រ', category: 'groceries', price: 11500, cost: 8200, unit: 'ដប', stock: 38, minStock: 10 },
  { index: 86, name: 'ត្រសក់ស្រស់ធម្មជាតិ', category: 'groceries', price: 4500, cost: 2400, unit: 'គីឡូក្រាម', stock: 50, minStock: 12 },
  { index: 87, name: 'ពងមាន់ស្រែ ១០ គ្រាប់', category: 'groceries', price: 9000, cost: 6400, unit: 'ប្រអប់', stock: 45, minStock: 10 },
  { index: 88, name: 'សាច់ត្រីសាល់ម៉ុនហ្វីឡេ', category: 'groceries', price: 42000, cost: 29500, unit: 'កញ្ចប់ 400g', stock: 14, minStock: 5 },
  { index: 89, name: 'ម្ទេសប្លោកបៃតងស្រស់', category: 'groceries', price: 8000, cost: 4800, unit: 'គីឡូក្រាម', stock: 28, minStock: 8 },
  { index: 90, name: 'ម្ទេសដៃនាងខ្ចីស្រស់', category: 'groceries', price: 7500, cost: 4200, unit: 'គីឡូក្រាម', stock: 30, minStock: 8 },
  { index: 91, name: 'ទឹកឃ្មុំព្រៃធម្មជាតិ ៣៥០ក្រាម', category: 'groceries', price: 28000, cost: 18500, unit: 'ក្រឡ', stock: 22, minStock: 6 },
  { index: 92, name: 'ការ៉េមវ៉ានីឡាប្រអប់', category: 'groceries', price: 16500, cost: 10800, unit: 'ប្រអប់', stock: 19, minStock: 6 },
  { index: 93, name: 'ទឹកផ្លែឈើប្រអប់ ១ លីត្រ', category: 'groceries', price: 9500, cost: 6200, unit: 'ប្រអប់', stock: 40, minStock: 10 },
  { index: 94, name: 'ផ្លែគីវីស្រស់នាំចូល', category: 'groceries', price: 19000, cost: 12500, unit: 'គីឡូក្រាម', stock: 18, minStock: 5 },
  { index: 95, name: 'ក្រូចឆ្មារលឿងស្រស់', category: 'groceries', price: 12000, cost: 7400, unit: 'គីឡូក្រាម', stock: 3, minStock: 8 },
  { index: 96, name: 'ទឹកដោះគោស្រស់សុទ្ធ ១ លីត្រ', category: 'groceries', price: 10500, cost: 7100, unit: 'ដប', stock: 36, minStock: 10 },
  { index: 97, name: 'ផ្លែម៉ាល់បឺរីស្រស់', category: 'groceries', price: 16000, cost: 10500, unit: 'ប្រអប់ 250g', stock: 0, minStock: 5 },
  { index: 98, name: 'កាហ្វេប្រអប់ Nescafe', category: 'groceries', price: 22500, cost: 15800, unit: 'កំប៉ុង', stock: 32, minStock: 8 },
  { index: 99, name: 'ដំឡូងបារាំងស្រស់', category: 'groceries', price: 6500, cost: 3800, unit: 'គីឡូក្រាម', stock: 55, minStock: 12 },
  { index: 100, name: 'ម្សៅប្រូតេអ៊ីនហាត់ប្រាណ', category: 'groceries', price: 95000, cost: 68000, unit: 'កំប៉ុង 900g', stock: 11, minStock: 4 },
]

export const INITIAL_PRODUCTS = RAW_PRODUCT_CATALOG.map((item) => {
  const num = String(item.index).padStart(3, '0')
  const sku = `KP-${num}`
  return {
    id: `prod-${num}`,
    name: item.name,
    sku,
    barcode: `8851000${num.padStart(5, '0')}`,
    price: item.price,
    cost: item.cost,
    unit: item.unit,
    category: item.category,
    stock: item.stock,
    minStock: item.minStock,
    isFavorite: Boolean(item.isFavorite),
    image: IMAGE_BY_INDEX[item.index] || '',
  }
})
