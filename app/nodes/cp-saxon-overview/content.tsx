import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Anglo-Saxon Overview",
  hook: "Anglo-Saxon justice depended on small communities, local knowledge, and shared responsibility.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "In around AD 1000, England had fewer than 2 million people and about 90% lived in the countryside.",
          "There was no police force, so villages enforced law through collective responsibility.",
          "The king, nobles, Church, and local communities all shaped crime and punishment.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Rural society</p>
        <p>Most people lived in small farming villages and rarely travelled far.</p>
        <p>Villagers knew each other well, which made reputation important in justice.</p>
        <p>Communities were vulnerable to war, bad weather, poor harvests, and disease.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Power and belief</p>
        <figure className="image-card image-right">
          <img src="https://5kkjenlghairws8y.public.blob.vercel-storage.com/cp-saxon-power-pyramid.png" alt="Power structure in Anglo-Saxon England" />
        </figure>
        <p>The king made laws and owned the most land.</p>
        <p>Nobles held land, supported the king, and supplied soldiers.</p>
        <p>The Church influenced daily behaviour because people believed in Heaven, Hell, sin, and judgement.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Crime and justice</p>
        <p>Most crimes were petty, such as theft, drunkenness, and insulting a neighbour.</p>
        <p>Major crimes included murder, treason, and killing a lord.</p>
        <p>Suspects were caught, tried, and punished mainly by local people rather than a professional state force.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Big GCSE judgement</p>
        <p>Anglo-Saxon justice was local and practical because communities knew the people involved.</p>
        <p>It was also unequal and religious because status affected fines and ordeals relied on God to reveal guilt.</p>
      </div>

      <NodeRevisionPrompt>
        Why was Anglo-Saxon crime and punishment mostly controlled by local communities?
      </NodeRevisionPrompt>
    </>
  );
}
