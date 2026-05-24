import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: New Modern Crimes",
  hook: "Modern life created new crimes, from drugs and cybercrime to a wider definition of abuse.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Some modern crimes were old offences, such as fraud and smuggling, carried out with new technology and travel.",
          "Other crimes changed because attitudes changed, especially around domestic abuse, abortion, sexuality and drugs.",
          "The Misuse of Drugs Act 1971, Domestic Violence Act 1976 and later coercive control laws are key GCSE examples.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Drugs and changing attitudes</p>
        <p>The 1960s brought more liberal attitudes to music, youth culture and personal freedom, but drug use also worried the government.</p>
        <p>The Misuse of Drugs Act 1971 classified controlled drugs and made possession, supply and production criminal offences.</p>
        <p>The debate continued because some people saw drug use as personal choice, while others linked it to addiction, organised crime, gang violence and exploitation.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Cybercrime and global crime</p>
        <p>Cybercrime means crime using digital technology, including fraud, copyright theft, hacking and online extortion.</p>
        <p>The motive was often old: making money by deception or threat.</p>
        <p>The change was scale, because email, websites and online payments let criminals reach victims quickly and across borders.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Domestic abuse</p>
        <p>In the 19th century, domestic violence was often treated as a private family matter.</p>
        <p>In the modern period, changing attitudes to women&apos;s rights led to stronger protection: the Domestic Violence Act 1976 helped victims get injunctions, rape within marriage was recognised in 1991, and coercive control became a crime in 2014.</p>
        <p>This shows that crime can change when society redefines harm.</p>
      </div>

      <NodeRevisionPrompt>
        How did changing society and technology create new crimes?
      </NodeRevisionPrompt>
    </>
  );
}
