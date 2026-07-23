import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface TopicSectionProps {
  topics: any[];
}

export default function TopicSection({ topics }: TopicSectionProps) {
  if (!topics?.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Topics You'll Learn</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <span
              key={topic._id}
              className="
                px-3 py-2
                rounded-full
                bg-orange-100
                text-orange-700
                text-sm
              "
            >
              {topic.name}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
