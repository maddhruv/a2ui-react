import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const employees = [
  { name: "Alice Chen", role: "Engineering Lead", department: "Platform", status: "Active", salary: "$185,000" },
  { name: "Bob Martinez", role: "Senior Designer", department: "Design", status: "Active", salary: "$142,000" },
  { name: "Carol Park", role: "Product Manager", department: "Product", status: "On Leave", salary: "$168,000" },
  { name: "David Kim", role: "Backend Engineer", department: "Platform", status: "Active", salary: "$155,000" },
  { name: "Eva Johnson", role: "Data Scientist", department: "Analytics", status: "Active", salary: "$172,000" },
  { name: "Frank Liu", role: "DevOps Engineer", department: "Platform", status: "Active", salary: "$148,000" },
];

export async function GET() {
  const deptIconMap: Record<string, string> = {
    Platform: "code",
    Design: "palette",
    Product: "box",
    Analytics: "bar-chart",
  };

  const employeeRows = employees.flatMap((emp, i) => [
    {
      id: `row-${i}`,
      component: "Row" as const,
      children: [`avatar-${i}`, `name-${i}`, `role-${i}`, `dept-row-${i}`, `status-row-${i}`, `salary-${i}`],
      gap: 0,
      align: "center" as const,
    },
    { id: `avatar-${i}`, component: "Icon" as const, name: "user", size: 16, color: "#6b7280" },
    { id: `name-${i}`, component: "Text" as const, text: emp.name, variant: "body" as const },
    { id: `role-${i}`, component: "Text" as const, text: emp.role, variant: "caption" as const },
    {
      id: `dept-row-${i}`,
      component: "Row" as const,
      children: [`dept-icon-${i}`, `dept-${i}`],
      gap: 1,
      align: "center" as const,
    },
    { id: `dept-icon-${i}`, component: "Icon" as const, name: deptIconMap[emp.department], size: 14, color: "#6b7280" },
    { id: `dept-${i}`, component: "Text" as const, text: emp.department, variant: "caption" as const },
    {
      id: `status-row-${i}`,
      component: "Row" as const,
      children: [`status-icon-${i}`, `status-${i}`],
      gap: 1,
      align: "center" as const,
    },
    {
      id: `status-icon-${i}`,
      component: "Icon" as const,
      name: emp.status === "Active" ? "check-circle" : "clock",
      size: 14,
      color: emp.status === "Active" ? "#16a34a" : "#d97706",
    },
    { id: `status-${i}`, component: "Text" as const, text: emp.status, variant: "caption" as const },
    { id: `salary-${i}`, component: "Text" as const, text: emp.salary, variant: "body" as const },
  ]);

  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "table-demo", catalogId: CATALOG_ID },
      },
    },
    {
      message: {
        version: "v0.9",
        updateDataModel: {
          surfaceId: "table-demo",
          path: "/filter",
          value: { search: "", department: "" },
        },
      },
    },
    {
      delay: 150,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "table-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["header-section", "filter-section", "divider-top", "table-header", "divider-mid", ...employees.map((_, i) => `row-${i}`), "divider-bot", "footer-section"],
              gap: 2,
            },
            {
              id: "header-section",
              component: "Row",
              children: ["table-title", "add-btn"],
              justify: "between",
              align: "center",
            },
            { id: "table-title", component: "Text", text: "Team Directory", variant: "h3" },
            {
              id: "add-btn",
              component: "Button",
              child: "add-btn-text",
              action: { event: { name: "add_employee" } },
            },
            { id: "add-btn-text", component: "Text", text: "Add Employee" },
            {
              id: "filter-section",
              component: "Row",
              children: ["search-field", "dept-filter"],
              gap: 2,
              align: "end",
            },
            {
              id: "search-field",
              component: "TextField",
              label: "Search",
              placeholder: "Filter by name...",
              value: { path: "/filter/search" },
            },
            {
              id: "dept-filter",
              component: "ChoicePicker",
              label: "Department",
              value: { path: "/filter/department" },
              options: [
                { label: "All", value: "all" },
                { label: "Platform", value: "platform" },
                { label: "Design", value: "design" },
                { label: "Product", value: "product" },
                { label: "Analytics", value: "analytics" },
              ],
            },
            { id: "divider-top", component: "Divider" },
            {
              id: "table-header",
              component: "Row",
              children: ["th-avatar", "th-name", "th-role", "th-dept", "th-status", "th-salary"],
              gap: 0,
              align: "center",
            },
            { id: "th-avatar", component: "Text", text: "", variant: "caption" },
            { id: "th-name", component: "Text", text: "NAME", variant: "caption" },
            { id: "th-role", component: "Text", text: "ROLE", variant: "caption" },
            { id: "th-dept", component: "Text", text: "DEPARTMENT", variant: "caption" },
            { id: "th-status", component: "Text", text: "STATUS", variant: "caption" },
            { id: "th-salary", component: "Text", text: "SALARY", variant: "caption" },
            { id: "divider-mid", component: "Divider" },
            ...employeeRows,
            { id: "divider-bot", component: "Divider" },
            {
              id: "footer-section",
              component: "Row",
              children: ["footer-count", "footer-total"],
              justify: "between",
              align: "center",
            },
            { id: "footer-count", component: "Text", text: `Showing ${employees.length} employees`, variant: "caption" },
            { id: "footer-total", component: "Text", text: "Total: $970,000", variant: "caption" },
          ],
        },
      },
    },
  ];

  return createA2UIStream(messages);
}
