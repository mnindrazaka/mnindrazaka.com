import type { LucideIcon } from "lucide-react";

export type SectionTagProps = {
	title: string;
	Icon: LucideIcon;
};

export function SectionTag({ title, Icon }: SectionTagProps) {
	return (
		<p className="text-yellow-500 text-md md:text-lg inline-flex items-center gap-2 border border-yellow-500 p-3 rounded-xl">
			<Icon /> {title}
		</p>
	);
}
