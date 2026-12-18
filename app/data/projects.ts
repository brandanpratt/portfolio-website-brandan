export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "AI & Data" | "Web Platform" | "Government" | "Website";
  year?: string;
  summary: string;
  problem: string;
  approach: string[];
  outcome: string;
  stack: string[];
  images: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "data-pipeline-analytics-platform",
    title: "Data Pipeline & Analytics Platform",
    client: "Selected technical project",
    category: "AI & Data",
    summary:
      "Built an end-to-end data pipeline and analytics architecture utilizing structured streaming for large-scale data processing.",
    problem:
      "Large, continuously arriving datasets need to be ingested, cleaned and made queryable without slow, error-prone batch reloads.",
    approach: [
      "Structured streaming ingestion with PySpark for continuous, large-scale processing.",
      "Delta Lake storage layers for reliable, versioned tables that can be safely reprocessed.",
      "Spark SQL transformations that turn raw data into analytics-ready models.",
    ],
    outcome:
      "A repeatable pipeline and analytics architecture that takes data from raw ingestion to queryable, analysis-ready tables.",
    stack: ["PySpark", "Delta Lake", "Spark SQL", "Structured Streaming"],
    images: [],
    featured: true,
  },
  {
    slug: "ai-workflow-automation-suite",
    title: "AI & Workflow Automation Suite",
    client: "Selected technical project",
    category: "AI & Data",
    summary:
      "Engineered automated webhook pipelines and LLM-powered workflows integrating external APIs to streamline business processes.",
    problem:
      "Repetitive, multi-step business processes were handled by hand across disconnected tools and services.",
    approach: [
      "Webhook-driven pipelines that react to events from external systems.",
      "LLM-powered steps using the OpenAI API to process and route information.",
      "Workflow orchestration in n8n with TypeScript for custom integration logic.",
    ],
    outcome: "Automated workflows that connect external APIs and cut manual work out of routine business processes.",
    stack: ["TypeScript", "OpenAI API", "n8n", "Webhooks", "REST APIs"],
    images: [],
    featured: true,
  },
  {
    slug: "public-data-analytics",
    title: "Public Data Analytics Tool",
    client: "Personal project",
    category: "AI & Data",
    summary:
      "Developed data-driven analytics workflows to structure, query, and visualize publicly available datasets.",
    problem:
      "Publicly available data is often scattered across sources and formats, which makes it hard to query or see at a glance.",
    approach: [
      "Python ingestion workflows that collect and structure public data from APIs.",
      "A cloud data warehouse with analytics models for querying and aggregation.",
      "An interactive dashboard with geospatial views and auto-refreshing charts.",
    ],
    outcome: "A publicly deployed dashboard that turns raw public data into a clear, queryable picture.",
    stack: ["Python", "Pandas", "SQLAlchemy", "Snowflake", "Streamlit", "Plotly", "GeoJSON", "REST APIs"],
    images: [
      "/projects/data-projects/bahamas-election-1.png",
      "/projects/data-projects/bahamas-election-2.png",
      "/projects/data-projects/bahamas-election-3.png",
    ],
    liveUrl: "https://bahamas-election-analytics.streamlit.app/",
    repoUrl: "https://github.com/brandanpratt/bahamas-election-analytics",
    featured: true,
  },
  {
    slug: "triblockhr",
    title: "TriblockHR",
    client: "Plato Alpha Designs",
    category: "Web Platform",
    year: "2023",
    summary:
      "An HR management SaaS covering timesheets, documents, payroll and performance reviews.",
    problem:
      "Growing organisations were running HR on spreadsheets and email, with no reliable record of time, documents or reviews.",
    approach: [
      "Built a Laravel REST API with a React dashboard front end.",
      "Shipped timesheet tracking, document management and performance review workflows.",
      "Deployed and maintained on hardened Linux hosting with SSL and release workflows.",
    ],
    outcome: "A production HR platform in active use by client organisations.",
    stack: ["Laravel", "React", "MySQL", "REST API", "Linux"],
    images: [
      "/projects/triblock-dashboard.png",
      "/projects/triblock-timesheets.png",
      "/projects/triblock-documents.png",
      "/projects/triblock-performancereview.png",
    ],
    liveUrl: "https://triblockhr.net/",
  },
  {
    slug: "retail-data-migration",
    title: "Retail Data Migration Platform",
    client: "Engineering case study",
    category: "AI & Data",
    summary:
      "Incremental migration of retail transactions from legacy SQL Server into a layered Snowflake warehouse, orchestrated with Airflow and modelled with dbt.",
    problem:
      "Legacy on-prem SQL Server data was locked away from modern analytics, and full reloads were slow and error-prone.",
    approach: [
      "Modular Python ETL with watermark-based incremental loading and ROW_NUMBER deduplication.",
      "Snowflake RAW → STAGING → MARTS architecture with dbt transformations.",
      "Airflow DAG orchestration, automated data-quality tests, audit logging and failure alerting.",
    ],
    outcome:
      "A repeatable, observable pipeline pattern that moves legacy data to the cloud safely, and the data foundation AI work depends on.",
    stack: ["Python", "Airflow", "dbt", "Snowflake", "SQL Server", "Docker", "PostgreSQL"],
    images: [],
    repoUrl: "https://github.com/brandanpratt/retail-data-migration",
  },
  {
    slug: "ournews-go242",
    title: "Our News (GO242)",
    client: "Our News Bahamas",
    category: "Website",
    summary:
      "A news and community platform for The Bahamas with local news, weather and community celebrations.",
    problem: "The publisher needed a fast, mobile-first home for news, weather and community content.",
    approach: [
      "WordPress build with a multi-section editorial layout.",
      "Weather forecast integration and a community celebrations section.",
      "Dropbox API integration for media workflows.",
    ],
    outcome: "A mobile-first news site serving a Bahamian audience.",
    stack: ["WordPress", "PHP", "JavaScript", "MySQL", "Dropbox API"],
    images: ["/projects/ournews-hero.png", "/projects/ournews-celebrations.png"],
    liveUrl: "https://ournews.bs/",
  },
  {
    slug: "jubilee-international-ministries",
    title: "Jubilee International Ministries",
    client: "Jubilee International Ministries",
    category: "Website",
    summary:
      "A church website with ministry information, leadership profiles, events and visitor engagement.",
    problem: "The ministry needed a welcoming, easy-to-update online home for members and visitors.",
    approach: [
      "Responsive WordPress site with ministry showcases and leadership profiles.",
      "Event and visitor engagement sections the team can manage themselves.",
    ],
    outcome: "A self-managed site that represents the ministry online.",
    stack: ["WordPress", "PHP", "HTML/CSS"],
    images: [
      "/projects/jubilee-hero.png",
      "/projects/jubilee-welcome.png",
      "/projects/jubilee-ministries.png",
      "/projects/jubilee-leadership.png",
    ],
    liveUrl: "https://jubileepittintl.com/",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
