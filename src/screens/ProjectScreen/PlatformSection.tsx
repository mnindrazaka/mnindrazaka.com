import { PlatformTag } from "#/components/PlatformTag";
import type { Project } from "#/data/project";

export type PlatformSectionProps = {
	platforms: Project["platforms"];
};

export function PlatformSection({ platforms }: PlatformSectionProps) {
	return (
		<div>
			<div className="max-w-lg flex flex-col gap-3">
				<h1 className="font-bold text-2xl md:text-3xl">Platforms</h1>
				<div className="border mb-5"></div>
			</div>

			<div className="flex flex-wrap gap-3">
				{platforms.map((platform) => (
					<PlatformTag key={platform} variant={platform} />
				))}
			</div>
		</div>
	);
}
