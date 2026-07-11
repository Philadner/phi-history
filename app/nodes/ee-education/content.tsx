import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Education",
  hook: "Education was practical, religious, and sharply divided by class and gender.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Education was meant to prepare people for life, especially through practical skills and Bible reading.",
          "Boys had far more opportunities than girls, and richer families had the best access to schooling.",
          "Grammar schools, petty schools, and dame schools reflected strong class and gender differences.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why education mattered</p>
        <p>Humanists believed education should stop people becoming superstitious and help them reach their potential.</p>
        <p>Children were expected to learn useful skills, and reading often mattered because many people wanted to read the Bible.</p>
        <p>Elite families also treated education as a way to prepare children for government, church, and court life.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Different experiences</p>
        <p>Noble boys and girls were usually taught at home, but they learned different things: boys were trained in politics, languages, and leadership, while girls were taught music, dancing, and horse-riding.</p>
        <p>Grammar schools were private schools for boys from well off families, with fees often linked to family wealth. A few promising poor boys could sometimes attend for free.</p>
        <p>Petty schools gave boys a basic start, and dame schools usually taught girls domestic skills such as sewing, baking, and simple medical care.</p>
      </div>

      <NodeRevisionPrompt>
        Why did education matter in Elizabethan England, and who benefited most?
      </NodeRevisionPrompt>
    </>
  );
}
