import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Thief Takers",
  hook: "Thief takers filled the gap left by weak policing, but rewards made the system easy to corrupt.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Thief takers were private individuals paid to catch criminals or recover stolen goods.",
          "They became useful because watchmen and constables did not provide a professional detective service.",
          "The reward system encouraged corruption, false accusations, and links with criminal gangs.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why they appeared</p>
        <p>Early modern England had no police force that investigated crimes after they happened.</p>
        <p>Victims who wanted stolen property back could pay a thief taker, and authorities could also offer rewards for arrests.</p>
        <p>This made thief takers an early, private form of law enforcement rather than a public service.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Corruption and reward</p>
        <p>Rewards created a dangerous incentive: thief takers made money when they produced suspects or returned goods.</p>
        <p>Some worked with criminals, arranged the return of stolen property for a fee, or protected useful thieves.</p>
        <p>The later example of Jonathan Wild, the so-called Thief-Taker General, shows how easily thief taking could become organised crime.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">GCSE significance</p>
        <p>Thief takers are strong evidence that law enforcement was still weak and uneven before a professional police force.</p>
        <p>They could help victims, but they also made justice unreliable because profit could matter more than truth.</p>
        <p>Use them as a comparison with watchmen and constables: all three show local, part-time, or private solutions to crime.</p>
      </div>

      <NodeRevisionPrompt>
        Why could thief takers make law enforcement less fair?
      </NodeRevisionPrompt>
    </>
  );
}
