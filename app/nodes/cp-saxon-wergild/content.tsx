import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Saxon Wergild",
  hook: "Wergild used compensation to restore peace, but it valued people unequally.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Wergild was compensation paid to the victim or the victim's family.",
          "The amount depended on the victim's status and the injury caused.",
          "The Normans ended wergild and redirected fines to the king's officials.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Compensation</p>
        <p>Wergild means a person&apos;s value in law.</p>
        <p>It helped prevent revenge because families received payment instead of continuing a blood feud.</p>
        <p>Heavy fines also acted as a deterrent against future crime.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Status mattered</p>
        <p>The workbook gives 300 shillings for killing a noble.</p>
        <p>It gives 100 shillings for killing a lower-class freeman.</p>
        <p>A peasant&apos;s value was lower, showing that Anglo-Saxon justice was unequal.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Body-part tariffs</p>
        <p>Injuries also had set payments.</p>
        <p>The workbook gives 50 shillings for an eye and 6 shillings for a broken arm.</p>
        <p>This made punishment predictable, but it also reduced harm to a price list.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Change after 1066</p>
        <p>Norman rule ended wergild as a main system of compensation.</p>
        <p>Fines increasingly went to the king or his officials rather than victims.</p>
        <p>This increased royal authority over crime and punishment.</p>
      </div>

      <NodeRevisionPrompt>
        Was wergild a fair system of punishment, or did it mainly protect status?
      </NodeRevisionPrompt>
    </>
  );
}
