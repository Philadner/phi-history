import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Ripper Victims",
  hook: "The Ripper victims were poor women whose deaths exposed the insecurity of Whitechapel's streets and lodging houses.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The canonical five were Mary Ann Nichols, Annie Chapman, Elizabeth Stride, Catherine Eddowes and Mary Jane Kelly.",
          "The murders took place between 31 August and 9 November 1888.",
          "The victims' poverty and insecure housing made them vulnerable at night.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The first four victims</p>
        <p>Mary Ann Nichols was found in Buck&apos;s Row on 31 August 1888.</p>
        <p>Annie Chapman was found in the yard of 29 Hanbury Street on 8 September 1888.</p>
        <p>Elizabeth Stride was found near Dutfield&apos;s Yard off Berner Street on 30 September, and Catherine Eddowes was found in Mitre Square later the same night.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Mary Jane Kelly</p>
        <p>Mary Jane Kelly was the final canonical victim, found in her room at 13 Miller&apos;s Court off Dorset Street on 9 November 1888.</p>
        <p>Unlike the other canonical victims, she was killed indoors, which allowed the murderer more time and made the crime especially shocking.</p>
        <p>Police brought in a photographer to record the scene, an important example for questions on investigative methods.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Patterns and caution</p>
        <p>The victims were poor, often without stable housing, and most had links to prostitution or casual survival work.</p>
        <p>They were not simply &quot;criminals&quot;; they were vulnerable women living where a bed, food and safety were uncertain.</p>
        <p>Use the victim details to explain wider Whitechapel: lodging houses, poverty, alcohol, poor lighting, police patrols and Victorian attitudes.</p>
      </div>

      <NodeRevisionPrompt>
        What do the Ripper victims reveal about poverty and danger in Whitechapel?
      </NodeRevisionPrompt>
    </>
  );
}
