
import DebuggerDemo from "./DebuggerDemo";
import WeatherDemo from "./WeatherDemo";
import LectureDemo from "./LectureDemo";
import CalcifyDemo from "./CalcifyDemo";

export default function ProjectDemo({
  projectId,
}: {
  projectId: string;
}) {
  switch (projectId) {
    case "ai-leetcode-debugger":
      return <DebuggerDemo />;

    case "weatheriq":
      return <WeatherDemo />;

    case "lecturegoal":
      return <LectureDemo />;

    case "calcify":
      return <CalcifyDemo />;

    default:
      return null;
  }
}
