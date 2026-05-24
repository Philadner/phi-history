import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Highway Robbery",
  hook: "Better roads and more travel made highway robbery more common in the 1700s.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Highway robbery involved threatening travellers on roads and forcing them to hand over money or valuables.",
          "It grew in the 18th century because travel increased while many roads remained isolated and poorly policed.",
          "It declined when banking, patrols, urban growth, and better transport made it less profitable and more risky.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why it grew</p>
        <p>Improved roads and stagecoaches meant more people travelled between towns, often carrying cash and valuables.</p>
        <p>Many routes still had lonely stretches or rough surfaces where coaches slowed down.</p>
        <p>Cheaper horses, easier-to-use handguns, and taverns that hid criminals all made highway robbery easier.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Weak law enforcement</p>
        <p>Before 1829, there was no professional police force to patrol the whole country.</p>
        <p>Local constables usually worked in one parish and did not chase offenders across county borders.</p>
        <p>This gave highwaymen time to escape and made detection unreliable.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it declined</p>
        <p>Banks became more common, so travellers carried less money and robbery became less rewarding.</p>
        <p>Mounted patrols, informer rewards, and pressure on taverns increased the chance of being caught.</p>
        <p>As towns grew, open land around London and other cities was built on, leaving fewer isolated places to ambush travellers.</p>
      </div>

      <NodeRevisionPrompt>
        Which factor best explains the decline of highway robbery: policing, banking, or urban growth?
      </NodeRevisionPrompt>
    </>
  );
}
