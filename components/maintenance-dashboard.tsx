'use client'

import dynamic from 'next/dynamic'
import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CalendarClock,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Cpu,
  Gauge,
  Grid2X2,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Thermometer,
  Vibrate,
  Zap
} from 'lucide-react'

const MachineScene = dynamic(() => import('./machine-scene'), {
  ssr: false,
  loading: () => (
    <div className="scene-wrap scene-skeleton">
      <div className="skeleton-machine" />
      <span>Preparing 3D machine model…</span>
    </div>
  )
})

type Scenario = 'Normal' | 'Degrading' | 'Near failure'

type Machine = {
  id: string
  name: string
  kind: string
  risk: number
  state: string
  run: string
  temp: number
  vibration: number
  current: number
  rpm: number
  hours: number
  workload: number
}

type TelemetryMachine = {
  id: string
  name: string
  temperature: number
  vibration: number
  current: number
  rpm: number
  operatingHours: number
  workload: number
  risk: number
  state: string
  timestamp: string
}

type MaintenanceRecord = {
  id: string
  machine_id: string
  machine_name: string
  scheduled_date: string | null
  notes: string
  status: string
  created_at: string
}

const MACHINES: Machine[] = [
  {
    id: 'KPR_001',
    name: 'Food Vending Machine',
    kind: 'FOOD VENDING',
    risk: 15,
    state: 'Normal',
    run: 'Running',
    temp: 35,
    vibration: 0.5,
    current: 2.5,
    rpm: 120,
    hours: 450,
    workload: 45
  },
  {
    id: 'KPR_002',
    name: 'Online Xerox Machine',
    kind: 'XEROX MACHINE',
    risk: 25,
    state: 'Normal',
    run: 'Running',
    temp: 42,
    vibration: 0.8,
    current: 3.2,
    rpm: 800,
    hours: 620,
    workload: 55
  },
  {
    id: 'KPR_003',
    name: 'Classroom Fans',
    kind: 'CLASSROOM FANS',
    risk: 10,
    state: 'Normal',
    run: 'Running',
    temp: 30,
    vibration: 0.3,
    current: 1.2,
    rpm: 450,
    hours: 1200,
    workload: 40
  }
]

const seed = [
  32, 35, 33, 39, 36, 42, 40, 44,
  43, 47, 46, 51, 48, 53, 56, 52,
  60, 58, 61, 65, 63, 71, 68, 74
]

function Sparkline({
  color = '#5ad5bf',
  data = seed
}: {
  color?: string
  data?: number[]
}) {
  const points = data
    .map((v, i) =>
      `${(i / (data.length - 1)) * 300},${88 - v * 0.76}`
    )
    .join(' ')

  const id = `fade-${color.replace('#', '')}`

  return (
    <svg
      className="sparkline"
      viewBox="0 0 300 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      <polygon
        points={`0,100 ${points} 300,100`}
        fill={`url(#${id})`}
      />

      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <circle
        cx="300"
        cy={88 - data[data.length - 1] * 0.76}
        r="3"
        fill={color}
      />
    </svg>
  )
}

function TrendChart({ scenario }: { scenario: Scenario }) {
  const current =
    scenario === 'Normal'
      ? [34, 33, 36, 34, 37, 36, 39, 37, 39, 37, 41, 39, 40, 38, 42, 39, 41, 40, 43, 41, 44, 42, 45, 43]
      : scenario === 'Near failure'
        ? [22, 24, 23, 29, 31, 29, 38, 37, 42, 48, 45, 54, 52, 61, 63, 60, 70, 72, 77, 76, 84, 82, 90, 96]
        : seed

  const line1 = current
    .map((v, i) =>
      `${(i / (current.length - 1)) * 720},${150 - v * 1.25}`
    )
    .join(' ')

  const vib = current
    .map((v, i) =>
      `${(i / (current.length - 1)) * 720},${156 - v * 0.87 + (i % 3) * 5}`
    )
    .join(' ')

  return (
    <svg
      className="trend-svg"
      viewBox="0 0 720 180"
      preserveAspectRatio="none"
      role="img"
      aria-label={`Sensor trends, ${scenario} scenario`}
    >
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ad5bf" stopOpacity=".16" />
          <stop offset="100%" stopColor="#5ad5bf" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[25, 65, 105, 145].map(y => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="720"
          y2={y}
          stroke="#273235"
          strokeDasharray="3 5"
        />
      ))}

      <polygon
        points={`0,180 ${line1} 720,180`}
        fill="url(#trendFill)"
      />

      <polyline
        points={line1}
        fill="none"
        stroke="#5ad5bf"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />

      <polyline
        points={vib}
        fill="none"
        stroke="#dfa957"
        strokeWidth="1.8"
        strokeDasharray="5 5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />

      <line
        x1="0"
        y1="65"
        x2="720"
        y2="65"
        stroke="#dcaa5d"
        strokeDasharray="4 5"
        opacity=".48"
      />

      <text x="696" y="58" fill="#c59e60" fontSize="9">
        LIMIT
      </text>

      {[0, 1, 2, 3, 4, 5, 6].map(n => (
        <text
          key={n}
          x={n * 120 + 2}
          y="174"
          fill="#657377"
          fontSize="9"
        >
          {['−24h', '−20h', '−16h', '−12h', '−8h', '−4h', 'NOW'][n]}
        </text>
      ))}
    </svg>
  )
}

export default function MaintenanceDashboard() {
  const [selected, setSelected] = useState('KPR_001')
  const [scenario, setScenario] = useState<Scenario>('Normal')
  const [running, setRunning] = useState(true)
  const [tick, setTick] = useState(0)
  const [acknowledged, setAcknowledged] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [lastSampleTime, setLastSampleTime] = useState('--:--')
  const [telemetryMachines, setTelemetryMachines] = useState<TelemetryMachine[]>([])
  const [telemetryConnected, setTelemetryConnected] = useState(false)
  const [scheduledMachines, setScheduledMachines] = useState<string[]>([])
  const [schedulingMachines, setSchedulingMachines] = useState<string[]>([])
  const [maintenanceMessage, setMaintenanceMessage] = useState('')

  // Python AI connection: prevent overlapping requests.
  useEffect(() => {
    let active = true
    let fetching = false

    const fetchTelemetry = async () => {
      if (!active || fetching) return

      fetching = true

      try {
        const response = await fetch('/api/telemetry', {
          cache: 'no-store'
        })

        if (!response.ok) {
          throw new Error('Telemetry request failed')
        }

        const result = await response.json()

        if (active && result.success && Array.isArray(result.machines)) {
          setTelemetryMachines(result.machines)
          setTelemetryConnected(true)
        }
      } catch (error) {
        console.error('Telemetry error:', error)

        if (active) {
          setTelemetryConnected(false)
        }
      } finally {
        fetching = false
      }
    }

    fetchTelemetry()

    const timer = window.setInterval(fetchTelemetry, 2600)

    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [])

  // Load permanently saved maintenance records.
  useEffect(() => {
    let active = true

    const loadMaintenance = async () => {
      try {
        const response = await fetch('/api/maintenance', {
          cache: 'no-store'
        })

        if (!response.ok) {
          throw new Error('Could not load maintenance records')
        }

        const result = await response.json()

        if (active && result.success && Array.isArray(result.records)) {
          const records: MaintenanceRecord[] = result.records

          setScheduledMachines(
            [...new Set(records.map(record => record.machine_id))]
          )
        }
      } catch (error) {
        console.error('Maintenance loading error:', error)
      }
    }

    loadMaintenance()

    return () => {
      active = false
    }
  }, [])

  // Update displayed sample time.
  useEffect(() => {
    const updateSampleTime = () => {
      setLastSampleTime(
        new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }).format(new Date())
      )
    }

    updateSampleTime()

    const timer = window.setInterval(updateSampleTime, 60000)

    return () => window.clearInterval(timer)
  }, [])

  // Simulation timer.
  useEffect(() => {
    if (!running) return

    const timer = window.setInterval(() => {
      setTick(v => v + 1)
    }, 2600)

    return () => window.clearInterval(timer)
  }, [running])

  // Combine Python AI readings with KPR machines.
  const displayedMachines = useMemo(() => {
    return MACHINES.map(baseMachine => {
      const liveMachine = telemetryMachines.find(
        item => item.id === baseMachine.id
      )

      if (!liveMachine) return baseMachine

      return {
        ...baseMachine,
        name: liveMachine.name || baseMachine.name,
        risk: liveMachine.risk,
        state: liveMachine.state,
        temp: liveMachine.temperature,
        vibration: liveMachine.vibration,
        current: liveMachine.current,
        rpm: liveMachine.rpm,
        hours: liveMachine.operatingHours,
        workload: liveMachine.workload
      }
    })
  }, [telemetryMachines])

  const machine =
    displayedMachines.find(m => m.id === selected) ?? displayedMachines[0]

  const scenarioOffset =
    scenario === 'Normal'
      ? 0
      : scenario === 'Degrading'
        ? 1
        : 2

  const demoRisk =
    scenario === 'Normal'
      ? Math.min(22, machine.risk + (tick % 5))
      : scenario === 'Degrading'
        ? Math.min(83, Math.max(42, machine.risk + 35 + (tick % 8)))
        : Math.min(100, Math.max(85, machine.risk + 70 + (tick % 8)))

  const risk = telemetryConnected ? machine.risk : demoRisk

  const status = telemetryConnected
    ? machine.state
    : risk >= 85
      ? 'Critical'
      : risk >= 42
        ? 'Warning'
        : 'Normal'

  const severity = Math.min(1, Math.max(0, risk / 100))

  const remainingLife =
    scenario === 'Normal'
      ? Math.max(300, 1800 - machine.hours)
      : scenario === 'Degrading'
        ? Math.max(60, 500 - Math.round(machine.hours * 0.2))
        : Math.max(20, 180 - Math.round(machine.hours * 0.05))

  const temperature = telemetryConnected
    ? machine.temp
    : machine.temp + (scenarioOffset === 0 ? 0 : scenarioOffset === 1 ? 8 : 15)

  const vibration = telemetryConnected
    ? machine.vibration
    : machine.vibration + (scenarioOffset === 0 ? 0 : scenarioOffset === 1 ? 1 : 2.5)

  const motorCurrent = telemetryConnected
    ? machine.current
    : machine.current + (scenarioOffset === 0 ? 0 : scenarioOffset === 1 ? 2 : 4)

  const motorSpeed = telemetryConnected
    ? machine.rpm
    : Math.round(
        machine.rpm *
          (scenarioOffset === 0
            ? 1
            : scenarioOffset === 1
              ? 0.9
              : 0.65)
      )

  const rootFactors = [
    { label: 'Motor vibration', value: 35, color: '' },
    { label: 'Operating temperature', value: 28, color: 'amber-fill' },
    { label: 'Operating hours', value: 22, color: 'blue-fill' },
    { label: 'Motor current', value: 15, color: 'red-fill' }
  ]

  const data = useMemo(
    () =>
      seed.map((v, i) =>
        scenario === 'Normal'
          ? 35 + ((v + i * 7) % 15)
          : scenario === 'Near failure'
            ? Math.min(96, v + 20 + i * 1.2)
            : Math.min(90, v + (i > 10 ? (i - 10) * 1.5 : 0))
      ),
    [scenario]
  )

  const healthyCount = displayedMachines.filter(
    m => m.state === 'Normal'
  ).length

  const activeAlerts = displayedMachines.filter(
    m => m.state.toLowerCase() !== 'normal'
  ).length

  const alertMachines = displayedMachines.filter(
    m =>
      m.state.toLowerCase() === 'warning' ||
      m.state.toLowerCase() === 'critical'
  )

  const getRecommendation = (state: string) => {
    switch (state.toLowerCase()) {
      case 'critical':
        return {
          title: 'Urgent maintenance required',
          description:
            'Inspect the motor, bearings, temperature and vibration immediately. Stop operation if it is safe to do so.',
          action: 'Arrange immediate technician inspection.',
          color: '#ff7770',
          background: '#291d1e',
          border: '#743d3b'
        }

      case 'warning':
        return {
          title: 'Preventive maintenance recommended',
          description:
            'Abnormal machine behavior detected. Check motor current, vibration and operating temperature.',
          action: 'Schedule an inspection soon.',
          color: '#e5b45e',
          background: '#29251d',
          border: '#715a35'
        }

      default:
        return {
          title: 'Machine operating normally',
          description: 'Continue regular monitoring.',
          action: 'No immediate maintenance required.',
          color: '#5ad5bf',
          background: '#192725',
          border: '#315b51'
        }
    }
  }

  // Save maintenance permanently through the Next.js API route.
  const scheduleMaintenance = async (machineId: string) => {
    if (
      scheduledMachines.includes(machineId) ||
      schedulingMachines.includes(machineId)
    ) {
      return
    }

    setSchedulingMachines(previous => [...previous, machineId])
    setMaintenanceMessage('')

    try {
      const response = await fetch('/api/maintenance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          machine_id: machineId,
          scheduled_date: '',
          notes: 'AI-generated preventive maintenance alert'
        })
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.detail || result.error || 'Maintenance scheduling failed'
        )
      }

      setScheduledMachines(previous =>
        previous.includes(machineId)
          ? previous
          : [...previous, machineId]
      )

      setMaintenanceMessage(
        `${result.record.machine_name} maintenance saved successfully.`
      )
    } catch (error) {
      console.error('Maintenance scheduling error:', error)

      setMaintenanceMessage(
        error instanceof Error
          ? error.message
          : 'Could not save maintenance.'
      )
    } finally {
      setSchedulingMachines(previous =>
        previous.filter(id => id !== machineId)
      )
    }
  }

  const sensor = (
    title: string,
    value: string,
    unit: string,
    icon: typeof Thermometer,
    drift: string,
    color = 'mint',
    chart = seed
  ) => {
    const Icon = icon

    return (
      <article className="sensor-card">
        <div className="sensor-top">
          <span className={`sensor-icon ${color}`}>
            <Icon size={15} />
          </span>

          <span className="sensor-title">{title}</span>

          <button className="icon-button tiny" aria-label={`More about ${title}`}>
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="sensor-reading">
          {value}<small>{unit}</small>
        </div>

        <div className="sensor-bottom">
          <span className={drift.startsWith('+') ? 'drift-up' : 'drift-down'}>
            {drift.startsWith('+')
              ? <ArrowUpRight size={12} />
              : <ArrowDownRight size={12} />}
            {' '}{drift.replace(/^[+-]/, '')}
          </span>

          <span className="sensor-period">vs 24h avg</span>
        </div>

        <Sparkline
          color={
            color === 'amber'
              ? '#dfa957'
              : color === 'red'
                ? '#ee6b61'
                : '#5ad5bf'
          }
          data={chart}
        />
      </article>
    )
  }

  return (
    <main className="app-shell">
      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileNav ? 'mobile-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">
            <Activity size={18} />
          </div>
          <span>
            forge<span className="brand-light">sense</span>
          </span>
          <span className="brand-tag">LAB</span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <button className="workspace-switch">
          <span className="workspace-glyph">U</span>
          <span>
            <b>University Lab</b>
            <small>Advanced Manufacturing</small>
          </span>
          <ChevronDown size={15} />
        </button>

        <div className="nav-section-label">MONITORING</div>

        <nav className="primary-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#overview">
            <LayoutDashboard size={16} />
            Overview
            <span className="nav-active-mark" />
          </a>

          <a className="nav-link" href="#machines">
            <Grid2X2 size={16} />
            Machines
            <span className="nav-count">3</span>
          </a>

          <a className="nav-link" href="#alerts">
            <Bell size={16} />
            Alerts
            <span className="alert-count">{activeAlerts}</span>
          </a>

          <a className="nav-link" href="#maintenance">
            <CalendarClock size={16} />
            Maintenance
          </a>
        </nav>

        <div className="nav-section-label second">ANALYTICS</div>

        <nav className="primary-nav">
          <a className="nav-link" href="#trends">
            <Activity size={16} />
            Sensor trends
          </a>

          <a className="nav-link" href="#history">
            <Clock3 size={16} />
            Failure history
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="plan-card">
            <div className="plan-card-top">
              <span className="plan-signal"><span /></span>
              <span>SIMULATION MODE</span>
              <CircleHelp size={14} />
            </div>

            <p>Using generated sensor data</p>

            <div className="plan-meter">
              <i />
            </div>

            <small>
              Live stream <b>{telemetryConnected ? 'connected' : 'disconnected'}</b>
            </small>
          </div>

          <button className="profile-button">
            <div className="avatar">LAB</div>
            <span>
              <b>Lab technician</b>
              <small>University Lab</small>
            </span>
            <MoreHorizontal size={17} />
          </button>
        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <section className="main-area">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label="Open menu"
            onClick={() => setMobileNav(!mobileNav)}
          >
            <Menu size={18} />
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> <b>Overview</b>
          </div>

          <div className="top-actions">
            <span className="last-sync">
              <span className="live-dot" />
              {telemetryConnected ? 'AI data' : 'Simulation data'} <i>·</i> updating
            </span>

            <button className="top-icon" aria-label="Notifications">
              <Bell size={17} />
              <i />
            </button>

            <button className="top-icon" aria-label="Settings">
              <Settings2 size={17} />
            </button>

            <div className="top-avatar">LAB</div>
          </div>
        </header>

        <div
          className="content"
          id="overview"
          style={{ overflowAnchor: 'none' }}
        >
          {/* PAGE HEADING */}
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                KPR ASSET MONITORING <span>·</span> SHIFT 1
              </div>

              <h1>
                Machine health <span>overview</span>
              </h1>

              <p>Condition monitoring across three KPR assets.</p>
            </div>

            <div className="heading-actions">
              <button
                className="outline-button"
                onClick={() => {
                  setTick(0)
                  setAcknowledged(false)
                  setScenario('Normal')
                  setSelected('KPR_001')
                  setMaintenanceMessage('')
                }}
              >
                <RotateCcw size={14} />
                Reset simulation
              </button>

              <button
                className="primary-button"
                onClick={() => setRunning(!running)}
              >
                {running ? <Pause size={14} /> : <Play size={14} />}
                {running ? 'Pause stream' : 'Resume stream'}
              </button>
            </div>
          </div>

          {/* KPI CARDS */}
          <div className="kpi-row">
            <article className="kpi-card">
              <div className="kpi-header">
                <span>Machines monitored</span>
                <span className="kpi-icon"><Cpu size={16} /></span>
              </div>
              <div className="kpi-value">
                03<span className="kpi-total"> / 03</span>
              </div>
              <div className="kpi-foot">
                <span className="healthy-dot" />
                3 registered assets
              </div>
            </article>

            <article className="kpi-card">
              <div className="kpi-header">
                <span>Healthy machines</span>
                <span className="kpi-icon green"><ShieldCheck size={16} /></span>
              </div>
              <div className="kpi-value">
                {healthyCount}<span className="kpi-total"> / 03</span>
              </div>
              <div className="kpi-foot">Based on AI-detected status</div>
            </article>

            <article className="kpi-card">
              <div className="kpi-header">
                <span>Active alerts</span>
                <span className="kpi-icon amber"><AlertTriangle size={16} /></span>
              </div>
              <div className="kpi-value">{activeAlerts}</div>
              <div className="kpi-foot">
                {activeAlerts === 0 ? 'No active alerts' : 'Machines requiring attention'}
              </div>
            </article>

            <article className="kpi-card">
              <div className="kpi-header">
                <span>Predicted downtime</span>
                <span className="kpi-icon"><Clock3 size={16} /></span>
              </div>
              <div className="kpi-value">—</div>
              <div className="kpi-foot">Awaiting validated maintenance data</div>
            </article>
          </div>

          {/* AUTOMATIC ALERTS AND MAINTENANCE */}
          <section
            id="alerts"
            className="panel"
            style={{
              marginBottom: 24,
              padding: 20,
              border: '1px solid #293537',
              borderRadius: 10,
              background: '#171f21',
              overflowAnchor: 'none'
            }}
          >
            <div className="panel-heading">
              <div>
                <h2>Automatic alerts & maintenance</h2>
                <p>AI-generated machine condition alerts and recommended actions</p>
              </div>

              <span className="model-version">
                {telemetryConnected ? 'AI MONITORING' : 'DEMO MODE'}
              </span>
            </div>

            {alertMachines.length === 0 ? (
              <div
                style={{
                  padding: 18,
                  color: '#5ad5bf',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10
                }}
              >
                <ShieldCheck size={20} />
                All machines are operating normally. No active alerts.
              </div>
            ) : (
              alertMachines.map(m => {
                const recommendation = getRecommendation(m.state)
                const isScheduled = scheduledMachines.includes(m.id)
                const isScheduling = schedulingMachines.includes(m.id)

                return (
                  <div
                    key={m.id}
                    style={{
                      padding: 16,
                      marginTop: 12,
                      borderRadius: 8,
                      border: `1px solid ${recommendation.border}`,
                      background: recommendation.background
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        flexWrap: 'wrap'
                      }}
                    >
                      <b style={{ color: '#e8eeeb' }}>{m.name}</b>

                      <span
                        style={{
                          color: recommendation.color,
                          fontWeight: 700,
                          fontSize: 12
                        }}
                      >
                        ● {m.state.toUpperCase()} ALERT
                      </span>
                    </div>

                    <p
                      style={{
                        color: '#e8eeeb',
                        fontSize: 14,
                        fontWeight: 600,
                        marginTop: 12,
                        marginBottom: 6
                      }}
                    >
                      {recommendation.title}
                    </p>

                    <p
                      style={{
                        color: '#c3ceca',
                        fontSize: 13,
                        marginTop: 0,
                        marginBottom: 8
                      }}
                    >
                      {recommendation.description}
                    </p>

                    <div
                      style={{
                        color: '#5ad5bf',
                        fontSize: 13,
                        marginTop: 8
                      }}
                    >
                      <b>Recommended action:</b> {recommendation.action}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                        flexWrap: 'wrap',
                        marginTop: 12
                      }}
                    >
                      <span style={{ color: '#83918e', fontSize: 12 }}>
                        AI failure risk: {m.risk.toFixed(1)}%
                      </span>

                      <button
                        onClick={() => scheduleMaintenance(m.id)}
                        disabled={isScheduled || isScheduling}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 7,
                          padding: '8px 12px',
                          borderRadius: 6,
                          border: '1px solid #3d655d',
                          background: isScheduled ? '#203a34' : '#23443c',
                          color: '#8ce4d1',
                          cursor: isScheduled || isScheduling ? 'default' : 'pointer',
                          fontSize: 12,
                          fontWeight: 600,
                          opacity: isScheduled || isScheduling ? 0.8 : 1
                        }}
                      >
                        {isScheduled ? (
                          <>
                            <Check size={14} />
                            Service scheduled
                          </>
                        ) : isScheduling ? (
                          'Saving...'
                        ) : (
                          <>
                            <CalendarClock size={14} />
                            Schedule maintenance
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )
              })
            )}

            {maintenanceMessage && (
              <p style={{ color: '#5ad5bf', fontSize: 13, marginTop: 12 }}>
                {maintenanceMessage}
              </p>
            )}

            <div style={{ marginTop: 14, color: '#83918e', fontSize: 11 }}>
              {telemetryConnected
                ? 'Alerts refresh automatically using Python AI predictions.'
                : 'Waiting for Python AI connection. Demonstration readings are being used.'}
            </div>
          </section>

          {/* MACHINE MONITOR HEADING */}
          <div className="section-heading">
            <div>
              <h2>Machine health monitor</h2>
              <p>Select a machine to inspect its condition and sensor simulation.</p>
            </div>
            <button className="text-button">
              View all machines <span>→</span>
            </button>
          </div>

          {/* MACHINE MONITOR */}
          <div className="monitor-layout">
            <aside className="machine-list" id="machines">
              <div className="list-header">
                <span>ASSET</span>
                <span>RISK</span>
              </div>

              {displayedMachines.map(m => (
                <button
                  key={m.id}
                  onClick={() => {
                    setSelected(m.id)
                    setScenario(
                      m.risk >= 85
                        ? 'Near failure'
                        : m.risk >= 42
                          ? 'Degrading'
                          : 'Normal'
                    )
                    setAcknowledged(false)
                  }}
                  className={`machine-row ${selected === m.id ? 'selected' : ''}`}
                >
                  <span className={`machine-status ${m.state.toLowerCase()}`} />

                  <span className="machine-info">
                    <b>{m.id}</b>
                    <small>{m.name}</small>
                  </span>

                  <span
                    className={`row-risk ${
                      m.risk > 85 ? 'risk-high' : m.risk > 40 ? 'risk-warn' : ''
                    }`}
                  >
                    {m.risk.toFixed(1)}%
                  </span>

                  <span className="row-state">{m.state}</span>
                </button>
              ))}

              <button className="add-machine">
                <Plus size={14} />
                Add machine
              </button>

              <div className="asset-summary">
                <div>
                  <span>ASSETS ONLINE</span>
                  <b>3<span>/3</span></b>
                </div>
                <div className="asset-bar"><i /></div>
                <small>
                  <span />
                  Registered demo assets
                </small>
              </div>
            </aside>

            {/* SELECTED MACHINE DETAILS */}
            <section className="machine-detail">
              <div className="machine-detail-header">
                <div className="detail-title">
                  <span className={`detail-status ${status.toLowerCase()}`} />

                  <div>
                    <div className="machine-title-row">
                      <h3>{selected}</h3>
                      <span className={`status-pill ${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </div>
                    <p>{machine.name} <span>·</span> {machine.kind}</p>
                  </div>
                </div>

                <div className="detail-controls">
                  <span className="updated-label">
                    <span className="live-dot" />
                    Updated {running ? 'just now' : 'paused'}
                  </span>
                  <button className="icon-button" aria-label="Machine options">
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              </div>

              <MachineScene
                severity={severity}
                assetType={
                  selected === 'KPR_001'
                    ? 'Vending'
                    : selected === 'KPR_002'
                      ? 'Xerox'
                      : 'Fan'
                }
              />

              <div className="machine-footer">
                <span>
                  <span className="healthy-dot" />
                  {machine.run.toUpperCase()}
                </span>
                <span className="footer-divider" />
                <span>
                  OPERATING HOURS <b>{telemetryConnected ? machine.hours.toFixed(1) : machine.hours + tick}h</b>
                </span>
                <span className="footer-divider" />
                <span>
                  WORKLOAD <b>{machine.workload.toFixed(1)}%</b>
                </span>
                <button className="footer-link">Details <span>↗</span></button>
              </div>

              {/* RISK BANNER */}
              <div className={`risk-banner ${status.toLowerCase()}`}>
                <div className="risk-icon">
                  {status === 'Critical'
                    ? <AlertTriangle size={17} />
                    : <Activity size={17} />}
                </div>

                <div className="risk-message">
                  <b>
                    {status === 'Critical'
                      ? 'High-risk operating condition detected'
                      : status === 'Normal'
                        ? 'Machine operating within normal range'
                        : 'Machine degradation warning detected'}
                  </b>

                  <span>
                    {telemetryConnected
                      ? 'Condition detected by the Python machine failure prediction model.'
                      : scenario === 'Near failure'
                        ? 'The demonstration is simulating a high-risk condition. Inspect the sensor readings.'
                        : scenario === 'Normal'
                          ? 'The machine is displaying its configured baseline sensor values.'
                          : 'The demonstration is simulating increased temperature, vibration and motor current.'}
                  </span>
                </div>

                <div className="risk-score">
                  <b>{risk.toFixed(1)}<small>%</small></b>
                  <span>FAILURE RISK</span>
                </div>

                <div className="rul-readout">
                  <b>{remainingLife}<small>h</small></b>
                  <span>DEMO LIFE ESTIMATE</span>
                </div>

                <button
                  className={`banner-action ${
                    scheduledMachines.includes(selected) ? 'done' : ''
                  }`}
                  disabled={
                    scheduledMachines.includes(selected) ||
                    schedulingMachines.includes(selected)
                  }
                  onClick={() => scheduleMaintenance(selected)}
                >
                  {scheduledMachines.includes(selected)
                    ? <><Check size={14} /> Scheduled</>
                    : schedulingMachines.includes(selected)
                      ? 'Saving...'
                      : <><CalendarClock size={14} /> Schedule service</>}
                </button>
              </div>
            </section>
          </div>

          {/* SENSOR TELEMETRY */}
          <div className="sensor-section">
            <div className="section-heading sensor-heading">
              <div>
                <h2>Sensor telemetry</h2>
                <p>
                  {telemetryConnected ? 'AI readings' : 'Simulated readings'} from {selected}
                  <span> · </span>
                  Refreshing every 2.6 sec
                </p>
              </div>
              <button className="range-selector">
                Last 24 hours <ChevronDown size={14} />
              </button>
            </div>

            <div className="sensor-grid">
              {sensor(
                'Operating temperature',
                `${(temperature + (telemetryConnected ? 0 : (tick % 4) * 0.1)).toFixed(1)}°`,
                'C',
                Thermometer,
                telemetryConnected ? 'AI reading' : scenario === 'Normal' ? '+0.0°C' : '+8.0°C',
                'mint',
                data
              )}

              {sensor(
                'Vibration RMS',
                vibration.toFixed(2),
                'mm/s',
                Vibrate,
                telemetryConnected ? 'AI reading' : scenario === 'Normal' ? '+0.0 mm/s' : '+1.0 mm/s',
                scenario === 'Near failure' ? 'red' : 'amber',
                data
              )}

              {sensor(
                'Motor current',
                motorCurrent.toFixed(2),
                'A',
                Zap,
                telemetryConnected ? 'AI reading' : scenario === 'Normal' ? '+0.0 A' : '+2.0 A',
                'amber',
                data
              )}

              {sensor(
                'Motor speed',
                `${Math.max(0, telemetryConnected ? motorSpeed : motorSpeed - (tick % 3) * 2)}`,
                'rpm',
                Gauge,
                telemetryConnected ? 'AI reading' : scenario === 'Near failure' ? '−35% rpm' : '−0 rpm',
                scenario === 'Near failure' ? 'red' : 'mint',
                data
              )}
            </div>
          </div>

          {/* LOWER GRID */}
          <div className="lower-grid">
            <section className="panel trend-panel" id="trends">
              <div className="panel-heading">
                <div>
                  <h2>Condition trends</h2>
                  <p>
                    Simulated sensor behavior over time
                    <span> · </span>
                    {selected}
                  </p>
                </div>
                <button className="range-selector">
                  24 hours <ChevronDown size={13} />
                </button>
              </div>

              <div className="chart-legend">
                <span><i className="legend-mint" /> Temperature <small>(°C)</small></span>
                <span><i className="legend-amber" /> Vibration <small>(mm/s)</small></span>
                <span className="threshold-label"><i /> Alert threshold</span>
              </div>

              <div className="chart-wrap">
                <div className="chart-axis">
                  <span>100</span>
                  <span>75</span>
                  <span>50</span>
                  <span>25</span>
                </div>
                <TrendChart scenario={scenario} />
              </div>

              <div className="chart-foot">
                <span>
                  <span className="live-dot" />
                  {telemetryConnected ? 'AI CONNECTED' : 'SIMULATED SENSOR STREAM'}
                </span>
                <span>Last sample {lastSampleTime}</span>
              </div>
            </section>

            {/* MODEL INSIGHTS */}
            <section className="panel insights-panel">
              <div className="panel-heading">
                <div>
                  <h2>Model insights</h2>
                  <p>Machine failure risk analysis</p>
                </div>
                <span className="model-version">
                  {telemetryConnected ? 'AI MODEL' : 'DEMO'}
                </span>
              </div>

              <div className="insight-score">
                <div
                  className="score-ring"
                  style={{ '--score': `${risk}%` } as CSSProperties}
                >
                  <div>
                    <b>{risk.toFixed(1)}</b>
                    <small>%</small>
                  </div>
                </div>

                <div>
                  <b>{status} risk</b>
                  <span>{telemetryConnected ? 'Python AI model prediction' : 'Simulated failure risk'}</span>
                  <small>{telemetryConnected ? 'Prediction from trained model' : 'Demonstration estimate'}</small>
                </div>

                <span className="confidence">
                  {telemetryConnected ? 'AI' : 'DEMO'}
                  <small>{telemetryConnected ? 'connected' : 'simulation'}</small>
                </span>
              </div>

              <div className="factor-title">
                RISK FACTORS · RELATIVE CONTRIBUTION
              </div>

              {rootFactors.map(factor => (
                <div className="factor-row" key={factor.label}>
                  <span>{factor.label}</span>
                  <div className="factor-track">
                    <i
                      className={factor.color}
                      style={{ width: `${factor.value}%` }}
                    />
                  </div>
                  <b>{factor.value.toFixed(1)}%</b>
                </div>
              ))}

              <div className="insight-footer">
                <span>
                  <span className="model-spark">✳</span>
                  {telemetryConnected ? 'Python AI prediction' : 'Demonstration risk analysis'}
                </span>
                <button aria-label="Model details">
                  <CircleHelp size={14} />
                </button>
              </div>
            </section>
          </div>

          {/* SIMULATION CONTROLS */}
          <div className="scenario-bar">
            <div className="scenario-heading">
              <span className="scenario-icon"><Activity size={15} /></span>
              <div>
                <b>Simulation controls</b>
                <small>Test model response across machine conditions</small>
              </div>
            </div>

            <div className="scenario-buttons">
              <span className="scenario-label">SCENARIO</span>

              {(['Normal', 'Degrading', 'Near failure'] as Scenario[]).map(s => (
                <button
                  key={s}
                  onClick={() => {
                    setScenario(s)
                    setAcknowledged(false)
                  }}
                  className={`scenario-button ${
                    scenario === s
                      ? `active ${s.toLowerCase().replace(' ', '-')}`
                      : ''
                  }`}
                >
                  <span className={`scenario-dot ${s.toLowerCase().replace(' ', '-')}`} />
                  {s}
                </button>
              ))}
            </div>

            <div className="sim-status">
              <span className={running ? 'live-dot' : 'paused-dot'} />
              {running ? 'SIMULATING' : 'PAUSED'}
            </div>
          </div>

          {/* FOOTER */}
          <footer className="page-footer">
            <span>FORGESENSE <i>·</i> PREDICTIVE MAINTENANCE SYSTEM</span>
            <span>SIMULATION PROTOTYPE <i>·</i> DATA IS GENERATED</span>
          </footer>
        </div>
      </section>
    </main>
  )
}