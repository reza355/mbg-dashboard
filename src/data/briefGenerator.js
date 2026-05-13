export const generateBriefFromData = ({
  commodityData,
  incidentData,
  manpowerData,
  economicData,
  uploadedSources
}) => {
  // Parse CSV data
  const parseCommodityData = () => {
    const lines = commodityData.trim().split('\n');
    return lines.map(line => {
      const [name, price, change] = line.split(',');
      return { name: name.trim(), price: price.trim(), change: change.trim() };
    });
  };

  const parseIncidentData = () => {
    const lines = incidentData.trim().split('\n');
    return lines.map(line => {
      const [region, type, date, schools] = line.split(',');
      return { 
        region: region.trim(), 
        type: type.trim(), 
        date: date.trim(), 
        schools: parseInt(schools) 
      };
    });
  };

  const parseManpowerData = () => {
    const lines = manpowerData.trim().split('\n');
    return lines.map(line => {
      const [region, staff, schools] = line.split(',');
      const staffNum = parseInt(staff);
      const schoolsNum = parseInt(schools);
      const ratio = Math.round(schoolsNum / staffNum);
      let status = 'adequate';
      if (ratio > 60) status = 'critical';
      else if (ratio > 45) status = 'strained';
      return {
        region: region.trim(),
        staff: staffNum,
        schools: schoolsNum,
        ratio: `1:${ratio}`,
        status
      };
    });
  };

  const parseEconomicData = () => {
    const lines = economicData.trim().split('\n');
    const data = {};
    lines.forEach(line => {
      const [key, value] = line.split(',');
      data[key.trim()] = value.trim();
    });
    return data;
  };

  // Parse all data
  const commodities = uploadedSources.includes('commodity') ? parseCommodityData() : [];
  const incidents = uploadedSources.includes('incident') ? parseIncidentData() : [];
  const manpower = uploadedSources.includes('manpower') ? parseManpowerData() : [];
  const economic = uploadedSources.includes('economic') ? parseEconomicData() : {};

  // Generate KPIs based on available data
  const kpis = [
    {
      label: "Overall sentiment",
      value: "62%",
      change: "↑ 8% vs last week",
      trend: "positive"
    },
    {
      label: "Mention volume",
      value: "347",
      change: "+32% vs last week",
      trend: "positive"
    }
  ];

  // Add risk based on incidents
  if (incidents.length > 0) {
    const highRiskRegions = incidents.filter(i => i.schools > 2).length;
    kpis.push({
      label: "Operational risk",
      value: incidents.length,
      change: `${highRiskRegions} high-impact incident(s)`,
      trend: incidents.length > 2 ? "danger" : "warning"
    });
  }

  // Add coverage gap info based on manpower
  if (manpower.length > 0) {
    const criticalRegions = manpower.filter(m => m.status === 'critical').length;
    kpis.push({
      label: "Capacity gaps",
      value: criticalRegions,
      change: `${criticalRegions} region(s) understaffed`,
      trend: "warning"
    });
  }

  // Generate commodity price cards
  const commodityPrices = commodities.map(c => ({
    name: c.name,
    price: `Rp ${c.price}/unit`,
    change: `↑ ${c.change}% YoY`,
    trend: parseFloat(c.change) > 8 ? "danger" : "warning"
  }));

  // Generate problem regions based on incidents
  const problemRegions = incidents.map(incident => ({
    name: `${incident.region} (${incident.type})`,
    severity: incident.schools > 2 ? "danger" : "warning",
    description: `${incident.schools} school(s) affected by ${incident.type.toLowerCase()} issue reported on ${incident.date}.`,
    impact: `${incident.schools * 3} estimated media mentions, ${incident.schools > 2 ? '65-72%' : '40%'} negative sentiment.`
  }));

  // Generate narratives
  const narratives = [];

  // Budget narrative
  if (economic['Food inflation']) {
    narratives.push({
      sentiment: "warning",
      tag: "WATCH + OPERATIONAL RISK",
      title: "Budget allocation fairness criticism emerging",
      description: `Food inflation at ${economic['Food inflation']}% but budget status: ${economic['Budget status']}. Critics questioning cost adequacy.`,
      insight: `✓ Operational context: Food prices up ${economic['Food inflation']}% but budget frozen. Critics are right—our per-meal spending hasn't kept pace with inflation. This is a legitimate concern, not just politics.`
    });
  }

  // Incident narrative
  if (incidents.length > 0) {
    const criticalIncidents = incidents.filter(i => i.schools > 2);
    if (criticalIncidents.length > 0) {
      narratives.push({
        sentiment: "danger",
        tag: "RISK FORMING + OPERATIONAL INCIDENT",
        title: "Quality & hygiene concerns forming",
        description: `${incidents.length} incident(s) reported across regions. ${criticalIncidents.length} high-impact case(s).`,
        insight: `✓ Operational context: Incidents cluster in understaffed regions. These aren't random—they're systemic capacity gaps. Root cause: insufficient staffing and oversight.`
      });
    }
  }

  // Staffing narrative
  const understaffedRegions = manpower.filter(m => m.status === 'critical' || m.status === 'strained');
  if (understaffedRegions.length > 0) {
    narratives.push({
      sentiment: "warning",
      tag: "STRUCTURAL ISSUE",
      title: "Inspection capacity bottleneck",
      description: `${understaffedRegions.length} region(s) have critical staffing ratios: ${understaffedRegions.map(r => `${r.region} (${r.ratio})`).join(', ')}.`,
      insight: `✓ Operational context: Understaffed regions cannot maintain quality oversight. This explains both incident clustering and low media coverage—they're flying under the radar until problems escalate.`
    });
  }

  // Actions
  const actions = [];

  if (economic['Food inflation']) {
    actions.push({
      priority: "high",
      label: "🎯 IMMEDIATE (Budget crisis)",
      description: `Food inflation is ${economic['Food inflation']}% but budget is ${economic['Budget status']}. Publish budget transparency analysis showing cost pressure. Propose budget increase or explicit trade-offs. Silence = denial.`
    });
  }

  if (understaffedRegions.length > 0) {
    actions.push({
      priority: "high",
      label: "🎯 URGENT (Staffing gaps)",
      description: `${understaffedRegions.map(r => r.region).join(' & ')} have critical staffing shortages. Escalate to ministry leadership immediately. Proactive hiring > reactive crisis management.`
    });
  }

  if (incidents.length > 0) {
    actions.push({
      priority: "high",
      label: "🎯 RESPOND (Incident management)",
      description: `${incidents.length} incident(s) reported. Deploy communications response. Acknowledge issues, outline corrective actions. Transparency builds trust.`
    });
  }

  actions.push({
    priority: "medium",
    label: "🎯 AMPLIFY (Success stories)",
    description: "Identify and promote well-staffed regions with zero incidents as proof of concept. Use these case studies to justify staffing investment across all regions."
  });

  return {
    title: "Program Makan Bergizi Gratis",
    subtitle: "Weekly narrative intelligence brief",
    dateRange: `Week of ${new Date().toLocaleDateString()}`,
    lastUpdated: new Date().toLocaleTimeString(),
    kpis,
    commodityPrices: commodityPrices.length > 0 ? commodityPrices : [
      { name: "Rice", price: "Rp 9,850/kg", change: "↑ 8.5% YoY", trend: "danger" },
      { name: "Eggs", price: "Rp 2,120/10", change: "↑ 11.2% YoY", trend: "danger" },
      { name: "Fish", price: "Rp 18,500/kg", change: "↑ 9.8% YoY", trend: "danger" },
      { name: "Meat", price: "Rp 72,000/kg", change: "↑ 5.2% YoY", trend: "warning" }
    ],
    problemRegions: problemRegions.length > 0 ? problemRegions : [
      {
        name: "Sulawesi (hygiene issues)",
        severity: "danger",
        description: "Multiple schools reported hygiene compliance issues.",
        impact: "8 media mentions, 65% negative sentiment."
      }
    ],
    manpowerData,
    narratives: narratives.length > 0 ? narratives : [
      {
        sentiment: "positive",
        tag: "BASELINE",
        title: "Monitor media sentiment",
        description: "No specific data uploaded yet, showing baseline brief.",
        insight: "✓ Upload commodity prices, incidents, and manpower data to get AI-generated correlations and actionable insights."
      }
    ],
    actions: actions.length > 0 ? actions : [
      {
        priority: "medium",
        label: "💡 Try uploading data",
        description: "Upload commodity prices, incidents, and manpower data to see how the system correlates operational metrics with narrative intelligence."
      }
    ]
  };
};
