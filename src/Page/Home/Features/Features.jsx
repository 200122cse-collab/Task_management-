import { CheckSquare, List, Clock, BarChart2, Bell } from 'react-feather';

const features = [
  {
    title: "Task Creation & Management",
    description: "Create, edit, delete, and organize your tasks easily with full control.",
    icon: CheckSquare,
  },
  {
    title: "Task Categories & Lists",
    description: "Group tasks into categories like Work, Personal, or Study for better organization.",
    icon: List,
  },
  {
    title: "Deadline & Reminders",
    description: "Set due dates and get reminders so you never miss an important task.",
    icon: Clock,
  },
  {
    title: "Progress Tracking",
    description: "Track completed and pending tasks with visual progress insights.",
    icon: BarChart2,
  },
  {
    title: "Notifications & Alerts",
    description: "Stay updated with real-time notifications about your tasks.",
    icon: Bell,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary">
          🚀 Task Management Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
              <div className="card-body items-center text-center">
                <feature.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="card-title">{feature.title}</h3>
                <p className="text-base-content/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}