export const mockBriefData = {
  title: "Program Makan Bergizi Gratis",
  subtitle: "Weekly narrative intelligence brief",
  dateRange: "Week of May 6-12, 2026",
  lastUpdated: "May 12, 3:42 PM",

  kpis: [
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
    },
    {
      label: "Risk level",
      value: "MODERATE",
      change: "1 emerging threat",
      trend: "warning"
    },
    {
      label: "Coverage gap",
      value: "2 regions",
      change: "Sulawesi, East Java",
      trend: "warning"
    }
  ],

  commodityPrices: [
    { name: "Rice", price: "Rp 9,850/kg", change: "↑ 8.5% YoY", trend: "danger" },
    { name: "Eggs", price: "Rp 2,120/10", change: "↑ 11.2% YoY", trend: "danger" },
    { name: "Fish", price: "Rp 18,500/kg", change: "↑ 9.8% YoY", trend: "danger" },
    { name: "Meat", price: "Rp 72,000/kg", change: "↑ 5.2% YoY", trend: "warning" }
  ],

  problemRegions: [
    {
      name: "Sulawesi (multiple incidents)",
      severity: "danger",
      description: "Hygiene compliance issues reported in 4 schools. Water sanitation standards not met. Root cause: understaffed inspection team.",
      impact: "8 media mentions, 65% negative sentiment. Low overall coverage masks severity."
    },
    {
      name: "East Java (food safety incident)",
      severity: "danger",
      description: "1 food poisoning case reported at school in Surabaya. Preliminary: contaminated rice supplier. Incident contained, supplier removed. But narrative forming: 'quality control gaps.'",
      impact: "12 media mentions, 72% negative. Vulnerable region with already low coverage."
    },
    {
      name: "West Java (isolated issue)",
      severity: "warning",
      description: "1 local hygiene complaint resolved. Strong SPPG team responded quickly. Well-staffed region.",
      impact: "2 mentions, 40% negative (but resolved). High visibility region = quick resolution."
    }
  ],

  manpowerData: [
    { region: "West Java", staff: 12, schools: 340, ratio: "1:28", status: "adequate" },
    { region: "Central Java", staff: 9, schools: 280, ratio: "1:31", status: "adequate" },
    { region: "East Java", staff: 6, schools: 420, ratio: "1:70", status: "critical" },
    { region: "Sulawesi", staff: 3, schools: 180, ratio: "1:60", status: "strained" }
  ],

  narratives: [
    {
      sentiment: "warning",
      tag: "WATCH + OPERATIONAL RISK",
      title: "Budget allocation fairness criticism emerging",
      description: "22 articles in 3 days. Critics questioning why some provinces get more funding per student.",
      insight: "✓ Operational context: Food prices up 7.2% but budget frozen. Critics are right—our per-meal spending hasn't kept pace with inflation. This is a legitimate concern, not just political noise. Need to address transparently or quality will degrade further."
    },
    {
      sentiment: "danger",
      tag: "RISK FORMING + OPERATIONAL INCIDENT",
      title: "Quality & hygiene concerns forming (scattered reports)",
      description: "Hygiene complaints + Surabaya food poisoning = emerging narrative. 20 mentions this week.",
      insight: "✓ Operational context: Incidents cluster in understaffed regions (East Java, Sulawesi). These aren't random failures—they're systemic capacity gaps. Public messaging should acknowledge + commit to staffing fixes, not defend quality when data shows oversight gaps."
    },
    {
      sentiment: "positive",
      tag: "POSITIVE + VISIBILITY GAP",
      title: "Success story: 5 provinces hit 100% participation",
      description: "47 articles praising operational efficiency. 85% positive sentiment.",
      insight: "✓ Operational context: Success clusters in well-staffed regions (West Java, Central Java). This proves the model works when resourced properly. Use this narrative to justify staffing investment."
    }
  ],

  actions: [
    {
      priority: "high",
      label: "🎯 IMMEDIATE (Budget crisis)",
      description: "Publish budget transparency + cost inflation analysis. Show that 7.2% price rise has eroded buying power. Propose either: (a) budget increase, or (b) explicit trade-offs if frozen. Silence looks like denial. Transparency + action plan builds trust."
    },
    {
      priority: "high",
      label: "🎯 URGENT (Staffing gaps)",
      description: "Escalate East Java & Sulawesi manpower shortage to ministry leadership. 1:70 ratio is not sustainable. Before hygiene/food safety incidents multiply, secure emergency staffing funds or announce timeline for hiring. Proactive > reactive."
    },
    {
      priority: "medium",
      label: "🎯 AMPLIFY (Win narrative)",
      description: "Feature West Java/Central Java as case studies: 'Well-staffed teams = zero incidents + 100% participation.' This is your proof that the model works. Use it to justify investment in understaffed regions."
    }
  ]
};
