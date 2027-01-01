import Image from "next/image";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui";

type PhoneFrameProps = {
  size: "lg" | "sm";
  title: string;
  placeholder: string;
  image?: string | null;
  imageAlt?: string;
  className?: string;
};

export function PhoneFrame({
  size,
  title,
  placeholder,
  image,
  imageAlt,
  className,
}: PhoneFrameProps) {
  const hasImage = Boolean(image);

  return (
    <div
      className={cn(
        "box-border flex flex-col border border-line-strong bg-surface overflow-hidden",
        size === "lg" ? "h-[520px] w-[250px]" : "h-[360px] w-[180px]",
        !hasImage && "justify-between",
        !hasImage && (size === "lg" ? "p-4" : "p-3"),
        className,
      )}
    >
      {hasImage ? (
        <div className="relative h-full w-full">
          <Image
            src={image!}
            alt={imageAlt ?? ""}
            fill
            className="object-cover"
            sizes={size === "lg" ? "250px" : "180px"}
          />
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <Label tone="muted">{title}</Label>
            {size === "lg" ? (
              <span aria-hidden className="type-label text-ink-muted">
                •••
              </span>
            ) : null}
          </div>
          <Label tone="faint" className="text-center">
            {placeholder}
          </Label>
        </>
      )}
    </div>
  );
}