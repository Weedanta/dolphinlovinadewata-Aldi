import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";

/** One titled panel of a form. The title is a real heading so the page can be navigated by it. */
export function FormSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <Surface tone="paper" padding="md" className="shadow-float">
      <Stack gap="md">
        <Stack gap="xs">
          <h2 className="font-display text-[1.3rem] leading-tight">{title}</h2>
          {hint ? <p className="max-w-xl text-[14px] leading-relaxed text-ink-soft">{hint}</p> : null}
        </Stack>
        {children}
      </Stack>
    </Surface>
  );
}
