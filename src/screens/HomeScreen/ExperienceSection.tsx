import { BriefcaseBusiness } from "lucide-react";
import { motion } from "motion/react";
import { SectionDescription } from "#/components/SectionDescription";
import { SectionTag } from "#/components/SectionTag";
import { SectionTitle } from "#/components/SectionTitle";
import { TechTag } from "#/components/TechTag";
import type { Experience } from "#/data/experience";

export type ExperienceSectionProps = {
	experiences: Experience[];
};

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
	return (
		<div className="flex justify-center mt-20 p-6">
			<div className="flex flex-col sm:flex-row gap-12 container">
				<div className="flex flex-col gap-10">
					<div className="flex flex-col justify-center items-start gap-3">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: "easeOut" }}
							viewport={{ once: true }}
							className="mb-3"
						>
							<SectionTag title="Experiences" Icon={BriefcaseBusiness} />
						</motion.div>

						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: "easeOut" }}
							viewport={{ once: true }}
						>
							<SectionTitle>My Work Experiences</SectionTitle>
						</motion.h1>
						<motion.div
							className="max-w-xl"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: "easeOut" }}
							viewport={{ once: true }}
						>
							<SectionDescription>
								My journey from crafting user interfaces to tackling
								performance, cross-platform development, team leadership, and
								fullstack development
							</SectionDescription>
						</motion.div>
					</div>

					<div className="relative flex flex-col gap-5">
						<div className="absolute border top-10 bottom-10 left-[7px] md:left-[181px] -z-1"></div>
						{experiences.map((experience) => (
							<div key={experience.id}>
								<div className="flex flex-col md:flex-row gap-10">
									<div className="flex flex-row md:flex-row-reverse gap-6">
										<motion.div
											initial={{ opacity: 0, y: 20 }}
											whileInView={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.4, ease: "easeOut" }}
											viewport={{ once: true }}
											className="bg-yellow-500 p-2 rounded-full h-1 w-1 mt-10"
										></motion.div>

										<div className="min-w-[150px] mt-10">
											<motion.p
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.4, ease: "easeOut" }}
												className="text-neutral-300 bg-neutral-800 p-3 inline rounded-2xl"
												viewport={{ once: true }}
											>
												{experience.start}{" "}
												{experience.end ? `- ${experience.end}` : null}
											</motion.p>
										</div>
									</div>

									<div className="flex flex-col flex-1 xl:flex-row bg-neutral-900 p-8 rounded-xl gap-8 ml-10">
										<div className="bg-neutral-100 w-20 h-20 rounded-xl p-3 flex items-center">
											<img
												src={experience.company.logoUrl}
												alt={`${experience.company.name} Logo`}
											/>
										</div>
										<div className="flex flex-col">
											<motion.h1
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.4, ease: "easeOut" }}
												className="text-3xl font-bold mb-2"
												viewport={{ once: true }}
											>
												{experience.role}
											</motion.h1>
											<motion.a
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.4, ease: "easeOut" }}
												href={experience.company.websiteUrl}
												className="text-yellow-500 text-xl"
												viewport={{ once: true }}
											>
												{experience.company.name}
											</motion.a>
											<motion.p
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.4, ease: "easeOut" }}
												className="mt-3 text-lg md:text-xl text-neutral-300 max-w-2xl"
												viewport={{ once: true }}
											>
												{experience.description}
											</motion.p>
										</div>
										<div className="flex flex-wrap items-start justify-start gap-2 border-0 xl:border-l pl-0 xl:pl-5 border-neutral-800 w-auto xl:w-xs">
											{experience.techStacks.map((techStack) => (
												<motion.div
													key={techStack}
													initial={{ opacity: 0, y: 20 }}
													whileInView={{ opacity: 1, y: 0 }}
													transition={{ duration: 0.4, ease: "easeOut" }}
													viewport={{ once: true }}
												>
													<TechTag variant={techStack} />
												</motion.div>
											))}
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
