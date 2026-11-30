import {
	_React,
	Aws,
	Go,
	NextjsIcon,
	NodejsIcon,
	ReasonmlIcon,
	StorybookIcon,
	TypescriptIconRound,
} from "@dev.icons/react";

const tagMaps = {
	nextjs: { label: "Next.js", Icon: NextjsIcon },
	react: { label: "React.js", Icon: _React },
	reactNative: { label: "React Native", Icon: _React },
	reasonMl: { label: "Reasonml", Icon: ReasonmlIcon },
	typescript: { label: "Typescript", Icon: TypescriptIconRound },
	nodejs: { label: "Node.js", Icon: NodejsIcon },
	aws: { label: "AWS", Icon: Aws },
	storybook: { label: "Storybook", Icon: StorybookIcon },
	golang: { label: "Golang", Icon: Go },
};

type TechTagVariant = keyof typeof tagMaps;

export type TechTagProps = {
	variant: TechTagVariant;
};

export function TechTag({ variant }: TechTagProps) {
	const { label, Icon } = tagMaps[variant];
	return (
		<p className="flex items-center p-2 gap-2 bg-neutral-800 rounded-lg text-neutral-300">
			<Icon size={24} />
			<span>{label}</span>
		</p>
	);
}
