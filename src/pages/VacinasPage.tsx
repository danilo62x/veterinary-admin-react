import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const VACINAS = [
  { id: '1', vacina: 'V10 (Múltipla)', pet: 'Thor', especie: 'Cão', tutor: 'Carlos Mendes', veterinario: 'Dra. Ana Lima', lote: 'B2024-112', aplicacao: '20/06/2026', proxima: '20/06/2027', status: 'Em dia' },
  { id: '2', vacina: 'Antirrábica', pet: 'Mel', especie: 'Gato', tutor: 'Fernanda Rocha', veterinario: 'Dr. Pedro Souza', lote: 'R2025-045', aplicacao: '18/06/2026', proxima: '18/06/2027', status: 'Em dia' },
  { id: '3', vacina: 'Gripe Felina', pet: 'Bolinha', especie: 'Cão', tutor: 'Ricardo Alves', veterinario: 'Dra. Ana Lima', lote: 'G2024-078', aplicacao: '10/01/2026', proxima: '10/01/2027', status: 'Em dia' },
  { id: '4', vacina: 'V4 (Quádrupla)', pet: 'Luna', especie: 'Gato', tutor: 'Juliana Costa', veterinario: 'Dr. Marcos Vieira', lote: 'Q2024-033', aplicacao: '05/05/2025', proxima: '05/05/2026', status: 'Vencida' },
  { id: '5', vacina: 'V10 (Múltipla)', pet: 'Rex', especie: 'Cão', tutor: 'Bruno Oliveira', veterinario: 'Dra. Ana Lima', lote: 'B2025-201', aplicacao: '01/06/2026', proxima: '01/06/2027', status: 'Em dia' },
  { id: '6', vacina: 'Antirrábica', pet: 'Pimenta', especie: 'Gato', tutor: 'Aline Teixeira', veterinario: 'Dr. Pedro Souza', lote: 'R2024-099', aplicacao: '15/03/2025', proxima: '15/03/2026', status: 'Vencida' },
  { id: '7', vacina: 'V10 (Múltipla)', pet: 'Duque', especie: 'Cão', tutor: 'Marcos Ferreira', veterinario: 'Dra. Ana Lima', lote: 'B2026-007', aplicacao: '10/05/2026', proxima: '10/05/2027', status: 'Em dia' },
  { id: '8', vacina: 'Antirrábica', pet: 'Thor', especie: 'Cão', tutor: 'Carlos Mendes', veterinario: 'Dr. Pedro Souza', lote: 'R2025-130', aplicacao: '25/06/2025', proxima: '25/06/2026', status: 'Vence em breve' },
]

function statusClass(status: string) {
  if (status === 'Em dia') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Vence em breve') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function VacinasPage() {
  usePageTitle('Vacinas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      VACINAS.filter((r) => {
        if (search && !r.pet.toLowerCase().includes(search.toLowerCase()) && !r.vacina.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Vacinas</h1>
          <p className="mt-1 text-sm text-muted">Controle vacinal dos pets cadastrados.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Registrar vacina
        </button>
      </div>

      <CardComponent
        title="Histórico de vacinação"
        subtitle="Filtre por status ou busque por pet/vacina"
        icon="shield"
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
              <option value="Em dia">Em dia</option>
              <option value="Vence em breve">Vence em breve</option>
              <option value="Vencida">Vencida</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {VACINAS.length} registros</span>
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
              {selected.length} registro{selected.length !== 1 ? 's' : ''} selecionado{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
              <button className="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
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
                <th className="py-3 pr-4 font-medium">Vacina</th>
                <th className="py-3 pr-4 font-medium">Pet</th>
                <th className="py-3 pr-4 font-medium">Tutor</th>
                <th className="py-3 pr-4 font-medium">Veterinário</th>
                <th className="py-3 pr-4 font-medium">Lote</th>
                <th className="py-3 pr-4 font-medium">Aplicação</th>
                <th className="py-3 pr-4 font-medium">Próxima dose</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.vacina}</td>
                  <td className="py-3 pr-4">
                    <div>
                      <span className="font-medium text-heading">{row.pet}</span>
                      <span className="ml-2 text-xs text-muted">{row.especie}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.tutor}</td>
                  <td className="py-3 pr-4 text-muted">{row.veterinario}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.lote}</td>
                  <td className="py-3 pr-4 text-muted">{row.aplicacao}</td>
                  <td className="py-3 pr-4 text-muted">{row.proxima}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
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
                <tr><td colSpan={10} className="py-8 text-center text-sm text-muted">Nenhuma vacina encontrada.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
