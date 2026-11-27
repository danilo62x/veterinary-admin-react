import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const TUTORES = [
  { id: '1', nome: 'Carlos Mendes', email: 'carlos.mendes@email.com', telefone: '(11) 98765-4321', pets: 2, cidade: 'São Paulo', status: 'Ativo', desde: '15/03/2024' },
  { id: '2', nome: 'Fernanda Rocha', email: 'fernanda.rocha@email.com', telefone: '(11) 97654-3210', pets: 1, cidade: 'São Paulo', status: 'Ativo', desde: '08/01/2025' },
  { id: '3', nome: 'Ricardo Alves', email: 'ricardo.alves@email.com', telefone: '(21) 96543-2109', pets: 1, cidade: 'Rio de Janeiro', status: 'Ativo', desde: '22/07/2023' },
  { id: '4', nome: 'Juliana Costa', email: 'juliana.costa@email.com', telefone: '(11) 95432-1098', pets: 3, cidade: 'São Paulo', status: 'Ativo', desde: '05/11/2022' },
  { id: '5', nome: 'Bruno Oliveira', email: 'bruno.oliveira@email.com', telefone: '(31) 94321-0987', pets: 1, cidade: 'Belo Horizonte', status: 'Ativo', desde: '30/04/2024' },
  { id: '6', nome: 'Aline Teixeira', email: 'aline.teixeira@email.com', telefone: '(11) 93210-9876', pets: 2, cidade: 'São Paulo', status: 'Ativo', desde: '12/09/2024' },
  { id: '7', nome: 'Marcos Ferreira', email: 'marcos.ferreira@email.com', telefone: '(41) 92109-8765', pets: 1, cidade: 'Curitiba', status: 'Inativo', desde: '18/06/2021' },
  { id: '8', nome: 'Patrícia Lima', email: 'patricia.lima@email.com', telefone: '(11) 91098-7654', pets: 1, cidade: 'São Paulo', status: 'Ativo', desde: '27/02/2025' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function TutoresPage() {
  usePageTitle('Tutores')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      TUTORES.filter((r) => {
        if (search && !r.nome.toLowerCase().includes(search.toLowerCase()) && !r.email.toLowerCase().includes(search.toLowerCase())) return false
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
          <h1 className="text-title-sm font-bold text-heading">Tutores</h1>
          <p className="mt-1 text-sm text-muted">Responsáveis pelos pets cadastrados na clínica.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo tutor
        </button>
      </div>

      <CardComponent
        title="Todos os tutores"
        subtitle="Busque por nome ou e-mail"
        icon="users"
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
            <span>Mostrando {filtered.length} de {TUTORES.length} tutores</span>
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
              {selected.length} tutor{selected.length !== 1 ? 'es' : ''} selecionado{selected.length !== 1 ? 's' : ''}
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
                <th className="py-3 pr-4 font-medium">Tutor</th>
                <th className="py-3 pr-4 font-medium">Contato</th>
                <th className="py-3 pr-4 font-medium">Cidade</th>
                <th className="py-3 pr-4 font-medium">Pets</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Cliente desde</th>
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
                        {row.nome.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </span>
                      <span className="font-medium text-heading">{row.nome}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <div>
                      <span className="block text-heading">{row.email}</span>
                      <span className="block text-xs text-muted">{row.telefone}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.cidade}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                      {row.pets}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.desde}</td>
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
                <tr><td colSpan={8} className="py-8 text-center text-sm text-muted">Nenhum tutor encontrado.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
