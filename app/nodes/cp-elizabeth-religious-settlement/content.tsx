import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Elizabeth's Religious Settlement",
  hook: "Elizabeth tried to reduce tension by making a compromise for religion.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "In 1559 Elizabeth passed the Act of Supremacy and the Act of Uniformity.",
          "She became Supreme Governor of the Church, taking authority away from the Pope in England.",
          "The settlement was Protestant overall but kept some Catholic traditions to make it easier to accept.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Act of Supremacy</p>
        <p>The Act of Supremacy took power away from the Pope.</p>
        <p>Elizabeth became Supreme Governor of the Church rather than Supreme Head, a title that sounded more acceptable to some people.</p>
        <p>This made loyalty to Elizabeth part of religious obedience.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Act of Uniformity</p>
        <p>The Act of Uniformity made Protestantism the official religion.</p>
        <p>It also set rules for worship in a revised prayer book.</p>
        <p>Some Catholic traditions stayed in place as part of the compromise, helping Elizabeth avoid an immediate religious civil war.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it worked</p>
        <p>Elizabeth wanted to keep the country calmer after the violent swings under Edward VI and Mary I.</p>
        <p>Her settlement was a middle way: clearly Protestant, but not as extreme as some Protestants wanted.</p>
        <p>It reduced tension at first, but Catholic opposition, plots and foreign threats later made religious disobedience look more like treason.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Elizabeth choose a religious compromise in 1559?
      </NodeRevisionPrompt>
    </>
  );
}
