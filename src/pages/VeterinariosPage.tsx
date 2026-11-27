import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const VETERINARIOS = [
  { id: '1', nome: 'Dra. Ana Lima', crmv: 'CRMV-SP 12345', especialidade: 'Clínica Geral', telefone: '(11) 98765-0001', email: 'ana.lima@vetpanel.com.br', consultas_mes: 87, avaliacao: '4,9', status: 'Ativo', desde: '10/03/2020' },
  { id: '2', nome: 'Dr. Pedro Souza', crmv: 'CRMV-SP 67890', especialidade: 'Dermatologia', telefone: '(11) 98765-0002', email: 'pedro.souza@vetpanel.com.br', consultas_mes: 54, avaliacao: '4,7', status: 'Ativo', desde: '05/07/2021' },
  { id: '3', nome: 'Dr. Marcos Vieira', crmv: 'CRMV-SP 54321', especialidade: 'Cirurgia', telefone: '(11) 98765-0003', email: 'marcos.vieira@vetpanel.com.br', consultas_mes: 42, avaliacao: '4,8', status: 'Ativo', desde: '15/01/2019' },
  { id: '4', nome: 'Dra. Camila Torres', crmv: 'CRMV-SP 99876', especialidade: 'Oftalmologia', telefone: '(11) 98765-0004', email: 'camila.torres@vetpanel.com.br', consultas_mes: 31, avaliacao: '4,6', status: 'Ativo', desde: '22/09/2022' },
  { id: '5', nome: 'Dr. Felipe Santos', crmv: 'CRMV-SP 11223', especialidade: 'Cardiologia', telefone: '(11) 98765-0005', email: 'felipe.santos@vetpanel.com.br', consultas_mes: 19, avaliacao: '4,5', status: 'Férias', desde: '08/04/2023' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Férias') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function VeterinariosPage() {
  usePageTitle('Veterinários')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      VETERINARIOS.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.especialidade.toLowerCase().includes(search.toLowerCase())) return false
        return true
      }),
    [search]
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
          <h1 className="text-title-sm font-bold text-heading">Veterinários</h1>
          <p className="mt-1 text-sm text-muted">Equipe médica veterinária da clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Cadastrar veterinário
        </button>
      </div>

      <CardComponent
        title="Todos os veterinários"
        subtitle="Busque por nome ou especialidade"
        icon="user"
        toolbar={
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" size={16} />
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Mostrando {filtered.length} de {VETERINARIOS.length} veterinários</span>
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
              {selected.length} veterinário{selected.length !== 1 ? 's' : ''} selecionado{selected.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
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
                <th className="py-3 pr-4 font-medium">Veterinário</th>
                <th className="py-3 pr-4 font-medium">CRMV</th>
                <th className="py-3 pr-4 font-medium">Especialidade</th>
                <th className="py-3 pr-4 font-medium">Contato</th>
                <th className="py-3 pr-4 font-medium">Consultas/mês</th>
                <th className="py-3 pr-4 font-medium">Avaliação</th>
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
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.nome.split(' ').filter((_, i) => i > 0).map((n) => n[0]).slice(0, 2).join('')}
                      </span>
                      <span className="font-medium text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-muted">{row.crmv}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                      {row.especialidade}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div>
                      <span className="block text-xs text-muted">{row.email}</span>
                      <span className="block text-xs text-muted">{row.telefone}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-center font-medium text-heading">{row.consultas_mes}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-1">
                      <IconBase name="star" size={14} className="text-warning-500" />
                      <span className="text-sm font-medium text-heading">{row.avaliacao}</span>
                    </div>
                  </td>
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
                <tr><td colSpan={9} className="py-8 text-center text-sm text-muted">Nenhum veterinário encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
