import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Saxon Trials",
  hook: "Anglo-Saxon trials mixed practical local knowledge with religious belief.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Trial by jury used local men who knew the accused and accuser.",
          "Compurgation used sworn oaths to support a judgement.",
          "Trial by ordeal relied on God to reveal guilt when evidence was unclear.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Trial by jury</p>
        <p>Local men listened to the accuser and accused.</p>
        <p>If there was no eyewitness or clear evidence, they judged character and reputation.</p>
        <p>This could be practical in small villages, but it could also be biased.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Oaths and compurgation</p>
        <p>Oaths were taken seriously because lying under oath risked the soul.</p>
        <p>Compurgation meant people swore that a person was truthful or guilty.</p>
        <p>The system shows how law and religion were closely linked.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Trial by ordeal</p>
        <p>Trial by hot iron made the accused carry a burning-hot iron for five paces.</p>
        <p>Trial by hot water made the accused retrieve an object from boiling water.</p>
        <p>If the wound healed cleanly after three days, the accused was judged innocent.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Blessed bread</p>
        <p>Priests could take trial by blessed bread.</p>
        <p>Swallowing the holy bread suggested innocence; choking suggested guilt.</p>
        <p>It was less violent than hot iron or hot water, but still superstitious.</p>
      </div>

      <NodeRevisionPrompt>
        How far were Anglo-Saxon trials fair and rational?
      </NodeRevisionPrompt>
    </>
  );
}
