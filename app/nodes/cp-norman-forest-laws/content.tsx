import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Norman Forest Laws",
  hook: "Forest Laws made royal hunting rights more important than ordinary people's access to land.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "William I made large areas of countryside into royal forests.",
          "Peasants lost access to land they had used for grazing, wood, and food.",
          "Breaking Forest Laws was often seen as a social crime but punished harshly.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Royal forest</p>
        <p>Royal forest did not always mean dense woodland; it meant land legally reserved for the king&apos;s hunting.</p>
        <p>Pearson&apos;s Edexcel sample says William declared about 30% of the countryside royal forest.</p>
        <p>In the New Forest, almost 40 villages were removed for royal hunting land.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">New crimes</p>
        <p>Peasants could no longer freely hunt, catch rabbits, graze animals, or use woodland resources.</p>
        <p>Poaching meant hunting animals illegally on the king&apos;s land.</p>
        <p>Activities once linked to survival were now crimes against royal authority.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Harsh punishment</p>
        <p>The workbook lists punishments such as castration or blinding.</p>
        <p>GCSE revision sources also note mutilation, including cutting off fingers, for Forest Law offences.</p>
        <p>The punishments were designed to deter and to show the king&apos;s power.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Social crime</p>
        <p>Many ordinary people did not think poaching former common land was morally wrong.</p>
        <p>This made Forest Law a strong example of social crime: illegal, but often not viewed as shameful locally.</p>
        <p>It is a useful example of Norman law creating resentment.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Forest Laws make William&apos;s authority stronger but also more unpopular?
      </NodeRevisionPrompt>
    </>
  );
}
