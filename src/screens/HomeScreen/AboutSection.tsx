import { User } from "lucide-react";
import { motion } from "motion/react";
import { SectionDescription } from "#/components/SectionDescription";
import { SectionTag } from "#/components/SectionTag";
import { SectionTitle } from "#/components/SectionTitle";

export function AboutSection() {
	return (
		<div className="flex justify-center bg-neutral-900 p-8 mt-20">
			<div className="flex flex-col sm:flex-row gap-12 container">
				<div className="flex-1 border border-gray-800 rounded-lg">
					<motion.img
						className="w-full rounded-lg"
						src="/profile.avif"
						alt=""
						initial={{ scale: 0.9, y: 12 }}
						whileInView={{ scale: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						viewport={{ once: true }}
					/>
				</div>
				<div className="flex-2 flex flex-col justify-center items-start gap-3">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						viewport={{ once: true }}
						className="mb-3"
					>
						<SectionTag title="About Me" Icon={User} />
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						viewport={{ once: true }}
					>
						<SectionTitle>Brief About Myself</SectionTitle>
					</motion.h1>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						className="max-w-xl"
						viewport={{ once: true }}
					>
						<SectionDescription>
							I've 5 years of experience in several startup company as Frontend
							Engineer. I enjoy building product that deliver intuitive user
							experiences, high performance, and reliability. Outside of
							engineering, I'm building a board game cafe and developing digital
							products to support its operations.
						</SectionDescription>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
