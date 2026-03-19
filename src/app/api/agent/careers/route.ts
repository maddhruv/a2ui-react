import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const departmentMeta: Record<string, { icon: string; color: string }> = {
  Engineering: { icon: "code", color: "#2563eb" },
  Design: { icon: "palette", color: "#9333ea" },
  Analytics: { icon: "bar-chart", color: "#16a34a" },
  Platform: { icon: "server", color: "#ea580c" },
};

const jobs = [
  {
    id: "job-0",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "San Francisco",
    remote: false,
    salary: "$150k - $200k",
    posted: "Posted 2d ago",
    description:
      "Build performant, accessible UIs using React and TypeScript. You will collaborate with designers and product managers to deliver world-class experiences.",
  },
  {
    id: "job-1",
    title: "Product Designer",
    department: "Design",
    location: "New York",
    remote: false,
    salary: "$120k - $160k",
    posted: "Posted 5d ago",
    description:
      "Shape the visual and interaction design of our products. Conduct user research, create wireframes, and prototype new features end-to-end.",
  },
  {
    id: "job-2",
    title: "Backend Engineer",
    department: "Engineering",
    location: "Remote",
    remote: true,
    salary: "$140k - $190k",
    posted: "Posted 1d ago",
    description:
      "Design and maintain scalable services and APIs. Work closely with the infrastructure team to ensure reliability and performance at scale.",
  },
  {
    id: "job-3",
    title: "Data Scientist",
    department: "Analytics",
    location: "London",
    remote: false,
    salary: "$145k - $185k",
    posted: "Posted 3d ago",
    description:
      "Turn raw data into actionable insights. Build predictive models, design A/B tests, and partner with product teams to drive data-informed decisions.",
  },
  {
    id: "job-4",
    title: "DevOps Engineer",
    department: "Platform",
    location: "Remote",
    remote: true,
    salary: "$135k - $175k",
    posted: "Posted 7d ago",
    description:
      "Own our CI/CD pipelines, Kubernetes clusters, and cloud infrastructure. Drive automation initiatives that improve developer velocity.",
  },
];

export async function GET() {
  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "careers-demo", catalogId: CATALOG_ID },
      },
    },
    {
      message: {
        version: "v0.9",
        updateDataModel: {
          surfaceId: "careers-demo",
          path: "/filter",
          value: { department: "All" },
        },
      },
    },
    {
      delay: 150,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "careers-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["page-title", "dept-filter", "job-list"],
              gap: 4,
            },
            {
              id: "page-title",
              component: "Text",
              text: "Open Positions",
              variant: "h1",
            },
            {
              id: "dept-filter",
              component: "ChoicePicker",
              label: "Filter by Department",
              value: { path: "/filter/department" },
              options: [
                { label: "All", value: "all" },
                { label: "Engineering", value: "engineering" },
                { label: "Design", value: "design" },
                { label: "Analytics", value: "analytics" },
                { label: "Platform", value: "platform" },
              ],
            },
            {
              id: "job-list",
              component: "Column",
              children: jobs.map((j) => j.id),
              gap: 3,
            },
          ],
        },
      },
    },
  ];

  for (const job of jobs) {
    const dept = departmentMeta[job.department];
    messages.push({
      delay: 200,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "careers-demo",
          components: [
            {
              id: job.id,
              component: "Card",
              title: job.title,
              subtitle: job.department,
              child: `${job.id}-body`,
            },
            {
              id: `${job.id}-body`,
              component: "Column",
              children: [
                `${job.id}-loc-row`,
                `${job.id}-dept-row`,
                `${job.id}-desc`,
                `${job.id}-meta-row`,
                `${job.id}-posted`,
                `${job.id}-apply-btn`,
              ],
              gap: 2,
            },
            {
              id: `${job.id}-loc-row`,
              component: "Row",
              children: [`${job.id}-loc-icon`, `${job.id}-location`],
              gap: 1,
              align: "center",
            },
            {
              id: `${job.id}-loc-icon`,
              component: "Icon",
              name: "map-pin",
              size: 14,
              color: "#6b7280",
            },
            {
              id: `${job.id}-location`,
              component: "Text",
              text: job.location,
              variant: "caption",
            },
            {
              id: `${job.id}-dept-row`,
              component: "Row",
              children: [`${job.id}-dept-icon`, `${job.id}-dept-name`],
              gap: 1,
              align: "center",
            },
            {
              id: `${job.id}-dept-icon`,
              component: "Icon",
              name: dept.icon,
              size: 14,
              color: dept.color,
            },
            {
              id: `${job.id}-dept-name`,
              component: "Text",
              text: job.department,
              variant: "caption",
            },
            {
              id: `${job.id}-desc`,
              component: "Text",
              text: job.description,
              variant: "body",
            },
            {
              id: `${job.id}-meta-row`,
              component: "Row",
              children: [`${job.id}-type`, `${job.id}-salary`],
              gap: 2,
              align: "center",
            },
            {
              id: `${job.id}-type`,
              component: "Text",
              text: job.remote ? "Full-time · Remote" : "Full-time",
              variant: "caption",
            },
            {
              id: `${job.id}-salary`,
              component: "Text",
              text: job.salary,
              variant: "caption",
            },
            {
              id: `${job.id}-posted`,
              component: "Text",
              text: job.posted,
              variant: "caption",
            },
            {
              id: `${job.id}-apply-btn`,
              component: "Button",
              child: `${job.id}-apply-text`,
              action: {
                event: {
                  name: "apply_now",
                  context: { jobTitle: job.title, department: job.department },
                },
              },
            },
            {
              id: `${job.id}-apply-text`,
              component: "Text",
              text: "Apply Now",
            },
          ],
        },
      },
    });
  }

  return createA2UIStream(messages);
}
