import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Pentonville and Separate System",
  hook: "Pentonville used isolation and discipline to make prisoners reflect on crime.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Pentonville opened in 1842 and became the model prison for the separate system.",
          "The separate system kept prisoners isolated to stop bad influence and encourage repentance.",
          "Pentonville shows the 19th-century move from public execution and transportation towards imprisonment, discipline, and reform.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The Separate System</p>
        <p>Prisoners spent most of their time alone in separate cells, with thick walls and very limited contact.</p>
        <p>They were kept apart during exercise and chapel, sometimes using separate stalls or masks to prevent communication.</p>
        <p>The aim was to make them think about their crimes, listen to religious instruction, and leave morally improved.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Work and discipline</p>
        <p>Prisoners did repetitive work such as picking oakum, which meant unravelling old rope.</p>
        <p>Strict silence, routine, and isolation were supposed to teach obedience and self-control.</p>
        <p>The workbook describes Pentonville as the first of 90 new prisons built between 1842 and 1877.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Limits</p>
        <p>Pentonville was built because execution was declining and transportation was increasingly criticised.</p>
        <p>Although the separate system aimed at reform, isolation could be psychologically damaging.</p>
        <p>It is therefore a strong example of Victorian punishment combining humanitarian ideas with harsh discipline.</p>
      </div>

      <NodeRevisionPrompt>
        Did the separate system at Pentonville show progress, harshness, or both?
      </NodeRevisionPrompt>
    </>
  );
}
