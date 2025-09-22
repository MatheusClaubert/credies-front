import { useEffect, useMemo, useState } from 'react'
import { Pie, PieChart, Cell, ResponsiveContainer, Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { api } from '../services/api'

type Summary = {
  emAberto: number
  emProcessamento: number
  finalizados: number
  total: number
}

type SerieTempo = { date: string; value: number }
type TopCurso = { name: string; value: number }

export default function Dashboard() {
  const [summary, setSummary] = useState<Summary>({ emAberto: 0, emProcessamento: 0, finalizados: 0, total: 0 })
  const [serie, setSerie] = useState<SerieTempo[]>([])
  const [topCursos, setTopCursos] = useState<TopCurso[]>([])
  const [latest, setLatest] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        // Placeholders: substituir pelos endpoints reais quando disponíveis
        await new Promise((r) => setTimeout(r, 400))
        if (!mounted) return
        setSummary({ emAberto: 12, emProcessamento: 7, finalizados: 21, total: 40 })
        setSerie([
          { date: '2025-09-01', value: 2 },
          { date: '2025-09-05', value: 6 },
          { date: '2025-09-10', value: 12 },
          { date: '2025-09-15', value: 18 },
          { date: '2025-09-20', value: 22 },
        ])
        setTopCursos([
          { name: 'Direito', value: 35 },
          { name: 'Medicina', value: 28 },
          { name: 'Enfermagem', value: 18 },
          { name: 'Odontologia', value: 12 },
          { name: 'Administração', value: 9 },
        ])
        setLatest([
          { id: 1, aluno: 'Maria Souza', curso: 'Direito', status: 'Em Aberto', criadoEm: '2025-09-18' },
          { id: 2, aluno: 'João Silva', curso: 'Medicina', status: 'Processando', criadoEm: '2025-09-19' },
          { id: 3, aluno: 'Ana Lima', curso: 'Enfermagem', status: 'Finalizado', criadoEm: '2025-09-20' },
        ])
      } finally {
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const COLORS = useMemo(() => ['#2563eb', '#16a34a', '#f59e0b', '#ef4444', '#7c3aed'], [])

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
  <header className="bg-white dark:bg-gray-800 shadow-lg rounded-b-2xl">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/unifacema-logo.png"
                alt="UNIFACEMA"
                className="h-8 object-contain"
                onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
              />
              <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Dashboard CREDIES</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
  <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Cards */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Resumo das Bolsas</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Em Aberto" value={summary.emAberto} color="bg-blue-600" icon={<OpenIcon />} />
            <StatCard title="Em Processamento" value={summary.emProcessamento} color="bg-yellow-500" icon={<ProcessIcon />} />
            <StatCard title="Finalizados" value={summary.finalizados} color="bg-green-600" icon={<DoneIcon />} />
            <StatCard title="Total Baixados" value={summary.total} color="bg-slate-700" icon={<TotalIcon />} />
          </div>
        </section>

        {/* Charts */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Indicadores</h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="col-span-2 rounded-lg bg-white dark:bg-gray-800 p-4 shadow">
              <h2 className="mb-4 text-lg font-medium text-gray-900 dark:text-gray-100">Evolução por Tempo</h2>
              <div className="h-72 w-full">
                <ResponsiveContainer>
                  <LineChart data={serie} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
                    {/* Grid mais leve */}
                    <CartesianGrid strokeDasharray="2 2" stroke="#e5e7eb" />
                    <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#fff', borderRadius: 8, fontSize: 14 }} />
                    {/* Sem legend para visual limpo */}
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#2563eb"
                      strokeWidth={3}
                      dot={{ r: 6, stroke: '#2563eb', strokeWidth: 2, fill: '#fff' }}
                      activeDot={{ r: 8, fill: '#2563eb', stroke: '#fff', strokeWidth: 3 }}
                      name="Solicitações"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-lg bg-white dark:bg-gray-800 p-4 shadow">
              <h2 className="mb-4 text-lg font-medium text-gray-900 dark:text-gray-100">Top 5 Cursos</h2>
              <div className="h-72 w-full">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={topCursos} dataKey="value" nameKey="name" outerRadius={100} label>
                      {topCursos.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Últimos Registros</h2>
          <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-lg">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <Th>Aluno</Th>
                    <Th>Curso</Th>
                    <Th>Status</Th>
                    <Th>Criado em</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                  {latest.map((row) => (
                    <tr key={row.id}>
                      <Td>{row.aluno}</Td>
                      <Td>{row.curso}</Td>
                      <Td>
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColor(row.status)}`}>
                          {row.status}
                        </span>
                      </Td>
                      <Td>{row.criadoEm}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function StatCard({ title, value, color, icon }: { title: string; value: number; color: string; icon: React.ReactNode }) {
  return (
    <div className={`rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center ${color} text-white relative`}>
      <div className="absolute top-4 right-4 opacity-30 scale-150">
        {icon}
      </div>
      <span className="font-semibold text-lg mb-2 drop-shadow-lg">{title}</span>
      <span className="text-4xl font-bold drop-shadow-lg">{value}</span>
    </div>
  );
}

function OpenIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}
function ProcessIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
    </svg>
  );
}
function DoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
function TotalIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8" />
    </svg>
  );
}

function statusColor(status: string) {
  if (status === 'Em Aberto') return 'bg-blue-100 text-blue-800';
  if (status === 'Processando' || status === 'Em Processamento') return 'bg-yellow-100 text-yellow-800';
  if (status === 'Finalizado' || status === 'Finalizados') return 'bg-green-100 text-green-800';
  return 'bg-gray-100 text-gray-800';
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th scope="col" className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
      {children}
    </th>
  )
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="whitespace-nowrap px-3 py-2 text-sm text-gray-700 dark:text-gray-100">{children}</td>
}


