import { HexagonBackground } from '@/components/HexagonBackground';
import TextType from '@/components/TextType';

export default function HexagonMainBackground() {
  return (
    <div className="relative flex items-center justify-center min-h-screen">
      <HexagonBackground className="absolute inset-0 -z-10" />
      <TextType
        text={["Hi I'm Conor!", "Welcome to my portfolio."]}
        textColors={["black"]}
        typingSpeed={55}
        pauseDuration={2500}
        showCursor={true}
        cursorCharacter="|"
        className="text-black text-6xl md:text-8xl font-bold text-center"
      />
    </div>
  );
}
