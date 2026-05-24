import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Press and Rumours",
  hook: "The press turned the Whitechapel murders into a national sensation, helping and harming the investigation at the same time.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Sensational newspapers used dramatic details to sell copies and build fear.",
          "The Dear Boss letter helped popularise the name Jack the Ripper.",
          "False leads, hoax letters and press pressure distracted police from reliable evidence.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The power of newspapers</p>
        <p>The murders gave newspapers a shocking story: a hidden killer, poor victims, dark streets and an apparently helpless police force.</p>
        <p>Reports often mixed fact, rumour and moral judgement about Whitechapel.</p>
        <p>This increased panic and made many readers think the police had more evidence than they really did.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">False leads</p>
        <p>The press nickname &quot;Leather Apron&quot; helped turn John Pizer into a public suspect before strong evidence existed.</p>
        <p>Pizer was arrested but released, showing how rumour could waste police time and fuel antisemitic suspicion.</p>
        <p>Witnesses such as Matthew Packer also became less reliable after giving press interviews and changing their stories.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Ripper letters</p>
        <p>Police received hundreds of letters claiming to be from the killer.</p>
        <p>The Dear Boss letter, signed &quot;Jack the Ripper&quot;, was published and helped create the name by which the killer is remembered.</p>
        <p>Publishing letters might attract information, but it also encouraged hoaxes and made source reliability a central exam issue.</p>
      </div>

      <NodeRevisionPrompt>
        How did newspapers and rumours make the Ripper investigation more difficult?
      </NodeRevisionPrompt>
    </>
  );
}
