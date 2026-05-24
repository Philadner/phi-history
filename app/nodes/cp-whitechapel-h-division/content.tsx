import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: H Division",
  hook: "H Division patrolled Whitechapel on foot, but its constables faced poverty, fear, gangs and a huge population.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "H Division was run by a superintendent and chief inspector.",
          "It had 27 inspectors, 37 sergeants and about 500 constables.",
          "Beat policing depended on visible patrols, local knowledge and residents reporting crime.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Organisation</p>
        <p>H Division was the local Metropolitan Police division for Whitechapel.</p>
        <p>The workbook gives its structure as a superintendent, a chief inspector, 27 inspectors, 37 sergeants and about 500 constables.</p>
        <p>Those numbers sound large, but the wider H Division area contained about 176,000 people.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The beat</p>
        <p>Constables walked fixed routes called beats. They marched out together, then dropped off when each man reached his area.</p>
        <p>At set times they met a sergeant to report incidents, suspicious people and local problems.</p>
        <p>A constable could be disciplined if he was away from his beat or missed a crime while on duty.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Problems on the ground</p>
        <p>Beat policing worked best when streets were stable and residents cooperated. Whitechapel had mobile lodgers, dark yards, rookeries and fear of gangs.</p>
        <p>H Division dealt with prostitution, drunkenness, anti-immigrant attacks, protection rackets and the Ripper murders.</p>
        <p>This is why source answers should not simply say the police were lazy. They were active, but their methods were limited by conditions and trust.</p>
      </div>

      <NodeRevisionPrompt>
        Why was beat policing difficult for H Division in Whitechapel?
      </NodeRevisionPrompt>
    </>
  );
}
