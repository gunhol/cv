export interface Experience {
    company: string;
    role: string;
    startDate: string;
    endDate: string | "Present";
    description?: string[];
    location: string;
    status?: "current" | "upcoming";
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
        summary: "Forward Deployed Engineer at Sanitas, applying over a decade of software engineering experience in Swiss banking and healthcare. I work closely with users and stakeholders to turn business needs into shipped software solutions.",
        email: "contact@hollander.one",
        location: "Zürich, Switzerland",
        languages: ["German (native)", "Dutch (native)", "English (fluent)"]
    },
    experience: [
        {
            company: "Sanitas Krankenversicherung",
            role: "Forward Deployed Engineer",
            startDate: "Dec 2026",
            endDate: "Present",
            location: "Zürich",
            status: "current",
            description: [
                "Working closely with users and stakeholders to turn business needs into shipped software solutions"
            ]
        },
        {
            company: "Sanitas Krankenversicherung",
            role: "Lead Software Engineer",
            startDate: "Jan 2024",
            endDate: "Nov 2026",
            location: "Zürich",
            description: [
                "Setting up and delivering Offer & Application projects in collaboration with business units",
                "Sharing and improving AI tooling, solutions, and engineering pipelines"
            ]
        },
        {
            company: "CLEO AG / nu.education",
            role: "Lead / Senior Software Engineer",
            startDate: "Oct 2022",
            endDate: "Dec 2023",
            location: "Zürich",
            description: [
                "Modelling of data structure and business processes",
                "Feature planning in cooperation with product owners",
                "Product responsibility",
                "Design, implementation and architecture of microservices with Spring Boot, Go and GraphQL",
                "Refactoring and performance optimization of existing microservices",
                "Contact person for backend-topics",
                "Reworking of authentication and authorization with Keycloak via Spring Security",
                "Onboarding and coaching of new developers",
                "Ensuring clean code principles",
                "Incident management",
                "Setting up and configuring Kubernetes clusters in Jelastic"
            ]
        },
        {
            company: "Health Info Net (HIN) AG / AD Swiss Net AG",
            role: "Senior Software Engineer",
            startDate: "Apr 2021",
            endDate: "Sep 2022",
            location: "Wallisellen",
            description: [
                "Developing COVID vaccination reporting and COVID certificate service “AD Swiss Covid Impfen”",
                "Technical contact person for 3rd party systems",
                "Product and server-responsibility",
                "Supporting requirements engineer and project lead with application planning and risk assessments",
                "Integration of SAML and OAuth authentication",
                "Supporting and onboarding external developers",
                "3rd level support"
            ]
        },
        {
            company: "Health Info Net (HIN) AG / AD Swiss Net AG",
            role: "Software Engineer",
            startDate: "Sep 2019",
            endDate: "Mar 2021",
            location: "Wallisellen"
        },
        {
            company: "ETH Zürich",
            role: "Software Engineer",
            startDate: "Apr 2017",
            endDate: "Aug 2019",
            location: "Zürich"
        },
        {
            company: "SapientNitro",
            role: "Quality Assurance Associate",
            startDate: "Apr 2015",
            endDate: "Mar 2017",
            location: "Zürich"
        },
        {
            company: "UBS AG",
            role: "Junior Software Engineer",
            startDate: "Oct 2013",
            endDate: "Mar 2015",
            location: "Zürich"
        },
        {
            company: "UBS AG",
            role: "Internship Software Engineer",
            startDate: "Aug 2012",
            endDate: "Sep 2013",
            location: "Zürich"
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
