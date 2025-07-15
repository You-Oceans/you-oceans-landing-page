import { ReactElement } from "react";

interface IconProps {
    text: string;
    content: string;
    children: ReactElement;
  }
  
export default function Icon({ text, content, children }: IconProps): ReactElement {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border-[1px] border-white/25 bg-black/25 p-8">
        <div
          className="overflow-hidden rounded-full border-2 border-white/25 bg-black/25 p-2"
          style={{ backdropFilter: "blur(2px)" }}
        >
          {children}
        </div>
        <span className="text-center text-base font-bold leading-6">{text}</span>
        <p className="text-center text-sm font-extralight">{content}</p>
      </div>
    );
  }
  