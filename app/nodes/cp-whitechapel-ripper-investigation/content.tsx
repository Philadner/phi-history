import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Ripper Investigation",
  hook: "The Ripper investigation was large and energetic, but Whitechapel's conditions and limited technology made success unlikely.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "H Division questioned more than 2,000 people and carried out house-to-house searches.",
          "Police searched lodging houses and questioned butchers, slaughtermen and other knife users.",
          "Witness evidence, press rumours and police boundaries made the investigation harder.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Searching the area</p>
        <p>Police visited houses, businesses and lodging houses near murder sites to ask questions and look for suspicious behaviour.</p>
        <p>Lodging houses mattered because poor people moved constantly and many residents had no fixed address.</p>
        <p>Butchers, slaughtermen and people with knife skills were questioned because the wounds suggested cutting or anatomical knowledge.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Witnesses and evidence</p>
        <p>Without fingerprints, DNA or CCTV, witness statements were central.</p>
        <p>That was a weakness because witnesses could be drunk, frightened, mistaken, or influenced by newspaper rewards and attention.</p>
        <p>Matthew Packer&apos;s changing story about Elizabeth Stride is a good example of evidence that sounded useful but became unreliable.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Coordination problems</p>
        <p>Police used posters, flyers and newspapers to request information, which widened the search but also fed rumours.</p>
        <p>The double event showed the problem of force boundaries: Stride was in Metropolitan Police territory, while Eddowes was killed in the City of London Police area.</p>
        <p>Warren&apos;s correspondence with City Police officials shows that coordination between forces was a real concern.</p>
      </div>

      <NodeRevisionPrompt>
        What did the police do to catch the Ripper, and why did those methods fail?
      </NodeRevisionPrompt>
    </>
  );
}
