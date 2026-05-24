import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabeth in 1558: Problems",
  hook: "Elizabeth inherited debt, religious division, and doubts about a female ruler.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Elizabeth was seen by some as illegitimate because the divorce from Catherine of Aragon was disputed.",
          "Many people doubted whether a woman could rule alone, and some wanted her to marry.",
          "England also had debt, religious division, and threats from France, Scotland, Spain, and Mary Queen of Scots.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Legitimacy and gender</p>
        <p>Some Catholics rejected Elizabeth because they did not accept the divorce from Catherine of Aragon.</p>
        <p>People also thought women were not fit to rule, so Elizabeth had to prove herself quickly.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Money, religion, and foreign threats</p>
        <p>The Crown was in heavy debt and taxes were unpopular.</p>
        <p>Elizabeth was Protestant, but many people in England were Catholic and some powerful Catholic countries were hostile.</p>
      </div>

      <NodeRevisionPrompt>
        Which problem would have worried Elizabeth most in 1558?
      </NodeRevisionPrompt>
    </>
  );
}
