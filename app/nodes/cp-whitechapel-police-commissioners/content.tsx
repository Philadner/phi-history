import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Police Commissioners",
  hook: "Leadership conflict, scandal and public criticism weakened the Metropolitan Police during the Whitechapel crisis.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Edmund Henderson left after scandals and criticism of police handling of disorder.",
          "Sir Charles Warren became Commissioner in 1886 and tried to impose military-style discipline.",
          "Warren clashed with Home Secretary Henry Matthews and deputy James Monro during the Ripper crisis.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Henderson and scandal</p>
        <p>Edmund Henderson was Commissioner before Warren and faced growing criticism of police effectiveness.</p>
        <p>The workbook highlights corruption concerns, including officers accused of taking bribes to protect criminal gangs.</p>
        <p>By the time Henderson was replaced, public confidence in the Metropolitan Police was already fragile.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Warren&apos;s problems</p>
        <p>Sir Charles Warren took over in 1886. His army background shaped his belief in discipline, height standards and ex-soldier recruits.</p>
        <p>Critics thought he was too authoritarian, especially after police violence during protests such as Bloody Sunday in 1887.</p>
        <p>He also had a poor relationship with Home Secretary Henry Matthews and with James Monro, his deputy and later successor.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Ripper crisis</p>
        <p>The Ripper murders made every leadership weakness visible: unclear coordination, press criticism, public fear and political blame.</p>
        <p>Warren&apos;s decision to erase the Goulston Street graffito protected against possible anti-Jewish disorder, but destroyed a potential clue before photography.</p>
        <p>In 1888 he published an article defending the police, Matthews objected, and Warren resigned in anger.</p>
      </div>

      <NodeRevisionPrompt>
        Why did leadership problems make Whitechapel policing harder in the 1880s?
      </NodeRevisionPrompt>
    </>
  );
}
