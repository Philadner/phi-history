import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Modern Police Technology",
  hook: "New technology helped police move faster, record more and catch criminals more accurately.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Transport and communication technology made police faster and more mobile.",
          "Forensic science, fingerprints, DNA and databases made detection more accurate.",
          "CCTV and ANPR show the modern move towards surveillance and national information sharing.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">From the street to the database</p>
        <p>In 1901, the Metropolitan Police Fingerprint Branch was set up at Scotland Yard.</p>
        <p>Fingerprints gave police a scientific way to connect suspects to crime scenes, and improved microscopes helped identify small traces of blood and other evidence.</p>
        <p>From 1995, the National DNA Database allowed profiles from suspects and crime scenes to be matched across the country.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Evidence and speed</p>
        <p>Bicycles were introduced in 1909, cars became common in the 1930s, and helicopters later helped track suspects from the air.</p>
        <p>Two-way radios in police cars and the 999 emergency number, both associated with the 1930s, improved response times.</p>
        <p>The Police National Computer from 1974 gave officers access to national information instead of relying only on local records.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Surveillance</p>
        <p>CCTV can deter crime and provide evidence for prosecution.</p>
        <p>ANPR checks vehicle number plates against police lists, helping officers find stolen cars, uninsured vehicles or suspects on the move.</p>
        <p>The key change is that modern policing became more data-driven and connected across forces.</p>
      </div>

      <NodeRevisionPrompt>
        Which modern police technology had the biggest impact?
      </NodeRevisionPrompt>
    </>
  );
}
