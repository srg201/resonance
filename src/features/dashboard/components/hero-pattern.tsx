import { WavyBackground } from "@/components/ui/wavy-background";


export function HeroPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        
    <WavyBackground
      className="hidden"
      waveWidth={60}
      blur={3}
      speed="slow"
      waveOpacity={0.1}
      waveYOffset={250}
      containerClassName="h-full"
      />
      </div>
  );
}