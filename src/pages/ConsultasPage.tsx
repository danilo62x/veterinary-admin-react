import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const CONSULTAS = [
  { id: '1', pet: 'Thor', especie: 'Cão', tutor: 'Carlos Mendes', veterinario: 'Dra. Ana Lima', tipo: 'Consulta geral', status: 'Realizada', data: '20/06/2026', hora: '09:00' },
  { id: '2', pet: 'Mel', especie: 'Gato', tutor: 'Fernanda Rocha', veterinario: 'Dr. Pedro Souza', tipo: 'Vacinação', status: 'Agendada', data: '28/06/2026', hora: '10:30' },
  { id: '3', pet: 'Bolinha', especie: 'Cão', tutor: 'Ricardo Alves', veterinario: 'Dra. Ana Lima', tipo: 'Retorno', status: 'Realizada', data: '22/06/2026', hora: '14:00' },
  { id: '4', pet: 'Luna', especie: 'Gato', tutor: 'Juliana Costa', veterinario: 'Dr. Marcos Vieira', tipo: 'Cirurgia', status: 'Cancelada', data: '25/06/2026', hora: '08:00' },
  { id: '5', pet: 'Rex', especie: 'Cão', tutor: 'Bruno Oliveira', veterinario: 'Dra. Ana Lima', tipo: 'Emergência', status: 'Realizada', data: '24/06/2026', hora: '16:45' },
  { id: '6', pet: 'Pimenta', especie: 'Gato', tutor: 'Aline Teixeira', veterinario: 'Dr. Pedro Souza', tipo: 'Consulta geral', status: 'Agendada', data: '30/06/2026', hora: '11:00' },
  { id: '7', pet: 'Duque', especie: 'Cão', tutor: 'Marcos Ferreira', veterinario: 'Dra. Ana Lima', tipo: 'Vacinação', status: 'Realizada', data: '10/05/2026', hora: '09:30' },
  { id: '8', pet: 'Coco', especie: 'Ave', tutor: 'Patrícia Lima', veterinario: 'Dr. Marcos Vieira', tipo: 'Exame', status: 'Agendada', data: '02/07/2026', hora: '15:00' },
]

function statusClass(status: string) {
  if (status === 'Realizada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Agendada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function ConsultasPage() {
  usePageTitle('Consultas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      CONSULTAS.filter((r) => {
        if (search && !r.pet.toLowerCase().includes(search.toLowerCase()) && !r.tutor.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))

  function toggleAll() {
    if (allSelected) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Consultas</h1>
          <p className="mt-1 text-sm text-muted">Agendamentos e atendimentos realizados na clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Agendar consulta
        </button>
      </div>

      <CardComponent
        title="Todas as consultas"
        subtitle="Filtre por status ou busque por pet/tutor"
        icon="calendar"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Agendada">Agendada</option>
              <option value="Realizada">Realizada</option>
              <option value="Cancelada">Cancelada</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {CONSULTAS.length} consultas</span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} consulta{selected.length !== 1 ? 's' : ''} selecionada{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Cancelar</button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                </th>
                <th className="py-3 pr-4 font-medium">#</th>
                <th className="py-3 pr-4 font-medium">Pet</th>
                <th className="py-3 pr-4 font-medium">Tutor</th>
                <th className="py-3 pr-4 font-medium">Veterinário</th>
                <th className="py-3 pr-4 font-medium">Tipo</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data / Hora</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">#{row.id.padStart(5, '0')}</td>
                  <td className="py-3 pr-4">
                    <div>
                      <span className="font-medium text-heading">{row.pet}</span>
                      <span className="ml-2 text-xs text-muted">{row.especie}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.tutor}</td>
                  <td className="py-3 pr-4 text-muted">{row.veterinario}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                      {row.tipo}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">
                    <div>
                      <span className="block">{row.data}</span>
                      <span className="block text-xs">{row.hora}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="eye" size={16} /></button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="edit" size={16} /></button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><IconBase name="trash" size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhuma consulta encontrada.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}

