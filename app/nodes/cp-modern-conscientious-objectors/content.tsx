import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Conscientious Objectors",
  hook: "Refusing to fight in WW1 became a crime once conscription was introduced in 1916.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Military Service Act 1916 made refusal to serve a crime for eligible men unless they won exemption.",
          "Conscientious objectors included absolutists, who refused all war work, and alternativists, who accepted non-combat roles.",
          "Their treatment shows the power of government and public opinion in wartime.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Who objected?</p>
        <p>Before 1916, the British army relied on volunteers.</p>
        <p>The Military Service Act introduced conscription: unmarried men aged 18 to 41 were called up first, married men were added in May 1916, and the upper age limit later rose to 51.</p>
        <p>Some men refused because of Christian pacifism, Quaker beliefs, socialist politics, personal conscience or opposition to killing.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Absolutists and alternativists</p>
        <p>Absolutists refused any work that helped the war, because they believed even indirect support kept the conflict going.</p>
        <p>Alternativists refused to fight or carry weapons but accepted dangerous non-combat work, including stretcher bearing and ambulance driving.</p>
        <p>This distinction is useful in exam answers because not all conscientious objectors behaved in the same way.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Tribunals and punishment</p>
        <p>The Act included a Conscience Clause, but men had to convince a tribunal that their objection was genuine.</p>
        <p>About 16,500 applied in the First World War, and many tribunals were hostile because members believed young men had a duty to fight.</p>
        <p>Some objectors were imprisoned, placed in solitary confinement, sent to the front and threatened with court martial, while others faced hate mail and white feathers from the public.</p>
      </div>

      <NodeRevisionPrompt>
        Why were conscientious objectors treated harshly?
      </NodeRevisionPrompt>
    </>
  );
}
