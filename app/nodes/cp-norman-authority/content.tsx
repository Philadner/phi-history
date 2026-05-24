import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Norman Authority",
  hook: "William used land, law, castles, language, and violence to make Norman rule secure.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "After 1066, the king's authority over law and punishment increased.",
          "William used harsh punishments and destruction to crush rebellion.",
          "Norman legal changes protected the conquerors and made fines a source of royal power.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Crushing rebellion</p>
        <p>Many Anglo-Saxons resisted Norman rule between 1066 and 1087.</p>
        <p>William used brutal violence against rebels and destroyed farmland to warn others.</p>
        <p>This showed that disobedience to the king would be punished severely.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Law as control</p>
        <p>The murdrum fine made communities pay if a Norman was murdered and the killer was not caught.</p>
        <p>Forest Laws made former common land royal hunting land.</p>
        <p>Both laws protected Norman interests and expanded the king&apos;s control.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Land and tax</p>
        <p>William claimed ownership of all land and granted it to loyal supporters.</p>
        <p>The feudal system turned land into a chain of loyalty, military service, and tax collection.</p>
        <p>Domesday Book recorded wealth so the king could tax the country more effectively.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Court and language</p>
        <p>French became the language of the courts, while records were kept in Latin.</p>
        <p>Most Anglo-Saxons understood neither, which made law feel more distant and Norman-controlled.</p>
        <p>Fines paid to the king replaced victim compensation through wergild.</p>
      </div>

      <NodeRevisionPrompt>
        Which Norman method increased royal authority most: castles, land, tax, or law?
      </NodeRevisionPrompt>
    </>
  );
}
