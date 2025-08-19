import WeatherCard from "@/app/dashboard/components/WeatherCard";
import FlipClock from "@/app/dashboard/components/FlipClock";
import TodoList from "@/app/dashboard/components/TodoList";

export default function RightPanel() {
  return (
    <div className="flex flex-col h-full gap-y-12">
      <div className="flex-1 min-h-0">
        <WeatherCard />
      </div>
      <div className="flex-1 min-h-0">
        <FlipClock />
      </div>
      <div className="flex-[3] min-h-0">
        <TodoList />
      </div>
    </div>
  );
}
