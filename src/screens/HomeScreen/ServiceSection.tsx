import { AppWindow, Code, CpuAi, Laptop, Rocket } from "lucide-react";
import { motion } from "motion/react";
import { SectionDescription } from "#/components/SectionDescription";
import { SectionTag } from "#/components/SectionTag";
import { SectionTitle } from "#/components/SectionTitle";
import {
	Item,
	ItemContent,
	ItemDescription,
	ItemTitle,
} from "#/components/ui/item";

const services = [
	{
		title: "Product Development",
		description:
			"Building production-ready applications from idea to deployment",
		icon: <Code />,
	},
	{
		title: "Built Design System",
		description: "Creating reusable components and scalable UI foundations",
		icon: <AppWindow />,
	},
	{
		title: "Web Performance Optimization",
		description: "Making web applications faster and efficient",
		icon: <Rocket />,
	},
	{
		title: "Built AI Feature",
		description: "Bringing intelligent capabilities into digital products",
		icon: <CpuAi />,
	},
];

export function ServiceSection() {
	return (
		<div className="flex justify-center mt-20 bg-neutral-900 py-10">
			<div className="flex flex-col p-8 gap-12 container">
				<div className="flex flex-1 flex-col justify-center gap-3">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						viewport={{ once: true }}
						className="mb-3"
					>
						<SectionTag title="Services" Icon={Laptop} />
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						viewport={{ once: true }}
					>
						<SectionTitle>What I Do</SectionTitle>
					</motion.h1>
					<motion.div
						className="max-w-xl"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						viewport={{ once: true }}
					>
						<SectionDescription>
							I help turn ideas into functional, scalable, and delightful
							digital experiences.
						</SectionDescription>
					</motion.div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
					{services.map(({ title, description, icon }) => (
						<Item
							variant="outline"
							className="p-8 flex-1 h-full flex flex-col items-start border-neutral-800 bg-neutral-800"
							key={title}
						>
							<ItemContent>
								{icon}
								<ItemTitle className="text-2xl">{title}</ItemTitle>
								<ItemDescription className="text-lg">
									{description}
								</ItemDescription>
							</ItemContent>
						</Item>
					))}
				</div>
			</div>
		</div>
	);
}
