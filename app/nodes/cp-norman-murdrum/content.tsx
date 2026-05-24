import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Murdrum Fine",
  hook: "Murdrum punished whole communities when Norman victims were not protected.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Murdrum was a Norman fine used when a Norman was murdered and the killer was not caught.",
          "It protected Normans and discouraged Anglo-Saxon resistance.",
          "It continued collective responsibility but redirected punishment towards royal authority.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">How it worked</p>
        <p>If a Norman was killed and the murderer was not captured, the local area had to pay.</p>
        <p>The community could avoid the fine by finding the killer or proving the victim was not Norman.</p>
        <p>This pressured villagers to police each other more closely.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why William used it</p>
        <p>Normans were a conquering minority and were vulnerable to revenge attacks.</p>
        <p>Murdrum discouraged secret killings and helped protect Norman officials and settlers.</p>
        <p>It made rebellion more expensive for whole communities.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Change and continuity</p>
        <p>Continuity: like tithings, murdrum used collective responsibility.</p>
        <p>Change: unlike wergild, the fine was paid to the Crown rather than to a victim&apos;s family.</p>
        <p>This shows the shift from community compensation to royal control.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">GCSE judgement</p>
        <p>Murdrum was effective because it made local people help enforce Norman law.</p>
        <p>It was unpopular because it punished communities and treated Norman deaths as politically important.</p>
      </div>

      <NodeRevisionPrompt>
        How similar was murdrum to Anglo-Saxon collective responsibility?
      </NodeRevisionPrompt>
    </>
  );
}
