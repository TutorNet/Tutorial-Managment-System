import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Palette, TrendingUp, Database, Smartphone, Video, Music, Camera } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Web Development", icon: Code, count: 450, color: "from-blue-500 to-cyan-500" },
  { name: "Design", icon: Palette, count: 320, color: "from-purple-500 to-pink-500" },
  { name: "Marketing", icon: TrendingUp, count: 180, color: "from-orange-500 to-red-500" },
  { name: "Data Science", icon: Database, count: 250, color: "from-green-500 to-teal-500" },
  { name: "Mobile Development", icon: Smartphone, count: 210, color: "from-indigo-500 to-blue-500" },
  { name: "Video Production", icon: Video, count: 160, color: "from-red-500 to-pink-500" },
  { name: "Music Production", icon: Music, count: 140, color: "from-purple-500 to-indigo-500" },
  { name: "Photography", icon: Camera, count: 190, color: "from-yellow-500 to-orange-500" },
];

const Categories = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="bg-gradient-soft py-16 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse by Category</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore tutorials across various disciplines and find the perfect course for your learning journey
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/tutorials?category=${category.name}`}
              className="group"
            >
              <Card className="h-full hover-lift hover-glow cursor-pointer overflow-hidden">
                <CardContent className="p-6">
                  <div className={`h-16 w-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <category.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {category.count} tutorials available
                  </p>
                  <div className="text-sm text-primary font-medium">
                    Explore →
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Categories;
