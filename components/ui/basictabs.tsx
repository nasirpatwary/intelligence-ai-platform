import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tabs = [
  { id: 1, label: "Deep Dives" },
  { id: 2, label: "AI Risks" },
  { id: 3, label: "Human Advancement" },
  { id: 4, label: "Global Collaboration" },
];

export function TabsDemo() {
  return (
    <Tabs defaultValue="1">
      <TabsList className="flex flex-wrap gap-2 px-4 lg:px-0 bg-gray-950/80 backdrop-blur-md rounded border py-0">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id.toString()}
            className="
              text-gray-400 whitespace-nowrap 
              data-[state=active]:bg-gray-700/30 
              data-[state=active]:text-gray-300 
              data-[state=active]:px-4 
              data-[state=active]:py-2 
              data-[state=active]:rounded
            hover:text-gray-400 transition-colors
            "
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}