import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const CONSULTAS_MENSAIS = [
  { label: 'Jan', value: 55, total: '142' },
  { label: 'Fev', value: 68, total: '178' },
  { label: 'Mar', value: 72, total: '188' },
  { label: 'Abr', value: 85, total: '221' },
  { label: 'Mai', value: 90, total: '234' },
  { label: 'Jun', value: 78, total: '203' },
]

const ESPECIES = [
  { label: 'Cães', count: '1.243', delta: '+6,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Gatos', count: '876', delta: '+11,4%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Aves', count: '134', delta: '+2,8%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Roedores', count: '87', delta: '-0,5%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Outros', count: '52', delta: '+1,3%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const CONSULTAS_RECENTES = [
  { id: 1, pet: 'Thor', especie: 'Cão', tutor: 'Carlos Mendes', veterinario: 'Dra. Ana Lima', tipo: 'Consulta geral', status: 'Realizada', data: 'Hoje, 09:00' },
  { id: 2, pet: 'Mel', especie: 'Gato', tutor: 'Fernanda Rocha', veterinario: 'Dr. Pedro Souza', tipo: 'Vacinação', status: 'Agendada', data: 'Hoje, 10:30' },
  { id: 3, pet: 'Bolinha', especie: 'Cão', tutor: 'Ricardo Alves', veterinario: 'Dra. Ana Lima', tipo: 'Retorno', status: 'Realizada', data: 'Ontem, 14:00' },
  { id: 4, pet: 'Luna', especie: 'Gato', tutor: 'Juliana Costa', veterinario: 'Dr. Marcos Vieira', tipo: 'Cirurgia', status: 'Cancelada', data: '25/06/2026' },
  { id: 5, pet: 'Rex', especie: 'Cão', tutor: 'Bruno Oliveira', veterinario: 'Dra. Ana Lima', tipo: 'Emergência', status: 'Realizada', data: '24/06/2026' },
]

function statusClass(status: string) {
  if (status === 'Realizada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Agendada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Cancelada') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral da clínica nos últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Nova consulta
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Pets cadastrados" value="2.392" icon="paw" accent="brand" trend="up" trendValue="8,4%" />
        <StatsCard title="Consultas hoje" value="18" icon="calendar" accent="success" trend="up" trendValue="12,5%" />
        <StatsCard title="Tutores ativos" value="1.847" icon="users" accent="warning" trend="up" trendValue="5,1%" />
        <StatsCard title="Vacinas aplicadas" value="634" icon="shield" accent="info" trend="up" trendValue="3,7%" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <CardComponent title="Consultas mensais" subtitle="Comparativo do semestre" icon="chart" className="xl:col-span-2">
          <div className="space-y-4">
            {CONSULTAS_MENSAIS.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-16 text-right text-sm font-medium text-heading">{row.total}</span>
              </div>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="Pets por espécie" subtitle="Top 5 categorias" icon="paw">
          <ul className="space-y-4">
            {ESPECIES.map((esp) => (
              <li key={esp.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${esp.bg}`}>
                    {esp.label.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">{esp.label}</p>
                    <p className="text-xs text-muted">{esp.count} pets</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${esp.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {esp.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      <CardComponent title="Consultas recentes" subtitle="Últimas consultas registradas" icon="calendar">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Pet</th>
                <th className="py-3 pr-4 font-medium">Tutor</th>
                <th className="py-3 pr-4 font-medium">Veterinário</th>
                <th className="py-3 pr-4 font-medium">Tipo</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {CONSULTAS_RECENTES.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.pet.charAt(0)}
                      </span>
                      <div>
                        <span className="font-medium text-heading">{row.pet}</span>
                        <span className="ml-2 text-xs text-muted">{row.especie}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.tutor}</td>
                  <td className="py-3 pr-4 text-muted">{row.veterinario}</td>
                  <td className="py-3 pr-4">{row.tipo}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
