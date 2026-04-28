export interface ChartConfig {
  id: string;
  type: 'bar' | 'line' | 'area' | 'pie';
  title: string;
  data: any[];
  dataKeys: { key: string; color: string; name: string }[];
  xAxisKey?: string;
  colSpan?: number; // 1 to 3
}

export interface DashboardConfig {
  title: string;
  description: string;
  kpis: { title: string; value: string; trend: string; trendUp: boolean }[];
  charts: ChartConfig[];
}

// In a real application, this would call an LLM API like Gemini API
export const generateDashboardConfig = async (prompt: string): Promise<DashboardConfig> => {
  // Simulate network delay to make it feel like AI generation
  await new Promise(resolve => setTimeout(resolve, 2500));

  const promptLower = prompt.toLowerCase();

  // Return dynamic mock data based on prompt
  if (promptLower.includes('sale') || promptLower.includes('revenue')) {
    return {
      title: "Sales & Revenue Performance",
      description: "Overview of key sales metrics, revenue growth, and regional performance.",
      kpis: [
        { title: "Total Revenue", value: "$1.2M", trend: "+14.5%", trendUp: true },
        { title: "Active Customers", value: "8,432", trend: "+5.2%", trendUp: true },
        { title: "Churn Rate", value: "2.1%", trend: "-0.5%", trendUp: true },
        { title: "Avg Order Value", value: "$142", trend: "+1.2%", trendUp: true }
      ],
      charts: [
        {
          id: 'revenue-trend',
          type: 'area',
          title: 'Revenue Trend (YTD)',
          colSpan: 2,
          xAxisKey: 'month',
          data: [
            { month: 'Jan', revenue: 65000, target: 60000 },
            { month: 'Feb', revenue: 72000, target: 65000 },
            { month: 'Mar', revenue: 85000, target: 70000 },
            { month: 'Apr', revenue: 92000, target: 75000 },
            { month: 'May', revenue: 88000, target: 80000 },
            { month: 'Jun', revenue: 105000, target: 85000 },
          ],
          dataKeys: [
            { key: 'revenue', name: 'Actual Revenue', color: 'var(--chart-color-1)' },
            { key: 'target', name: 'Target', color: 'var(--chart-color-2)' }
          ]
        },
        {
          id: 'sales-by-region',
          type: 'pie',
          title: 'Sales by Region',
          colSpan: 1,
          data: [
            { name: 'North America', value: 45 },
            { name: 'Europe', value: 30 },
            { name: 'Asia Pacific', value: 20 },
            { name: 'Latin America', value: 5 },
          ],
          dataKeys: [
            { key: 'value', name: 'Share (%)', color: '' } // Colors handled by Pie chart component
          ]
        },
        {
          id: 'product-performance',
          type: 'bar',
          title: 'Top Products by Volume',
          colSpan: 3,
          xAxisKey: 'product',
          data: [
            { product: 'Product A', units: 1200, returns: 45 },
            { product: 'Product B', units: 950, returns: 30 },
            { product: 'Product C', units: 840, returns: 15 },
            { product: 'Product D', units: 620, returns: 50 },
            { product: 'Product E', units: 450, returns: 10 },
          ],
          dataKeys: [
            { key: 'units', name: 'Units Sold', color: 'var(--chart-color-3)' },
            { key: 'returns', name: 'Units Returned', color: 'var(--chart-color-2)' }
          ]
        }
      ]
    };
  } else if (promptLower.includes('user') || promptLower.includes('traffic')) {
     return {
      title: "User Traffic & Engagement",
      description: "Analysis of website visitors, user retention, and traffic sources.",
      kpis: [
        { title: "Total Visits", value: "245K", trend: "+22%", trendUp: true },
        { title: "Bounce Rate", value: "42%", trend: "+5%", trendUp: false },
        { title: "Avg Session", value: "3m 45s", trend: "+12s", trendUp: true },
        { title: "Signups", value: "1,204", trend: "-2%", trendUp: false }
      ],
      charts: [
        {
          id: 'traffic-sources',
          type: 'bar',
          title: 'Traffic by Source',
          colSpan: 1,
          xAxisKey: 'source',
          data: [
            { source: 'Organic', users: 45000 },
            { source: 'Direct', users: 25000 },
            { source: 'Social', users: 15000 },
            { source: 'Referral', users: 8000 },
          ],
          dataKeys: [
            { key: 'users', name: 'Users', color: 'var(--chart-color-4)' }
          ]
        },
        {
          id: 'user-growth',
          type: 'line',
          title: 'Daily Active Users (DAU)',
          colSpan: 2,
          xAxisKey: 'day',
          data: [
            { day: 'Mon', users: 12000 },
            { day: 'Tue', users: 13500 },
            { day: 'Wed', users: 14200 },
            { day: 'Thu', users: 13800 },
            { day: 'Fri', users: 15500 },
            { day: 'Sat', users: 18000 },
            { day: 'Sun', users: 17500 },
          ],
          dataKeys: [
            { key: 'users', name: 'Active Users', color: 'var(--chart-color-1)' }
          ]
        }
      ]
    };
  }

  // Default Dashboard
  return {
    title: "General Dashboard overview",
    description: "A generalized view synthesized from your prompt.",
    kpis: [
      { title: "Metric 1", value: "100", trend: "+5%", trendUp: true },
      { title: "Metric 2", value: "250", trend: "-2%", trendUp: false },
      { title: "Metric 3", value: "85%", trend: "+1%", trendUp: true },
      { title: "Metric 4", value: "1.2k", trend: "+15%", trendUp: true }
    ],
    charts: [
      {
        id: 'overview-bar',
        type: 'bar',
        title: 'Monthly Distribution',
        colSpan: 2,
        xAxisKey: 'name',
        data: [
          { name: 'Jan', value1: 400, value2: 240 },
          { name: 'Feb', value1: 300, value2: 139 },
          { name: 'Mar', value1: 200, value2: 980 },
          { name: 'Apr', value1: 278, value2: 390 },
          { name: 'May', value1: 189, value2: 480 },
          { name: 'Jun', value1: 239, value2: 380 },
        ],
        dataKeys: [
          { key: 'value1', name: 'Dataset A', color: 'var(--chart-color-1)' },
          { key: 'value2', name: 'Dataset B', color: 'var(--chart-color-3)' }
        ]
      },
      {
        id: 'overview-pie',
        type: 'pie',
        title: 'Distribution',
        colSpan: 1,
        data: [
          { name: 'Group A', value: 400 },
          { name: 'Group B', value: 300 },
          { name: 'Group C', value: 300 },
          { name: 'Group D', value: 200 },
        ],
        dataKeys: [
          { key: 'value', name: 'Value', color: '' }
        ]
      }
    ]
  };
};
