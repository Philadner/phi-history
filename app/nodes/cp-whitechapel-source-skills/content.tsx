import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Whitechapel Source Skills",
  hook: "Whitechapel source questions reward precise detail, strong own knowledge and careful judgement about reliability.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Use content, provenance and own knowledge in every usefulness answer.",
          "Follow-up questions must come from a specific source detail and name a useful source type.",
          "Whitechapel has excellent source examples: Booth maps, sanitary reports, census records, police letters, newspapers and photographs.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">How to judge a source</p>
        <p>Start with content: quote or describe a precise detail, such as 902 lodgers, a black Booth map area or a police search.</p>
        <p>Add own knowledge to explain why that detail matters for housing, immigration, policing, prostitution, gangs or the Ripper murders.</p>
        <p>Then judge provenance: who made it, when, why, and what viewpoint or limitation might shape it.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">High-value examples</p>
        <p>Booth&apos;s map is useful for the geography of poverty, but its labels are judgemental and reflect middle-class assumptions.</p>
        <p>Sanitary reports are useful for housing detail because inspectors recorded rooms, occupants and building condition.</p>
        <p>Newspapers are useful for public fear and rumours, but less reliable for exact facts because sensational stories sold copies.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Follow-up questions</p>
        <p>A follow-up answer needs four parts: detail to follow up, question, source type, and how that source would help.</p>
        <p>For housing, follow up with a census return, sanitary report, Booth map or lodging-house register.</p>
        <p>For the Ripper case, follow up with police letters, inquest testimony, post-mortem reports, witness statements, crime-scene sketches or photographs.</p>
      </div>

      <NodeRevisionPrompt>
        How do you decide whether a Whitechapel source is useful and what to follow up?
      </NodeRevisionPrompt>
    </>
  );
}
