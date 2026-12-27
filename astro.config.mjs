// @ts-check
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import remarkGfm from "remark-gfm";
import rehypeClassifyLinks from "./src/lib/rehype-classify-links.mjs";
import remarkInjectMdxComponents from "./src/lib/remark-inject-mdx-components.mjs";

const siteUrl = "https://wiki.fubball.online";
const ogImageUrl = `${siteUrl}/og-image.png`;
const websiteJsonLd = JSON.stringify({
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: "Fubball Wiki",
	url: siteUrl,
	description:
		"Community maintained wiki for Fubball guides, season schedule, club lore, and observed match mechanics.",
	sameAs: [
		"https://fubball.online",
		"https://discord.gg/2SWh9KD3HU",
		"https://bsky.app/profile/fubball.online",
		"https://x.com/fubballonline",
		"https://www.reddit.com/r/fubballonline",
		"https://github.com/dec-land/fubball-wiki",
	],
});

export default defineConfig({
	site: "https://wiki.fubball.online",
	output: "static",
	vite: {
		plugins: [tailwindcss()],
	},
	markdown: {
		remarkPlugins: [remarkGfm, remarkInjectMdxComponents],
		rehypePlugins: [rehypeClassifyLinks],
	},
	integrations: [
		starlight({
			title: "Fubball Wiki",
			description:
				"Community maintained wiki for Fubball guides, season schedule, club lore, and observed match mechanics.",
			head: [
				{
					tag: "meta",
					attrs: { property: "og:image", content: ogImageUrl },
				},
				{
					tag: "meta",
					attrs: { property: "og:image:width", content: "1200" },
				},
				{
					tag: "meta",
					attrs: { property: "og:image:height", content: "630" },
				},
				{
					tag: "meta",
					attrs: {
						property: "og:image:alt",
						content:
							"Fubball Wiki — Community maintained guides, lore, and match mechanics",
					},
				},
				{
					tag: "meta",
					attrs: { name: "twitter:image", content: ogImageUrl },
				},
				{
					tag: "script",
					attrs: { type: "application/ld+json" },
					content: websiteJsonLd,
				},
			],
			customCss: ["./src/styles/fubball.css"],
			social: [
				{
					icon: "discord",
					label: "Discord",
					href: "https://discord.gg/2SWh9KD3HU",
				},
				{
					icon: "blueSky",
					label: "Bluesky",
					href: "https://bsky.app/profile/fubball.online",
				},
				{
					icon: "x.com",
					label: "X",
					href: "https://x.com/fubballonline",
				},
				{
					icon: "reddit",
					label: "Reddit",
					href: "https://www.reddit.com/r/fubballonline",
				},
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/dec-land/fubball-wiki",
				},
			],
			editLink: {
				baseUrl: "https://github.com/dec-land/fubball-wiki/edit/main/",
			},
			components: {
				SiteTitle: "./src/components/overrides/SiteTitle.astro",
				Footer: "./src/components/overrides/Footer.astro",
				ThemeProvider: "./src/components/overrides/ThemeProvider.astro",
				ThemeSelect: "./src/components/overrides/ThemeSelect.astro",
			},
			sidebar: [
				{
					label: "Getting Started",
					items: [
						{ label: "What is Fubball?", slug: "guides/getting-started" },
						{ label: "Choosing a Club", slug: "guides/choosing-a-team" },
						{ label: "Weekly Season Cycle", slug: "guides/season-cycle" },
						{ label: "Schedule", slug: "guides/schedule" },
						{
							label: "Following Your Club",
							slug: "guides/following-your-club",
						},
						{ label: "Playoffs", slug: "guides/playoffs" },
					],
				},
				{
					label: "Site Features",
					items: [
						{ label: "Pints", slug: "guides/pints" },
						{ label: "Betting", slug: "guides/betting" },
						{ label: "The Bar", slug: "guides/the-bar" },
						{ label: "The Back Room", slug: "guides/back-room" },
						{ label: "The A.G.M.", slug: "guides/the-agm" },
						{
							label: "The Ledger and the Strange Bits",
							slug: "guides/the-ledger",
						},
						{ label: "Big Dave's Briefing", slug: "guides/big-daves-briefing" },
						{ label: "The Chalkboard", slug: "guides/chalkboard" },
						{ label: "Achievements", slug: "guides/achievements" },
						{ label: "Fan Page & Settings", slug: "guides/fan-page" },
					],
				},
				{
					label: "Community & Support",
					items: [
						{ label: "Discord", slug: "guides/discord" },
						{ label: "Socials", slug: "guides/socials" },
						{ label: "Supporting Fubball", slug: "guides/supporting-fubball" },
						{ label: "How to Contribute", slug: "guides/contributing" },
					],
				},
			],
		}),
		sitemap(),
	],
});
