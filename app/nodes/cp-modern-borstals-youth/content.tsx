import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Borstals and Youth Justice",
  hook: "Youth punishment changed from strict borstals to more education and support.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Borstals began in 1902 to separate young offenders from adult criminals.",
          "The Prevention of Crime Act 1908 developed the borstal system around discipline, education and reform.",
          "Later youth justice moved between welfare and punishment, including attendance centres, social workers, detention centres and youth custody centres.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Borstals</p>
        <p>The first borstal was set up in 1902 at Borstal near Rochester in Kent.</p>
        <p>Borstals were created to keep young offenders away from older criminals who might make them worse.</p>
        <p>They were strict, with drills, sport, competitions, education and training, so they mixed punishment with reform.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Reform and welfare</p>
        <p>The workbook gives a reoffending rate of about 30% after release from borstals, compared with a much higher figure for many young offenders today.</p>
        <p>The Children and Young Persons Act 1963 set the age of criminal responsibility at 10 and reflected the belief that very young children could not fully understand right and wrong.</p>
        <p>By 1969, young offenders were increasingly supported by probation officers and social workers instead of simply being imprisoned.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Later changes</p>
        <p>Attendance centres taught basic life skills to young offenders, while youth detention centres in the 1980s brought back harsher discipline because reoffending worried the government.</p>
        <p>Borstals were abolished in the early 1980s and replaced by youth custody centres.</p>
        <p>The bigger change was that young offenders were increasingly treated as a separate group needing reform, welfare and protection as well as punishment.</p>
      </div>

      <NodeRevisionPrompt>
        How did attitudes to young offenders change over time?
      </NodeRevisionPrompt>
    </>
  );
}
