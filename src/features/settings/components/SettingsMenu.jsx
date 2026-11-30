import React from 'react'
import { ChevronRight, Globe, Printer, RefreshCw, Store, Tag, Users } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'

const SettingsMenu = ({ settings, isOnline, onOpenSection }) => {
  const items = [
    {
      id: 'storeInfo',
      title: 'ព័ត៌មានហាង',
      description: 'ឈ្មោះហាង ប្រភេទអាជីវកម្ម សាខា និងចំណុចលក់',
      badge: settings?.storeInfo?.name || 'មិនទាន់កំណត់',
      icon: Store,
    },
    {
      id: 'languageCurrency',
      title: 'ភាសា និងរូបិយប័ណ្ណ',
      description: 'ភាសាខ្មែរ · KHR / USD · អត្រាប្តូរប្រាក់',
      badge: settings?.languageCurrency?.language === 'en' ? 'English' : 'ខ្មែរ',
      icon: Globe,
    },
    {
      id: 'taxPricing',
      title: 'ពន្ធ និងតម្លៃ',
      description: 'ពន្ធលើការលក់ បញ្ចុះតម្លៃ និងការបង្គត់តម្លៃ',
      badge: settings?.taxPricing?.taxMode || 'កំណត់តាមហាង',
      icon: Tag,
    },
    {
      id: 'hardwareReceipt',
      title: 'ឧបករណ៍ និងបង្កាន់ដៃ',
      description: 'ម៉ាស៊ីនបោះពុម្ព ម៉ាស៊ីនស្កេន ថតលុយ និងទម្រង់បង្កាន់ដៃ',
      badge: settings?.hardwareReceipt?.printer ? 'បានភ្ជាប់' : 'មិនទាន់ភ្ជាប់',
      icon: Printer,
    },
    {
      id: 'staffPermissions',
      title: 'ក្រុមការងារ និងសិទ្ធិ',
      description: 'អ្នកគិតលុយ ប្រធានវេន អ្នកគ្រប់គ្រង និងម្ចាស់ហាង',
      badge: 'តួនាទី ៤',
      icon: Users,
    },
    {
      id: 'sync',
      title: 'ការធ្វើសមកាលកម្ម',
      description: 'លក់ជាសាច់ប្រាក់ពេលគ្មានអ៊ីនធឺណិត និងធ្វើទិន្នន័យពេលភ្ជាប់វិញ',
      badge: isOnline ? 'បានធ្វើសមកាលកម្ម' : 'ក្រៅបណ្តាញ',
      icon: RefreshCw,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <Card key={item.id} className="p-5 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-mint)] text-[var(--color-brand)]">
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[var(--color-ink)]">{item.title}</h3>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">{item.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <Badge tone="mint">{item.badge}</Badge>
              <Button variant="outline" size="sm" onClick={() => onOpenSection?.(item.id)}>
                <ChevronRight className="h-4 w-4" />
                <span>បើកការកំណត់</span>
              </Button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

export default SettingsMenu
