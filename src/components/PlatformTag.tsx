import { Globe, Smartphone } from "lucide-react";

const tagMaps = {
	web: { label: "Web", Icon: Globe },
	mobile: { label: "Mobile", Icon: Smartphone },
};

type PlatformTagVariant = keyof typeof tagMaps;

export type PlatformTagProps = {
	variant: PlatformTagVariant;
};

export function PlatformTag({ variant }: PlatformTagProps) {
	const { label, Icon } = tagMaps[variant];
	return (
		<p className="flex items-center p-2 gap-2 bg-neutral-800 rounded-lg text-neutral-300">
			<Icon size={24} />
			<span>{label}</span>
		</p>
	);
}
