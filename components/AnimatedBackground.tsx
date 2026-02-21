import { cn } from "@/lib/utils";

interface Props {
  primaryColor?: string;
  secondaryColor?: string;
  tertiaryColor?: string;
  blur?: number;
  speed?: number;
  className?: string;
}

export default function AnimatedBackground({
  primaryColor = "#2563eb",
  secondaryColor = "#7c3aed",
  tertiaryColor = "#ec4899",
  blur = 120,
  speed = 12,
  className,
}: Props) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-black" />
      <div className="absolute -inset-[30%]">
        <div
          className="absolute inset-0 animate-mesh rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, " +
              primaryColor +
              " 0%, transparent 55%), radial-gradient(circle at 80% 30%, " +
              secondaryColor +
              " 0%, transparent 60%), radial-gradient(circle at 50% 80%, " +
              tertiaryColor +
              " 0%, transparent 55%)",
            filter: "blur(" + blur + "px)",
            animationDuration: speed + "s",
          }}
        />
      </div>
      <style jsx>{`
        .animate-mesh {
          animation: meshShift linear infinite;
        }
        @keyframes meshShift {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-8%, -4%, 0) scale(1.05);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
