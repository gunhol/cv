export interface Experience {
    company: string;
    role: string;
    startDate: string;
    endDate: string | "Present";
    description?: string[];
    location: string;
    domain?: string;
    status?: "current" | "upcoming";
}

export interface Capability {
    title: string;
    summary: string;
}

export interface SkillCategory {
    name: string;
    skills: string[];
}

export interface Education {
    school: string;
    degree: string;
    startDate: string;
    endDate: string;
}

export const cvData = {
    personal: {
        name: "Gunnar Hollander",
        role: "Forward Deployed Engineer",
        roleStartDate: "December 2026",
        tagline: "Turning complex business problems into shipped production software across Swiss healthcare, banking, and AI engineering.",
        summary: "Forward Deployed Engineer at Sanitas, applying over a decade of software engineering experience in Swiss banking and healthcare. I work closely with users and stakeholders to turn business needs into shipped software solutions.",
        manifesto: "Fourteen years inside Switzerland's most demanding systems: from UBS banking engineering and ETH Zürich research to national COVID vaccination infrastructure and Sanitas healthcare. Today, I embed directly with users and stakeholders to ship software that moves the needle.",
        email: "contact@hollander.one",
        location: "Zürich, Switzerland",
        languages: ["German (native)", "Dutch (native)", "English (fluent)"]
    },
    capabilities: [
        {
            title: "Forward Deployed Delivery",
            summary: "Embedding directly with business units, product owners, and end users to translate ambiguous operational problems into live production software."
        },
        {
            title: "High-Trust Distributed Systems",
            summary: "Architecting resilient Java, Spring Boot, Go, and GraphQL backends with enterprise SAML, OAuth, Keycloak, and Kubernetes infrastructure across regulated Swiss sectors."
        },
        {
            title: "AI-Native Engineering",
            summary: "Advancing modern AI coding workflows, multi-model routing with LiteLLM and llama.cpp, and agentic engineering pipelines across development teams."
        }
    ] as Capability[],
    experience: [
        {
            company: "Sanitas Krankenversicherung",
            role: "Forward Deployed Engineer",
            startDate: "Dec 2026",
            endDate: "Present",
            location: "Zürich",
            domain: "Swiss Healthcare · Applied Engineering",
            status: "current",
            description: [
                "Founding member of a newly established taskforce pioneering applied, forward-deployed engineering within Sanitas IT",
                "Embedding directly with business stakeholders and end users to turn ambiguous operational problems into shipped production software",
                "Collaborating across blended teams of internal and external engineers to prototype, validate, and deliver solutions rapidly"
            ]
        },
        {
            company: "Sanitas Krankenversicherung",
            role: "Lead Software Engineer",
            startDate: "Jan 2024",
            endDate: "Nov 2026",
            location: "Zürich",
            domain: "Swiss Healthcare · Technical Leadership & AI Pipelines",
            description: [
                "Co-led engineering delivery for the Offer & Application platform, one of Sanitas's most core, high-visibility business applications",
                "Spearheaded AI tooling adoption within the team, establishing practical workflows, solutions, and modern engineering pipelines",
                "Partnered directly with business units and product stakeholders to translate strategic initiatives into reliable production releases",
                "Guided architecture decisions, code quality standards, and technical alignment across internal and external developers",
                "Mentored team members, unblocked complex cross-system dependencies, and drove continuous improvements in delivery velocity and maintainability"
            ]
        },
        {
            company: "CLEO AG / nu.education",
            role: "Lead / Senior Software Engineer",
            startDate: "Oct 2022",
            endDate: "Dec 2023",
            location: "Zürich",
            domain: "EdTech · Backend & Cloud Architecture",
            description: [
                "Designed, architected, and delivered distributed microservices using Spring Boot, Go, and GraphQL while refactoring legacy services for higher performance",
                "Overhauled platform authentication and authorization by integrating Keycloak with Spring Security",
                "Owned end-to-end backend architecture and served as primary technical point of contact for core backend topics and domain data modeling",
                "Partnered with product owners on feature planning and roadmaps with full product ownership across delivery cycles",
                "Provisioned and configured Kubernetes clusters on Jelastic and led production incident management",
                "Onboarded and coached engineers while upholding clean code practices and engineering quality across the team"
            ]
        },
        {
            company: "Health Info Net (HIN) AG / AD Swiss Net AG",
            role: "Senior Software Engineer",
            startDate: "Apr 2021",
            endDate: "Sep 2022",
            location: "Wallisellen",
            domain: "Swiss Healthcare · National COVID Infrastructure",
            description: [
                "Engineered core components of “AD Swiss Covid Impfen”, Switzerland's national COVID vaccination reporting and certificate service",
                "Integrated enterprise SAML and OAuth authentication flows across regulated Swiss healthcare systems",
                "Held end-to-end product and server ownership, serving as the primary technical liaison for third-party system integrations",
                "Advised requirements engineers and project leads on application architecture, planning, and technical risk assessments",
                "Onboarded and supported external developers while resolving critical production escalations in 3rd-level support"
            ]
        },
        {
            company: "Health Info Net (HIN) AG / AD Swiss Net AG",
            role: "Software Engineer",
            startDate: "Sep 2019",
            endDate: "Mar 2021",
            location: "Wallisellen",
            domain: "Swiss Healthcare · Interoperability"
        },
        {
            company: "ETH Zürich",
            role: "Software Engineer",
            startDate: "Apr 2017",
            endDate: "Aug 2019",
            location: "Zürich",
            domain: "Academic Research · Software Engineering"
        },
        {
            company: "SapientNitro",
            role: "Quality Assurance Associate",
            startDate: "Apr 2015",
            endDate: "Mar 2017",
            location: "Zürich",
            domain: "Enterprise Digital · Quality Engineering"
        },
        {
            company: "UBS AG",
            role: "Junior Software Engineer",
            startDate: "Oct 2013",
            endDate: "Mar 2015",
            location: "Zürich",
            domain: "Swiss Banking · Software Engineering"
        },
        {
            company: "UBS AG",
            role: "Internship Software Engineer",
            startDate: "Aug 2012",
            endDate: "Sep 2013",
            location: "Zürich",
            domain: "Swiss Banking · Software Engineering"
        }
    ] as Experience[],
    skills: [
        {
            name: "Programming Languages",
            skills: ["Java", "SQL", "HTML5", "CSS", "XML", "JSON", "JavaScript", "PHP", "Go", "GraphQL"]
        },
        {
            name: "Frameworks & Architectures",
            skills: ["Spring Boot", "Hibernate", "OpenSAML", "Bootstrap", "Swagger", "SOAP", "jQuery", "JUnit", "Astro", "TailwindCSS"]
        },
        {
            name: "Tools & Platforms",
            skills: ["IntelliJ", "Git", "Google Cloud", "Docker", "Kubernetes", "Apache Tomcat", "Ubuntu Server", "MariaDB", "MySQL", "Keycloak"]
        },
        {
            name: "AI & Coding Assistants",
            skills: ["Cline", "Roo Code", "Kilo Code", "Antigravity", "Hermes", "Claude", "Codex", "Opencode", "Pi", "Kimi Code", "LiteLLM", "llama.cpp"]
        }
    ] as SkillCategory[],
    education: [
        {
            school: "Kantonsschule Enge, Zürich",
            degree: "Fähigkeitszeugnis (Federal VET Diploma), Informatiker EFZ",
            startDate: "2012",
            endDate: "2013"
        },
        {
            school: "Kantonsschule Enge, Zürich",
            degree: "Berufsmatura (Federal Vocational Baccalaureate), Kaufmännisch",
            startDate: "2009",
            endDate: "2012"
        }
    ]
};

export interface CareerTenure {
    id: string;
    company: string;
    shortLabel: string;
    startDate: string;
    endDate: string | "Present";
    months: number;
    percentWidth: number;
    roles: string[];
    location: string;
    isCurrent: boolean;
    firstRoleId: string;
}

const MONTHS: Record<string, number> = {
    Jan: 1,
    Feb: 2,
    Mar: 3,
    Apr: 4,
    May: 5,
    Jun: 6,
    Jul: 7,
    Aug: 8,
    Sep: 9,
    Oct: 10,
    Nov: 11,
    Dec: 12
};

export function parseMonthYear(value: string): { year: number; month: number } {
    if (value === "Present") {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        if (year < 2026 || (year === 2026 && month < 12)) {
            return { year: 2026, month: 12 };
        }
        return { year, month };
    }
    const [monthName, yearStr] = value.trim().split(/\s+/);
    const month = MONTHS[monthName] ?? 1;
    const year = Number.parseInt(yearStr ?? "2026", 10);
    return { year, month };
}

export function calcMonths(start: string, end: string | "Present"): number {
    const s = parseMonthYear(start);
    const e = parseMonthYear(end);
    const diff = (e.year - s.year) * 12 + (e.month - s.month) + 1;
    return Math.max(1, diff);
}

export function formatDuration(start: string, end: string | "Present"): string {
    const totalMonths = calcMonths(start, end);
    if (end === "Present" && totalMonths < 2) {
        return "";
    }
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const parts: string[] = [];
    if (years > 0) {
        parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
    }
    if (months > 0) {
        parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
    }
    return parts.join(" ");
}

function shortCompanyLabel(company: string): string {
    if (company.startsWith("Sanitas")) return "Sanitas";
    if (company.startsWith("CLEO")) return "CLEO";
    if (company.startsWith("Health Info Net")) return "HIN / AD Swiss";
    if (company.startsWith("ETH")) return "ETH Zürich";
    if (company.startsWith("SapientNitro")) return "SapientNitro";
    if (company.startsWith("UBS")) return "UBS";
    return company;
}

export function slugifyRole(index: number, company: string): string {
    const slug = shortCompanyLabel(company)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    return `role-${index}-${slug}`;
}

export function buildCareerTimeline(experiences: Experience[]): CareerTenure[] {
    interface GroupDraft {
        company: string;
        shortLabel: string;
        startDate: string;
        endDate: string | "Present";
        months: number;
        roles: string[];
        location: string;
        isCurrent: boolean;
        firstRoleId: string;
    }

    const groups: GroupDraft[] = [];

    experiences.forEach((exp, index) => {
        const prev = groups[groups.length - 1];
        const expMonths = calcMonths(exp.startDate, exp.endDate);
        if (prev && prev.company === exp.company) {
            prev.startDate = exp.startDate;
            prev.months += expMonths;
            prev.roles.push(exp.role);
        } else {
            groups.push({
                company: exp.company,
                shortLabel: shortCompanyLabel(exp.company),
                startDate: exp.startDate,
                endDate: exp.endDate,
                months: expMonths,
                roles: [exp.role],
                location: exp.location,
                isCurrent: exp.endDate === "Present" || exp.status === "current",
                firstRoleId: slugifyRole(index, exp.company)
            });
        }
    });

    const chronological = groups.reverse();
    const totalMonths = chronological.reduce((sum, item) => sum + item.months, 0) || 1;

    return chronological.map((group) => ({
        id: group.firstRoleId.replace(/^role-\d+-/, "tenure-"),
        company: group.company,
        shortLabel: group.shortLabel,
        startDate: group.startDate,
        endDate: group.endDate,
        months: group.months,
        percentWidth: Math.round((group.months / totalMonths) * 1000) / 10,
        roles: group.roles,
        location: group.location,
        isCurrent: group.isCurrent,
        firstRoleId: group.firstRoleId
    }));
}
