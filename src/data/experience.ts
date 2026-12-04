import type { TechTagProps } from "#/components/TechTag";

export type Experience = {
	id: number;
	start: number;
	end?: number;
	role: string;
	company: {
		name: string;
		websiteUrl: string;
		logoUrl: string;
	};
	description: string;
	techStacks: TechTagProps["variant"][];
};

const experiences: Experience[] = [
	{
		id: 1,
		start: 2024,
		end: 2026,
		role: "Fullstack Engineer",
		company: {
			name: "Gatherloop",
			websiteUrl: "https://gatherloop.github.io/",
			logoUrl: "/experiences/logo-gatherloop.avif",
		},
		description:
			"Built several software solution for board game cafe operational like POS, table ordering, inventory system, and play time tracker",
		techStacks: ["nextjs", "react", "typescript", "golang", "storybook"],
	},
	{
		id: 2,
		start: 2025,
		end: 2026,
		role: "Fullstack Engineer",
		company: {
			name: "ADPList",
			websiteUrl: "https://adplist.org/",
			logoUrl: "/experiences/logo-adplist.avif",
		},
		description:
			"Developed ADPList mentoring platform across frontend and backend. Migrated backend services from Django on EC2 to Node.js serverless functions.",
		techStacks: ["nextjs", "react", "typescript", "nodejs", "aws", "storybook"],
	},
	{
		id: 2,
		start: 2023,
		end: 2024,
		role: "Lead Frontend Engineer",
		company: {
			name: "KarirLab",
			websiteUrl: "https://www.linkedin.com/company/karirlab/about/",
			logoUrl: "/experiences/logo-karirlab.avif",
		},
		description:
			"Led a frontend team building recruitment products, including resume builder, job application tracking, candidate filtering, and payment subscriptions. Contributed to technical planning, architecture decisions, and cross-team delivery",
		techStacks: ["nextjs", "react", "typescript", "nodejs"],
	},
	{
		id: 3,
		start: 2021,
		end: 2023,
		role: "Frontend Engineer",
		company: {
			name: "Ruangguru",
			websiteUrl: "https://www.ruangguru.com/",
			logoUrl: "/experiences/logo-ruangguru.avif",
		},
		description:
			"Developed Skill Academy, an online course platform, optimizing web performance and SEO. Built a cross-platform design system enabling code sharing between web and mobile applications",
		techStacks: ["nextjs", "react", "typescript", "nodejs", "reasonMl"],
	},
	{
		id: 4,
		start: 2020,
		role: "Frontend Engineer",
		company: {
			name: "Feedloop",
			websiteUrl: "https://feedloop.ai/",
			logoUrl: "/experiences/logo-feedloop.avif",
		},
		description:
			"Built Kanvas, a no-code platform for creating microsites. Developed a drag-and-drop visual editor using HTML Canvas, enabling users to create campaigns without engineering assistance",
		techStacks: ["react", "typescript", "nodejs"],
	},
	{
		id: 5,
		start: 2019,
		role: "Intern Frontend Engineer",
		company: {
			name: "Kata.ai",
			websiteUrl: "https://kata.ai",
			logoUrl: "/experiences/logo-kata.avif",
		},
		description:
			"Contributed to the development of Kata.ai Natural Language Studio, a robust and scalable platform for creating and managing natural language processing workflows",
		techStacks: ["react", "typescript", "nodejs"],
	},
];

export const getExperiences = () => Promise.resolve(experiences);
