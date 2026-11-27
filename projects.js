const MEDIUM_PORTFOLIO_LIST = "https://medium.com/@alijrizvi/list/data-science-machine-learning-ai-36776666bcd5";

const PROJECTS = {
    ufc: {
        badge: "Next-Level Data Science: Human Judgment | Agentic Analytics | MLOps",
        badgeStyle: "bg-green-50 text-green-800 border-green-200",
        domain: "Sports Analytics",
        title: "Next-Gen AI Data Science: The UFC Decision Intelligence Platform",
        url: "https://medium.com/python-in-plain-english/next-gen-data-science-the-ufc-decision-intelligence-engine-ca91ed7161ed",
        description:
            'Engineered a Streamlit application powered by local DuckDB, UFCStats-based feature ingestion and engineering, and multi-agentic AI workflows with all documentation in Decision Logs. Transforms fighter data into unique competitor "rating cards" and creates bout simulations for every 1v1 match-up + fight breakdowns. Backed by continuous (weekly) model deployment and quality monitoring.',
        skills: [
            "AI-Powered Data Science & Machine Learning",
            "Agentic Analytics",
            "Agentic AI Architecture",
            "MLOps",
            "Containerization (Docker) & CI/CD"
        ],
        highlightIcon: "fa-solid fa-play",
        highlightText: "Live Sports Simulations",
        highlightStyle: "text-emerald-700"
    },

    football: {
        badge: "Production-grade AI Systems & Sports Decision Science",
        badgeStyle: "bg-orange-50 text-orange-800 border-orange-200",
        domain: "Sports Analytics",
        title: "Intelligent Data Systems: A European Footballer Archetype Engine",
        url: "https://medium.com/data-science-collective/intelligent-data-systems-designing-a-european-footballer-archetype-engine-cf776711b1d8",
        description:
            "Built a fully intelligent data + ML system, backed by dynamically updating streamed data from Statsbomb Hudl as well as feature-engineering + PCA + Clustering models for player classification, to re-engineer & optimize scouting methodologies in modern football.",
        skills: [
            "PCA",
            "Agentic AI",
            "Semantic Analytics",
            "Streamlit",
            "Sports ML"
        ],
        highlightIcon: "fa-solid fa-chart-column",
        highlightText: "Cutting-edge Player Scouting & Evaluation",
        highlightStyle: "text-emerald-700"
    },

    batcomputer: {
        badge: "Tactical Decision Engine & Agentic Copilot",
        badgeStyle: "bg-indigo-50 text-indigo-800 border-indigo-200",
        domain: "Decision Intelligence",
        title: "The Batcomputer Copilot: How I Built a WayneTech Decision Engine for Emergency Logistics",
        url: "https://medium.com/ai-in-plain-english/the-batcomputer-copilot-how-i-built-a-waynetech-decision-engine-for-emergency-logistics-d19ba9a58ae2",
        description:
            "Architected a real-time tactical decision intelligence engine and LLM copilot designed for high-stakes emergency dispatch and resource allocation, combining geospatial optimization, multi-agent reasoning, and deterministic operational guardrails.",
        skills: [
            "Decision Intelligence",
            "Agentic Copilot",
            "Operations Research",
            "LLM Orchestration",
            "Streamlit"
        ],
        highlightIcon: "fa-solid fa-shield-cat",
        highlightText: "Real-Time Emergency Routing",
        highlightStyle: "text-indigo-700"
    },

    churn: {
        badge: "Predictive ML & Decision Science",
        badgeStyle: "bg-emerald-50 text-emerald-800 border-emerald-200",
        domain: "Enterprise B2B",
        title: "Enterprise Customer Churn Predictor: Agile PM & Statistical Modeling",
        url: "https://medium.com/ai-in-plain-english/enterprise-customer-churn-predictor-when-ai-systems-empower-data-science-through-agile-pm-987749497db6",
        description:
            "Built an enterprise churn prediction model deploying XGBoost and Random Forest algorithms. Validated feature impacts using ANOVA and A/B hypothesis testing to quantify customer lifetime value (LTV) risk and retention opportunities.",
        skills: [
            "XGBoost",
            "Random Forests",
            "ANOVA & A/B Testing",
            "Agile PM",
            "Customer LTV"
        ],
        highlightIcon: "fa-solid fa-shield-halved",
        highlightText: "Retention Lift Focus",
        highlightStyle: "text-emerald-700"
    },

    retailCopilot: {
        badge: "Flagship AI Copilot",
        badgeStyle: "bg-blue-50 text-blue-800 border-blue-200",
        domain: "Retail & E-Commerce",
        title: "AI-Powered Retail Analytics: An End-to-End Decision Intelligence Copilot",
        url: MEDIUM_PORTFOLIO_LIST,
        description:
            "Engineered an interactive Streamlit application powered by DuckDB, ARIMA/LSTM time-series forecasting, and a local LLM decision interface. Automatically converts raw SQL sales feeds into dynamic pricing recommendations and revenue optimization advice.",
        skills: [
            "Time Series (ARIMA/LSTM)",
            "DuckDB",
            "Streamlit",
            "Local LLMs (Ollama)",
            "Dynamic Pricing"
        ],
        highlightIcon: "fa-solid fa-chart-line",
        highlightText: "Automated Pricing Insights",
        highlightStyle: "text-emerald-700"
    },

    breastCancer: {
        badge: "Biostatistics & Multivariate Analysis",
        badgeStyle: "bg-amber-50 text-amber-800 border-amber-200",
        domain: "Healthcare Analytics",
        title: "A Biostatistical Approach to Breast Cancer with Advanced Analytics Modeling",
        url: "https://medium.com/ai-in-plain-english/a-biostatistical-approach-to-breast-cancer-with-advanced-analytics-modeling-15b69864abee",
        description:
            "Applied Principal Component Analysis (PCA) for high-dimensional feature reduction, combined with L1/L2 Regularized Logistic Regression and Chi-Squared goodness-of-fit testing to isolate high-confidence diagnostic predictors.",
        skills: [
            "PCA Dimensionality Reduction",
            "Logistic Regression (L1/L2)",
            "Chi-Squared Tests",
            "Biostatistics"
        ],
        highlightIcon: "fa-solid fa-microscope",
        highlightText: "High-Precision Feature Selection",
        highlightStyle: "text-emerald-700"
    },

    aiBlueprint: {
        badge: "Systems Design & LLM Engineering",
        badgeStyle: "bg-purple-50 text-purple-800 border-purple-200",
        domain: "AI Engineering",
        title: "The AI Engineer Blueprint: Bridging Data Science & Production LLMs",
        url: MEDIUM_PORTFOLIO_LIST,
        description:
            "Comprehensive technical framework detailing production RAG architectures, Model Context Protocol (MCP) server integration, and asynchronous Claude/Ollama API orchestration for enterprise AI deployments.",
        skills: [
            "Model Context Protocol (MCP)",
            "RAG Pipelines",
            "Agentic AI Workflows",
            "Ollama & Claude API",
            "Systems Engineering"
        ],
        highlightIcon: "fa-solid fa-network-wired",
        highlightText: "Full-Stack AI Architecture",
        highlightStyle: "text-purple-700"
    },

    clickstream: {
        badge: "Behavioral Analytics & Funnel Optimization",
        badgeStyle: "bg-sky-50 text-sky-800 border-sky-200",
        domain: "Digital & Retail Analytics",
        title: "Driving Omnichannel Conversion Through Clickstream Intelligence",
        url: "https://medium.com/venturehq/driving-omnichannel-conversion-through-clickstream-intelligence-3b2e63ded83d",
        description:
            "Analyzed multi-touchpoint clickstream telemetry and customer journey sequences to uncover high-friction drop-off nodes, quantify attribution pathways, and drive measurable omnichannel conversion lift.",
        skills: [
            "Clickstream Telemetry",
            "Conversion Funnel Analysis",
            "Multi-Touch Attribution",
            "Omnichannel Strategy"
        ],
        highlightIcon: "fa-solid fa-route",
        highlightText: "Omnichannel Funnel Intelligence",
        highlightStyle: "text-sky-700"
    },

    dynamicPricing: {
        badge: "Econometrics & Revenue Optimization",
        badgeStyle: "bg-teal-50 text-teal-800 border-teal-200",
        domain: "Pricing & Revenue Science",
        title: "Business Optimization with Data-Driven Dynamic Pricing Model",
        url: "https://medium.com/ai-in-plain-english/business-optimization-with-data-driven-dynamic-pricing-model-c4f7d203543f",
        description:
            "Engineered an elasticity-aware dynamic pricing framework using statistical demand modeling and margin optimization algorithms to balance volume growth against unit profitability across fluctuating market conditions.",
        skills: [
            "Price Elasticity Modeling",
            "Margin Optimization",
            "Demand Forecasting",
            "Regression & Simulation"
        ],
        highlightIcon: "fa-solid fa-tags",
        highlightText: "Algorithmic Revenue & Margin Lift",
        highlightStyle: "text-teal-700"
    },

    scalingEcommerce: {
        badge: "Cloud Data Architecture & End-to-End Pipelines",
        badgeStyle: "bg-cyan-50 text-cyan-800 border-cyan-200",
        domain: "Cloud Data Engineering",
        title: "Scaling an E-Commerce Analytics Platform: An End-to-End Data and AI Project",
        url: "https://medium.com/aws-in-plain-english/scaling-an-e-commerce-analytics-platform-an-end-to-end-data-and-ai-project-875afe5d18db",
        description:
            "Designed and scaled an end-to-end cloud analytics platform capable of ingesting high-volume transactional e-commerce streams, automating ETL transformations, and serving low-latency analytical tables for downstream BI and AI workloads.",
        skills: [
            "AWS Cloud Architecture",
            "ETL / ELT Pipelines",
            "Data Modeling",
            "Scalable Analytics"
        ],
        highlightIcon: "fa-solid fa-server",
        highlightText: "Production Cloud Data Platform",
        highlightStyle: "text-cyan-700"
    },

    dataWarehouse: {
        badge: "Dimensional Modeling & Enterprise Warehousing",
        badgeStyle: "bg-slate-100 text-slate-800 border-slate-300",
        domain: "Data Warehousing",
        title: "Data Engineering: Building a Data Warehouse from Scratch",
        url: "https://medium.com/aws-in-plain-english/data-engineering-building-adata-warehouse-from-scratch-baac9b8ecb9d",
        description:
            "Architected a production-grade analytical data warehouse from the ground up—implementing star/snowflake schemas, Bronze-Silver-Gold medallion staging layers, idempotent SQL ingestion pipelines, and automated data quality checks.",
        skills: [
            "Data Warehousing",
            "Dimensional Modeling (Star Schema)",
            "Medallion Architecture",
            "SQL & ETL"
        ],
        highlightIcon: "fa-solid fa-database",
        highlightText: "End-to-End Warehouse Architecture",
        highlightStyle: "text-slate-700"
    }
};

// Exact ordered project display per tab
const TAB_CONFIG = {
    all: [
        "ufc",
        "football",
        "retailCopilot",
        "churn",
        "breastCancer",
        "aiBlueprint"
    ],
    ai: [
        "ufc",          // Slot #1
        "football",     // Slot #2
        "batcomputer",  // Slot #3
        "churn",        // Slot #4
        "retailCopilot",// Slot #5
        "aiBlueprint"   // Slot #6
    ],
    stats: [
        "clickstream",
        "breastCancer",
        "dynamicPricing"
    ],
    de: [
        "scalingEcommerce",
        "dataWarehouse"
    ]
};

function renderProjectCard(project) {
    const skillTags = project.skills
        .map(skill => `<span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">${skill}</span>`)
        .join("");

    return `
        <article class="project-card bg-surfaceBg border border-borderLight hover:border-navyAccent/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                    <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold ${project.badgeStyle} border mb-2">
                        ${project.badge}
                    </span>
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 hover:text-navyAccent transition">
                        <a href="${project.url}" target="_blank" rel="noopener noreferrer">
                            ${project.title}
                        </a>
                    </h3>
                </div>
                <span class="text-xs font-mono text-slate-500 whitespace-nowrap">${project.domain}</span>
            </div>

            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ${project.description}
            </p>

            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono text-slate-700">
                ${skillTags}
            </div>

            <div class="pt-2 flex items-center justify-between border-t border-slate-100 text-xs font-mono">
                <span class="${project.highlightStyle} font-medium"><i class="${project.highlightIcon}"></i> ${project.highlightText}</span>
                <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="text-navyAccent hover:underline font-semibold flex items-center gap-1">
                    <span>Read Case Study</span> <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
            </div>
        </article>
    `;
}

function filterProjects(category) {
    const container = document.getElementById("projects-container");
    const buttons = document.querySelectorAll(".filter-btn");

    // Reset button styles to inactive
    buttons.forEach(btn => {
        btn.classList.remove("bg-navyPrimary", "text-white", "border-navyPrimary", "shadow-sm");
        btn.classList.add("bg-slate-50", "text-slate-700", "border-slate-200");
    });

    // Apply active styles to clicked button
    const activeBtn = document.getElementById(`btn-${category}`);
    if (activeBtn) {
        activeBtn.classList.remove("bg-slate-50", "text-slate-700", "border-slate-200");
        activeBtn.classList.add("bg-navyPrimary", "text-white", "border-navyPrimary", "shadow-sm");
    }

    // Render selected tab's projects in exact slot order
    const projectIds = TAB_CONFIG[category] || TAB_CONFIG.all;
    container.innerHTML = projectIds
        .map(id => PROJECTS[id])
        .filter(Boolean)
        .map(renderProjectCard)
        .join("");
}

// Initialize default "All Work" view on page load
document.addEventListener("DOMContentLoaded", () => {
    filterProjects("all");
});
