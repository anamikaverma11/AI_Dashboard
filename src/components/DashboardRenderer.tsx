import { motion } from 'framer-motion';
import type { DashboardConfig, ChartConfig } from '../services/aiGenerator';
import { TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';
import { 
  BarChart, Bar, 
  LineChart, Line, 
  AreaChart, Area, 
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

interface DashboardRendererProps {
  config: DashboardConfig;
}

export function DashboardRenderer({ config }: DashboardRendererProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      <div style={{ padding: '0 12px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>{config.title}</h2>
        <p style={{ color: 'var(--text-secondary)' }}>{config.description}</p>
      </div>

      {/* KPIs Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '24px' 
      }}>
        {config.kpis.map((kpi, i) => (
          <motion.div 
            key={i}
            className="glass-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative', overflow: 'hidden' }}
          >
            <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '60px', height: '60px', background: 'var(--accent-primary)', filter: 'blur(40px)', opacity: 0.3, borderRadius: '50%' }} />
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>{kpi.title}</span>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700 }}>{kpi.value}</span>
              <span style={{ 
                display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', fontWeight: 600,
                color: kpi.trendUp ? 'var(--chart-color-3)' : 'var(--chart-color-2)' 
              }}>
                {kpi.trendUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {kpi.trend}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '24px' 
      }}>
        {config.charts.map((chart, i) => (
          <motion.div
            key={chart.id}
            className="glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
            style={{ 
              gridColumn: `span ${chart.colSpan || 1}`, 
              minHeight: '400px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{chart.title}</h3>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <MoreHorizontal size={20} />
              </button>
            </div>
            <div style={{ flex: 1, width: '100%', minHeight: 0 }}>
              <ChartRenderer chart={chart} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const PIE_COLORS = ['#8b5cf6', '#ec4899', '#10b981', '#3b82f6', '#f59e0b'];

function ChartRenderer({ chart }: { chart: ChartConfig }) {
  const commonProps = {
    data: chart.data,
    margin: { top: 10, right: 10, left: 0, bottom: 0 }
  };

  const renderTooltip = () => (
    <Tooltip 
      contentStyle={{ 
        backgroundColor: 'rgba(15, 17, 21, 0.9)', 
        border: '1px solid var(--panel-border)',
        borderRadius: '8px',
        backdropFilter: 'blur(8px)',
        color: 'var(--text-primary)'
      }} 
      itemStyle={{ color: 'var(--text-primary)' }}
    />
  );

  switch (chart.type) {
    case 'bar':
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--panel-border)" vertical={false} />
            {chart.xAxisKey && <XAxis dataKey={chart.xAxisKey} stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />}
            <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            {renderTooltip()}
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            {chart.dataKeys.map((dk) => (
              <Bar key={dk.key} dataKey={dk.key} name={dk.name} fill={dk.color} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      );
    
    case 'line':
      return (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--panel-border)" vertical={false} />
            {chart.xAxisKey && <XAxis dataKey={chart.xAxisKey} stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />}
            <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            {renderTooltip()}
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            {chart.dataKeys.map((dk) => (
              <Line key={dk.key} type="monotone" dataKey={dk.key} name={dk.name} stroke={dk.color} strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      );

    case 'area':
      return (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart {...commonProps}>
            <defs>
              {chart.dataKeys.map((dk) => (
                <linearGradient key={`color-${dk.key}`} id={`color-${dk.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={dk.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={dk.color} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--panel-border)" vertical={false} />
            {chart.xAxisKey && <XAxis dataKey={chart.xAxisKey} stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />}
            <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
            {renderTooltip()}
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            {chart.dataKeys.map((dk) => (
              <Area key={dk.key} type="monotone" dataKey={dk.key} name={dk.name} stroke={dk.color} fillOpacity={1} fill={`url(#color-${dk.key})`} strokeWidth={2} />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      );

    case 'pie':
      return (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chart.data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey={chart.dataKeys[0].key}
              nameKey="name"
            >
              {chart.data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            {renderTooltip()}
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
          </PieChart>
        </ResponsiveContainer>
      );

    default:
      return <div>Unsupported chart type</div>;
  }
}
