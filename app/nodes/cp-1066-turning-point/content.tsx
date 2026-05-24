import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: 1066 Turning Point",
  hook: "1066 changed crime and punishment by making royal authority much stronger.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "William of Normandy won the Battle of Hastings in 1066 and became William I.",
          "Norman rule shifted England away from local justice towards stronger central royal control.",
          "There was both change and continuity: new laws appeared, but tithings, hue and cry, and ordeals continued.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why 1066 mattered</p>
        <p>The Norman Conquest replaced the Anglo-Saxon ruling elite.</p>
        <p>William needed to control a population that might rebel against him.</p>
        <p>This made law and punishment useful tools for securing obedience.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Major changes</p>
        <p>Murdrum fines protected Normans by punishing whole communities for unsolved killings.</p>
        <p>Forest Laws turned large areas of countryside into royal hunting land.</p>
        <p>Wergild ended, and fines were paid to the king&apos;s officials instead of victims.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Authority in practice</p>
        <p>Castles intimidated local communities and housed Norman lords.</p>
        <p>The feudal system tied landholding to loyalty, military service, and tax collection.</p>
        <p>Domesday Book helped William know what England was worth and what could be taxed.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Continuity</p>
        <p>Norman England still used community responsibility through tithings and hue and cry.</p>
        <p>Trial by ordeal continued, showing the Church remained influential.</p>
        <p>This is why 1066 was a turning point, but not a complete break with the past.</p>
      </div>

      <NodeRevisionPrompt>
        How far was 1066 a turning point for crime and punishment?
      </NodeRevisionPrompt>
    </>
  );
}
