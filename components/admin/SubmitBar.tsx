import { Cluster } from "@/components/atoms/Cluster";

/**
 * The bar the save button lives in. It sticks to the foot of the screen so on a
 * phone, where a form is long, the save button is never a long scroll away
 * from the field that was just changed.
 */
export function SubmitBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-10 border-t-2 border-line bg-foam px-4 py-4 sm:-mx-8 sm:px-8">
      <Cluster gap="sm" justify="between">
        {children}
      </Cluster>
    </div>
  );
}
