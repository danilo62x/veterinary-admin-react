import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const PETS = [
  { id: '1', nome: 'Thor', especie: 'Cão', raca: 'Golden Retriever', tutor: 'Carlos Mendes', idade: '3 anos', peso: '32 kg', status: 'Ativo', ultima_consulta: '20/06/2026' },
  { id: '2', nome: 'Mel', especie: 'Gato', raca: 'Persa', tutor: 'Fernanda Rocha', idade: '5 anos', peso: '4,2 kg', status: 'Ativo', ultima_consulta: '18/06/2026' },
  { id: '3', nome: 'Bolinha', especie: 'Cão', raca: 'Poodle', tutor: 'Ricardo Alves', idade: '7 anos', peso: '6,5 kg', status: 'Ativo', ultima_consulta: '22/06/2026' },
  { id: '4', nome: 'Luna', especie: 'Gato', raca: 'Siamês', tutor: 'Juliana Costa', idade: '2 anos', peso: '3,8 kg', status: 'Internado', ultima_consulta: '25/06/2026' },
  { id: '5', nome: 'Rex', especie: 'Cão', raca: 'Pastor Alemão', tutor: 'Bruno Oliveira', idade: '4 anos', peso: '38 kg', status: 'Ativo', ultima_consulta: '24/06/2026' },
  { id: '6', nome: 'Pimenta', especie: 'Gato', raca: 'Vira-lata', tutor: 'Aline Teixeira', idade: '1 ano', peso: '2,9 kg', status: 'Ativo', ultima_consulta: '19/06/2026' },
  { id: '7', nome: 'Duque', especie: 'Cão', raca: 'Labrador', tutor: 'Marcos Ferreira', idade: '6 anos', peso: '29 kg', status: 'Inativo', ultima_consulta: '10/05/2026' },
  { id: '8', nome: 'Coco', especie: 'Ave', raca: 'Calopsita', tutor: 'Patrícia Lima', idade: '2 anos', peso: '90 g', status: 'Ativo', ultima_consulta: '15/06/2026' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Internado') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

const ESPECIES = ['', 'Cão', 'Gato', 'Ave', 'Roedor']

export default function PetsPage() {
  usePageTitle('Pets')
  const [search, setSearch] = useState('')
  const [especieFilter, setEspecieFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      PETS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.tutor.toLowerCase().includes(search.toLowerCase())) return false
        if (especieFilter && r.especie !== especieFilter) return false
        return true
      }),
    [search, especieFilter]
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
          <h1 className="text-title-sm font-bold text-heading">Pets</h1>
          <p className="mt-1 text-sm text-muted">Animais cadastrados na clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Cadastrar pet
        </button>
      </div>

      <CardComponent
        title="Todos os pets"
        subtitle="Filtre por espécie ou busque por nome/tutor"
        icon="paw"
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
              value={especieFilter}
              onChange={(e) => setEspecieFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              {ESPECIES.map((e) => (
                <option key={e} value={e}>{e || 'Todas espécies'}</option>
              ))}
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {PETS.length} pets</span>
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
              {selected.length} pet{selected.length !== 1 ? 's' : ''} selecionado{selected.length !== 1 ? 's' : ''}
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
                <th className="py-3 pr-4 font-medium">Pet</th>
                <th className="py-3 pr-4 font-medium">Espécie / Raça</th>
                <th className="py-3 pr-4 font-medium">Tutor</th>
                <th className="py-3 pr-4 font-medium">Idade</th>
                <th className="py-3 pr-4 font-medium">Peso</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Última consulta</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input type="checkbox" checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.charAt(0)}
                      </span>
                      <span className="font-medium text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div>
                      <span className="font-medium text-heading">{row.especie}</span>
                      <span className="block text-xs text-muted">{row.raca}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.tutor}</td>
                  <td className="py-3 pr-4 text-muted">{row.idade}</td>
                  <td className="py-3 pr-4 text-muted">{row.peso}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.ultima_consulta}</td>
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
                <tr><td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum pet encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
