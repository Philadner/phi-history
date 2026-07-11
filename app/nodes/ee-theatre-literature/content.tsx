import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Theatre and Literature",
  hook: "Printing, new playhouses, and famous writers turned literature and theatre into mass entertainment.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Poetry and plays were the most popular forms of literature.",
          "The Red Lion in Whitechapel was one early theatre, and The Theatre opened in 1576.",
          "Audiences liked Bible stories, saints&apos; stories, history plays, and secular comedies.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Literature</p>
        <p>History books, accounts of voyages, and tales about Drake circumnavigating the world were all popular reading.</p>
        <p>Chaucer&apos;s Canterbury Tales stayed popular, showing that older English writing still mattered to Elizabethan readers.</p>
        <p>Well educated people wrote poetry, and Elizabeth herself was known to write too.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Theatre</p>
        <p>Plays brought Bible and saint stories to life, but secular comedies became even more exciting for many audiences.</p>
        <p>In 1576 James Burbage built The Theatre, the first permanent public theatre in London, and the Globe followed in 1599.</p>
        <p>Poor people could stand in the pit for a penny, while wealthy people paid more to sit in comfort.</p>
      </div>

      <NodeRevisionPrompt>
        Why did theatre and literature become so popular in Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
