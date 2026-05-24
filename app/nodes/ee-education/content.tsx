import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Education",
  hook: "Education prepared people for life, but only a small minority of children could go to school.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Education focused on practical skills and basic reading, often so people could read the Bible.",
          "Only a small number of boys went to school, and very few girls were educated.",
          "Grammar schools and petty schools gave boys more chance than girls or the poorest children.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Boys and nobles</p>
        <p>Noble children were taught subjects such as history, languages, philosophy, and government.</p>
        <p>Noble girls also learned music, dancing, and horse-riding.</p>
        <p>Most boys from poorer families did not get the chance to study this way.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Schools for boys and girls</p>
        <p>Grammar schools were private schools for boys from well off families, although a few poor boys could attend for free.</p>
        <p>Petty schools gave poorer boys a basic education, often in a teacher&apos;s home.</p>
        <p>Girls who went to school usually attended dame schools and learned skills for home life.</p>
      </div>

      <NodeRevisionPrompt>
        Why did education matter in Elizabethan England, and who benefited most?
      </NodeRevisionPrompt>
    </>
  );
}
