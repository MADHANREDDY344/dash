import { useState } from "react";
import StudentList from "../components/StudentList";

export default function Students() {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="page manage-students">
      <h2>Manage Students</h2>

      <StudentList refresh={refresh} />
    </div>
  );
}
