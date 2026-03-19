import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const authMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "auth-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "auth-demo",
        path: "/auth",
        value: {
          loginEmail: "",
          loginPassword: "",
          signupName: "",
          signupEmail: "",
          signupPassword: "",
          signupConfirmPassword: "",
        },
      },
    },
  },
  {
    delay: 200,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "auth-demo",
        components: [
          {
            id: "root",
            component: "Card",
            child: "auth-header-col",
            subtitle: "Log in or create a new account",
          },
          {
            id: "auth-header-col",
            component: "Column",
            children: ["auth-header-row", "auth-tabs"],
            gap: 4,
          },
          {
            id: "auth-header-row",
            component: "Row",
            children: ["auth-header-icon", "auth-header-text"],
            gap: 2,
          },
          { id: "auth-header-icon", component: "Icon", name: "log-in", size: 20, color: "#2563eb" },
          { id: "auth-header-text", component: "Text", text: "Welcome", variant: "h4" },
          {
            id: "auth-tabs",
            component: "Tabs",
            defaultTab: 0,
            tabs: [
              { label: "Log In", child: "login-content" },
              { label: "Sign Up", child: "signup-content" },
            ],
          },
          // Login tab
          {
            id: "login-content",
            component: "Column",
            children: ["login-email", "login-password", "login-divider", "login-btn", "login-or-text", "login-social-row"],
            gap: 4,
          },
          {
            id: "login-email",
            component: "TextField",
            label: "Email",
            placeholder: "you@example.com",
            value: { path: "/auth/loginEmail" },
            variant: "email",
          },
          {
            id: "login-password",
            component: "TextField",
            label: "Password",
            placeholder: "Enter your password",
            value: { path: "/auth/loginPassword" },
            variant: "password",
          },
          { id: "login-divider", component: "Divider" },
          {
            id: "login-btn",
            component: "Button",
            child: "login-btn-text",
            action: {
              event: {
                name: "login",
                context: {
                  email: { path: "/auth/loginEmail" },
                  password: { path: "/auth/loginPassword" },
                },
              },
            },
          },
          { id: "login-btn-text", component: "Text", text: "Log In" },
          { id: "login-or-text", component: "Text", text: "Or continue with", variant: "caption" },
          {
            id: "login-social-row",
            component: "Row",
            children: ["login-google", "login-github"],
            gap: 2,
          },
          { id: "login-google", component: "Text", text: "Google", variant: "caption" },
          { id: "login-github", component: "Text", text: "GitHub", variant: "caption" },
          // Signup tab
          {
            id: "signup-content",
            component: "Column",
            children: ["signup-name", "signup-email", "signup-password", "signup-confirm-password", "signup-divider", "signup-btn"],
            gap: 4,
          },
          {
            id: "signup-name",
            component: "TextField",
            label: "Full Name",
            placeholder: "Enter your name",
            value: { path: "/auth/signupName" },
          },
          {
            id: "signup-email",
            component: "TextField",
            label: "Email",
            placeholder: "you@example.com",
            value: { path: "/auth/signupEmail" },
            variant: "email",
          },
          {
            id: "signup-password",
            component: "TextField",
            label: "Password",
            placeholder: "Create a password",
            value: { path: "/auth/signupPassword" },
            variant: "password",
          },
          {
            id: "signup-confirm-password",
            component: "TextField",
            label: "Confirm Password",
            placeholder: "Confirm your password",
            value: { path: "/auth/signupConfirmPassword" },
            variant: "password",
          },
          { id: "signup-divider", component: "Divider" },
          {
            id: "signup-btn",
            component: "Button",
            child: "signup-btn-text",
            action: {
              event: {
                name: "signup",
                context: {
                  name: { path: "/auth/signupName" },
                  email: { path: "/auth/signupEmail" },
                  password: { path: "/auth/signupPassword" },
                  confirmPassword: { path: "/auth/signupConfirmPassword" },
                },
              },
            },
          },
          { id: "signup-btn-text", component: "Text", text: "Sign Up" },
        ],
      },
    },
  },
];

export async function GET() {
  return createA2UIStream(authMessages);
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "login") {
    const email = (event.context?.email as string) || "there";
    const successMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "auth-demo",
            components: [
              {
                id: "root",
                component: "Card",
                child: "success-layout",
                title: "Welcome Back!",
                subtitle: "You are now logged in",
              },
              {
                id: "success-layout",
                component: "Column",
                children: ["success-text", "success-detail"],
                gap: 3,
              },
              {
                id: "success-text",
                component: "Text",
                text: `Successfully logged in as ${email}.`,
                variant: "body",
              },
              {
                id: "success-detail",
                component: "Text",
                text: "You have been authenticated successfully.",
                variant: "caption",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(successMessages);
  }

  if (event.name === "signup") {
    const name = (event.context?.name as string) || "there";
    const email = (event.context?.email as string) || "";
    const successMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "auth-demo",
            components: [
              {
                id: "root",
                component: "Card",
                child: "success-layout",
                title: "Account Created!",
                subtitle: "Welcome to the platform",
              },
              {
                id: "success-layout",
                component: "Column",
                children: ["success-text", "success-detail"],
                gap: 3,
              },
              {
                id: "success-text",
                component: "Text",
                text: `Welcome, ${name}! Your account has been created.`,
                variant: "body",
              },
              {
                id: "success-detail",
                component: "Text",
                text: email ? `A confirmation has been sent to ${email}.` : "You can now log in.",
                variant: "caption",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(successMessages);
  }

  return new Response("OK");
}
