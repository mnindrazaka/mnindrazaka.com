import { Inbox, Mail } from "lucide-react";
import { motion } from "motion/react";
import { LinkedinIcon } from "#/components/icons/lucide-linkedin";
import { SectionDescription } from "#/components/SectionDescription";
import { SectionTag } from "#/components/SectionTag";
import { SectionTitle } from "#/components/SectionTitle";
import { Button } from "#/components/ui/button";

export function ContactSection() {
	return (
		<div className="flex mt-20 p-8 bg-neutral-900" id="contact">
			<div className="flex flex-col gap-5 border-indigo-500 py-20 container mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: "easeOut" }}
					viewport={{ once: true }}
				>
					<SectionTag title="Contact" Icon={Inbox} />
				</motion.div>
				<SectionTitle>Open to New Opportunities</SectionTitle>
				<div className="max-w-3xl">
					<SectionDescription>
						I'm always interested in connecting with people building great
						products. If you have an opportunity or think we'd be a good fit,
						let's talk!
					</SectionDescription>
				</div>
				<div className="flex flex-col sm:flex-row gap-5 mt-5">
					<Button asChild>
						<a href="mailto:mnindrazaka@gmail.com">
							<Mail />
							mnindrazaka@gmail.com
						</a>
					</Button>

					<Button asChild>
						<a href="https://www.linkedin.com/in/mnindrazaka/">
							<LinkedinIcon />
							mnindrazaka
						</a>
					</Button>
				</div>
			</div>
		</div>
	);
}
