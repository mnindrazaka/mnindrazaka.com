type SectionDescriptionProps = {
	children: React.ReactNode;
};

export function SectionDescription({ children }: SectionDescriptionProps) {
	return <p className="text-lg md:text-2xl text-neutral-300 ">{children}</p>;
}
