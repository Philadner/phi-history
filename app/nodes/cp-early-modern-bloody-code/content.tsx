import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: The Bloody Code",
  hook: "The Bloody Code used the threat of execution to deter crime, but juries and judges often avoided carrying it out.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "By 1688, around 50 crimes were punishable by death, including some offences that later seemed minor.",
          "The main aim was deterrence because weak law enforcement made it difficult to catch criminals consistently.",
          "The Bloody Code was undermined by pardons, pious perjury, and pleading the belly, so executions were not always carried out.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Harsh punishment</p>
        <p>The Bloody Code was not one single law, but the name given to the growing list of capital offences.</p>
        <p>By 1688, about 50 crimes could lead to execution, and the number rose much higher in the 18th century.</p>
        <p>Property crimes such as some forms of theft, burglary, and poaching could be treated extremely harshly because landowners and lawmakers wanted to protect wealth.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Purpose</p>
        <p>The main aim was deterrence: public hanging was meant to frighten people away from crime.</p>
        <p>This made sense to authorities because early modern law enforcement was weak and there was no professional police force.</p>
        <p>It also reflected elite fear of rising crime, poverty, and attacks on property in a period of population growth and economic pressure.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it was flawed</p>
        <p>Many people thought death was too harsh for lesser property crimes, so the system was inconsistent.</p>
        <p>Juries used pious perjury by lowering the value of stolen goods or changing verdicts so the offence was no longer capital.</p>
        <p>Judges and monarchs could grant pardons, and pregnant women could plead the belly, delaying execution and sometimes gaining mercy.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">GCSE judgement</p>
        <p>The Bloody Code looked frightening, but it was not fully effective because punishment was uncertain.</p>
        <p>Its importance is that it shows the early modern focus on deterrence and retribution before prison became the main punishment.</p>
        <p>It also shows class power: many capital laws protected property owned by the wealthy.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Bloody Code try to use fear to reduce crime?
      </NodeRevisionPrompt>
    </>
  );
}
