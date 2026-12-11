import Image from "next/image";
import Window from "./Window";
import shot from "../../../public/projects/framerag.jpg";

/** Vraie capture de l'interface FrameRAG déployée (Streamlit), prise le 11/12/2026. */
export default function FrameRagCapture() {
  return (
    <Window title="framerag-frontend.onrender.com" kind="capture">
      <Image
        src={shot}
        alt="Interface FrameRAG : choix du mode de requête et frameworks indexés (LangChain 12 167 chunks, LlamaIndex 575, Haystack 754)"
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-auto w-full"
        placeholder="blur"
      />
    </Window>
  );
}
