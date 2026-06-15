import { Check, Minus, X } from 'lucide-react'
import { GlassSurface } from '@/components/GlassSurface'
import { viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'

type OthersValue = false | 'partial'

interface ComparisonRow {
  feature: string
  others: OthersValue
}

const rows: ComparisonRow[] = [
  {
    feature: 'Intensive session structure (not open-ended venting)',
    others: 'partial',
  },
  {
    feature: 'Gen Z & Indian cultural context built in',
    others: false,
  },
  {
    feature: 'All major Indian native languages (Hindi, Tamil, Telugu, Bengali, Marathi & more)',
    others: 'partial',
  },
  {
    feature: 'RCI-licensed clinician network',
    others: 'partial',
  },
  {
    feature: 'Organizational / career psychology (1:1)',
    others: false,
  },
  {
    feature: 'Corporate wellness packages (INR)',
    others: 'partial',
  },
  {
    feature: 'Trainee psychologist academy pipeline',
    others: false,
  },
  {
    feature: 'Outcome tracking between sessions',
    others: 'partial',
  },
  {
    feature: 'Same therapist continuity',
    others: 'partial',
  },
]

function OthersCell({ value }: { value: OthersValue }) {
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-1 text-brand-text-muted dark:text-brand-dark-muted">
        <X className="h-4 w-4" /> No
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 text-brand-gold">
      <Minus className="h-4 w-4" /> Limited
    </span>
  )
}

export function ComparisonTable() {
  return (
    <GlassSurface
      variant="card"
      accent="sage"
      shimmer={false}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      className="overflow-hidden rounded-[2rem] p-1"
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-brand-sage/20 dark:border-white/10">
              <th className="p-4 font-heading font-semibold text-brand-text-main dark:text-brand-dark-text">
                Feature
              </th>
              <th className="bg-brand-gold/15 p-4 font-heading font-bold text-brand-text-main dark:bg-brand-gold/10 dark:text-brand-dark-text">
                MentaLens
              </th>
              <th className="p-4 font-medium text-brand-text-muted dark:text-brand-dark-muted">
                Others
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.feature}
                className={cn(
                  'border-b border-brand-sage/10 transition hover:bg-white/40 dark:border-white/5 dark:hover:bg-white/5',
                  i % 2 === 0 && 'bg-brand-surface/30 dark:bg-white/[0.02]',
                )}
              >
                <td className="p-4 font-medium text-brand-text-main dark:text-brand-dark-text">
                  {row.feature}
                </td>
                <td className="bg-brand-gold/10 p-4 dark:bg-brand-gold/5">
                  <span className="inline-flex items-center gap-1 text-brand-teal dark:text-brand-sage">
                    <Check className="h-4 w-4" /> Yes
                  </span>
                </td>
                <td className="p-4">
                  <OthersCell value={row.others} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassSurface>
  )
}
