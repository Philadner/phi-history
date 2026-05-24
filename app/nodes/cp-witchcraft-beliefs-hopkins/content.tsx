import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Witchcraft Beliefs and Hopkins",
  hook: "Matthew Hopkins exploited belief in the Devil, familiars, and witch marks during the fear and disorder of the 1640s.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Many people believed witches made a pact with the Devil and used familiars to harm people, animals, and crops.",
          "Matthew Hopkins called himself the Witchfinder General and worked mainly in East Anglia during 1645-47.",
          "His methods included sleep deprivation, starvation diets, searching for witch marks, ducking, and forcing confessions that named more witches.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Beliefs about witches</p>
        <p>Early modern people often saw life as a struggle between God and the Devil.</p>
        <p>Witches were believed to have gained magical powers by making a pact with the Devil, allowing them to harm people, animals, and harvests.</p>
        <p>Animals such as cats, dogs, mice, spiders, and toads could be labelled familiars: evil spirits helping the witch.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Matthew Hopkins</p>
        <p>Matthew Hopkins became notorious in the 1640s as the self-styled Witchfinder General.</p>
        <p>He travelled through East Anglia, especially Essex, Suffolk, Norfolk, and nearby counties, offering his services to towns and villages for a fee.</p>
        <p>The Civil War weakened normal authority and created fear, which made communities more willing to believe his accusations.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Methods and evidence</p>
        <p>Hopkins used methods designed to produce confessions: sleep deprivation, starvation diets of bread and water, long periods of standing, and intense questioning.</p>
        <p>Women were searched for marks or extra teats that were claimed to feed familiars, while any mouse or spider in the room could be treated as evidence.</p>
        <p>Confessions were especially dangerous because Hopkins expected the accused to name other witches, spreading the hunt further.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why he matters</p>
        <p>Hopkins shows how individual actions could intensify a wider fear of witchcraft.</p>
        <p>His career also shows the weakness of local justice: communities paid a private witchfinder instead of relying on professional investigation.</p>
        <p>For an exam answer, link Hopkins to religion, Civil War disorder, gender prejudice, and profit.</p>
      </div>

      <NodeRevisionPrompt>
        Why did Matthew Hopkins become so important in witch hunts?
      </NodeRevisionPrompt>
    </>
  );
}
