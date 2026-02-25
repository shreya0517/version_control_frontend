import React, { useEffect } from "react";
import {useNavigate, useRoutes} from 'react-router-dom'

// Pages List
import Dashboard from "./components/dashboard/Dashboard";
import Overview from "./components/overview/Overview";
import Repositories from "./components/repository/Repositories";
import Projects from "./components/projects/Projects";
import Packages from "./components/packages/Packages";
import Stars from "./components/stars/Stars";
import Profile from "./components/user/Profile";
import EditProfile from "./components/user/EditProfile";
import Achievements from "./components/user/Achievements";
import Followers from "./components/user/Followers";
import Following from "./components/user/Following";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Signout from "./components/auth/Signout";
import CreateRepository from "./components/repository/CreateRepository";
import StarredRepositories from "./components/repository/StarredRepositories";
import RepositoryLanding from "./components/repository/RepositoryLanding";
import RepositorySettings from "./components/repository/RepositorySettings";
import SectionPage from "./components/navigation/SectionPage";
import Notifications from "./components/notifications/Notifications";

// Auth Context
import { useAuth } from "./authContext";

const ProjectRoutes = ()=>{
    const {currentUser, setCurrentUser} = useAuth();
    const navigate = useNavigate();

    useEffect(()=>{
        const userIdFromStorage = localStorage.getItem("userId");

        if(userIdFromStorage && !currentUser){
            setCurrentUser(userIdFromStorage);
        }

        if(!userIdFromStorage && !["/auth", "/signup"].includes(window.location.pathname))
        {
            navigate("/auth");
        }

        if(userIdFromStorage && window.location.pathname=='/auth'){
            navigate("/");
        }
    }, [currentUser, navigate, setCurrentUser]);

    let element = useRoutes([
        {
            path:"/",
            element:<Overview/>
         },
        {
            path:"/dashboard",
            element:<Dashboard/>
        },
        {
            path:"/overview",
            element:<Overview/>
        },
        {
            path:"/home",
            element:<Overview/>
        },
        {
            path:"/repositories",
            element:<Repositories/>
        },
        {
            path:"/issues",
            element:(
                <SectionPage
                    title="Issues"
                    description="Plan, track, and discuss work across repositories."
                    primaryAction="New issue"
                    secondaryAction="Labels"
                    items={[
                        { title: "Fix authentication edge cases", subtitle: "Opened in backend-api", tag: "Bug" },
                        { title: "Design sidebar states", subtitle: "Opened in github-clone-ui", tag: "Enhancement" },
                        { title: "Polish profile image uploads", subtitle: "Opened in account-settings", tag: "Feature" },
                    ]}
                />
            )
        },
        {
            path:"/pull-requests",
            element:(
                <SectionPage
                    title="Pull requests"
                    description="Review and merge code changes across branches."
                    primaryAction="New pull request"
                    secondaryAction="Review queue"
                    items={[
                        { title: "feat: add sidebar navigation", subtitle: "github-clone-ui #42", tag: "Ready" },
                        { title: "fix: handle expired JWT gracefully", subtitle: "backend-api #105", tag: "Review" },
                        { title: "chore: standardize route naming", subtitle: "monorepo #88", tag: "Draft" },
                    ]}
                />
            )
        },
        {
            path:"/projects",
            element:<Projects/>
        },
        {
            path:"/packages",
            element:<Packages/>
        },
        {
            path:"/stars",
            element:<Stars/>
        },
        {
            path:"/discussions",
            element:(
                <SectionPage
                    title="Discussions"
                    description="Ask questions, share ideas, and collaborate with your community."
                    primaryAction="New discussion"
                    secondaryAction="Categories"
                    items={[
                        { title: "Best setup for contribution graph data", subtitle: "Ideas category", tag: "Open" },
                        { title: "Roadmap for Q2 GitHub clone features", subtitle: "Announcements", tag: "Pinned" },
                        { title: "How to structure repo templates", subtitle: "General", tag: "New" },
                    ]}
                />
            )
        },
        {
            path:"/codespaces",
            element:(
                <SectionPage
                    title="Codespaces"
                    description="Create cloud development environments and start coding instantly."
                    primaryAction="Create codespace"
                    secondaryAction="Templates"
                    items={[
                        { title: "github-clone-ui", subtitle: "Last active 2h ago", tag: "Running" },
                        { title: "backend-api", subtitle: "Stopped yesterday", tag: "Stopped" },
                        { title: "experiments", subtitle: "Template ready", tag: "Template" },
                    ]}
                />
            )
        },
        {
            path:"/copilot",
            element:(
                <SectionPage
                    title="Copilot"
                    description="Use AI-powered coding assistance across your repositories."
                    primaryAction="Start chat"
                    secondaryAction="Settings"
                    items={[
                        { title: "Refactor auth middleware", subtitle: "Suggested edits available", tag: "Assist" },
                        { title: "Generate issue triage workflow", subtitle: "Prompt library", tag: "Template" },
                        { title: "Explain repository permissions", subtitle: "Knowledge base", tag: "Docs" },
                    ]}
                />
            )
        },
        {
            path:"/explore",
            element:(
                <SectionPage
                    title="Explore"
                    description="Discover trending repositories and developer communities."
                    primaryAction="Trending"
                    secondaryAction="Topics"
                    items={[
                        { title: "openai/openai-cookbook", subtitle: "AI developer examples", tag: "Popular" },
                        { title: "vercel/next.js", subtitle: "React framework", tag: "Framework" },
                        { title: "tailwindlabs/tailwindcss", subtitle: "Utility-first CSS", tag: "Design" },
                    ]}
                />
            )
        },
        {
            path:"/marketplace",
            element:(
                <SectionPage
                    title="Marketplace"
                    description="Find tools and integrations for your development workflow."
                    primaryAction="Browse apps"
                    secondaryAction="Manage installs"
                    items={[
                        { title: "CodeQL security scanning", subtitle: "GitHub Advanced Security", tag: "Security" },
                        { title: "Linear for GitHub", subtitle: "Issue sync integration", tag: "Productivity" },
                        { title: "Snyk vulnerability monitor", subtitle: "Dependency scanning", tag: "DevSecOps" },
                    ]}
                />
            )
        },
        {
            path:"/mcp-registry",
            element:(
                <SectionPage
                    title="MCP Registry"
                    description="Browse Model Context Protocol servers and integrations."
                    primaryAction="Browse servers"
                    secondaryAction="Submit server"
                    items={[
                        { title: "Filesystem MCP", subtitle: "Read/write workspace files", tag: "Installed" },
                        { title: "Database MCP", subtitle: "Run schema-aware SQL tasks", tag: "Verified" },
                        { title: "Docs MCP", subtitle: "Documentation retrieval and search", tag: "Featured" },
                    ]}
                />
            )
        },
        {
            path:"/notifications",
            element:<Notifications/>
        },
        {
            path:"/gists",
            element:(
                <SectionPage
                    title="Gists"
                    description="Share snippets and notes with private or public gists."
                    primaryAction="New gist"
                    secondaryAction="Starred gists"
                    items={[
                        { title: "deploy.sh", subtitle: "Last updated 2 days ago", tag: "Public" },
                        { title: "auth-debug-notes", subtitle: "Last updated yesterday", tag: "Secret" },
                        { title: "theme-token-map", subtitle: "Last updated last week", tag: "Public" },
                    ]}
                />
            )
        },
        {
            path:"/organizations",
            element:(
                <SectionPage
                    title="Organizations"
                    description="Manage organization memberships, teams, and repositories."
                    primaryAction="New organization"
                    secondaryAction="Teams"
                    items={[
                        { title: "frontend-labs", subtitle: "Owner access", tag: "Active" },
                        { title: "backend-core", subtitle: "Member access", tag: "Active" },
                        { title: "design-systems", subtitle: "Pending invite", tag: "Pending" },
                    ]}
                />
            )
        },
        {
            path:"/enterprises",
            element:(
                <SectionPage
                    title="Enterprises"
                    description="Review enterprise accounts and governance settings."
                    primaryAction="Create enterprise"
                    secondaryAction="Billing"
                    items={[
                        { title: "Acme Enterprise Cloud", subtitle: "Managed users enabled", tag: "Cloud" },
                        { title: "Acme Enterprise Server", subtitle: "Version 3.13", tag: "Server" },
                    ]}
                />
            )
        },
        {
            path:"/sponsors",
            element:(
                <SectionPage
                    title="Sponsors"
                    description="Support developers and maintainers in open source."
                    primaryAction="Explore sponsors"
                    secondaryAction="Your sponsorships"
                    items={[
                        { title: "open-source-tools", subtitle: "Monthly contribution active", tag: "Active" },
                        { title: "ui-foundation", subtitle: "One-time contribution", tag: "Completed" },
                    ]}
                />
            )
        },
        {
            path:"/settings",
            element:(
                <SectionPage
                    title="Settings"
                    description="Update account preferences, security, and notifications."
                    primaryAction="Edit profile"
                    secondaryAction="Security"
                    items={[
                        { title: "Account", subtitle: "Profile and account details", tag: "General" },
                        { title: "Password and authentication", subtitle: "2FA and sessions", tag: "Security" },
                        { title: "Notifications", subtitle: "Email and web preferences", tag: "Preferences" },
                    ]}
                />
            )
        },
        {
            path:"/copilot-settings",
            element:(
                <SectionPage
                    title="Copilot settings"
                    description="Configure Copilot behavior and editor integrations."
                    primaryAction="Save changes"
                    secondaryAction="Policy"
                    items={[
                        { title: "Code completions", subtitle: "Enabled for all repositories", tag: "On" },
                        { title: "Chat access", subtitle: "Enabled in IDE and web", tag: "On" },
                        { title: "Telemetry", subtitle: "Product improvement settings", tag: "Review" },
                    ]}
                />
            )
        },
        {
            path:"/feature-preview",
            element:(
                <SectionPage
                    title="Feature preview"
                    description="Try upcoming platform features before general release."
                    primaryAction="Enable preview"
                    secondaryAction="Feedback"
                    items={[
                        { title: "New pull request timeline", subtitle: "Early access", tag: "Preview" },
                        { title: "Project insights beta", subtitle: "Limited rollout", tag: "Preview" },
                        { title: "Code search shortcuts", subtitle: "Experimental", tag: "Beta" },
                    ]}
                />
            )
        },
        {
            path:"/appearance",
            element:(
                <SectionPage
                    title="Appearance"
                    description="Customize your theme, density, and display preferences."
                    primaryAction="Save theme"
                    secondaryAction="Reset"
                    items={[
                        { title: "Theme", subtitle: "Dark default selected", tag: "Active" },
                        { title: "Font size", subtitle: "Compact UI scale", tag: "Custom" },
                        { title: "Contrast", subtitle: "Standard contrast mode", tag: "Default" },
                    ]}
                />
            )
        },
        {
            path:"/accessibility",
            element:(
                <SectionPage
                    title="Accessibility"
                    description="Manage accessibility preferences for navigation and readability."
                    primaryAction="Save preferences"
                    secondaryAction="Learn more"
                    items={[
                        { title: "Reduced motion", subtitle: "Animation minimization", tag: "Off" },
                        { title: "Keyboard shortcuts", subtitle: "Shortcut hints enabled", tag: "On" },
                        { title: "Screen reader labels", subtitle: "Extended labels", tag: "On" },
                    ]}
                />
            )
        },
        {
            path:"/try-enterprise",
            element:(
                <SectionPage
                    title="Try Enterprise"
                    description="Start a trial of GitHub Enterprise features."
                    primaryAction="Start free trial"
                    secondaryAction="Compare plans"
                    items={[
                        { title: "Advanced security", subtitle: "Code scanning and secret scanning", tag: "Included" },
                        { title: "SAML SSO", subtitle: "Enterprise identity integration", tag: "Included" },
                        { title: "Audit log streaming", subtitle: "Real-time compliance events", tag: "Included" },
                    ]}
                />
            )
        },
        {
            path:"/auth",
            element:<Login/>
        },
        {
            path:"/signout",
            element:<Signout/>
        },
        {
            path:"/signup",
            element:<Signup/>
        },
        {
            path:"/profile",
            element:<Profile/>
        },
        {
            path:"/edit-profile",
            element:<EditProfile/>
        },
        {
            path:"/achievements",
            element:<Achievements/>
        },
        {
            path:"/followers",
            element:<Followers/>
        },
        {
            path:"/following",
            element:<Following/>
        },
        {
            path:"/create",
            element:<CreateRepository/>
        },
        {
            path:"/starred",
            element:<StarredRepositories/>
        },
        {
            path:"/repositories/:repoId",
            element:<RepositoryLanding/>
        },
        {
            path:"/repositories/:repoId/settings",
            element:<RepositorySettings/>
        }
    ]);

    return element;
}

export default ProjectRoutes;
