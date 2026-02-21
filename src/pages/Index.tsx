import { Link } from "react-router-dom";
import { unitsData } from "@/data/unitsData";
import { Progress } from "@/components/ui/progress";
import { BookOpen } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-bl from-primary via-primary/90 to-secondary py-12 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-4">📚</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3">
            ملخص مادة الإنجليزي
          </h1>
          <p className="text-xl font-bold text-primary-foreground/90">
            Mega Goal 1 — الفصل الثاني
          </p>
          <p className="text-primary-foreground/70 mt-2 text-sm">
            أول ثانوي · شرح مفصل وشامل لكل الوحدات
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-4xl mx-auto px-4 -mt-6">
        <div className="bg-card rounded-xl shadow-lg p-4 border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">تقدمك في المراجعة</span>
            <span className="text-sm font-bold text-primary">0 / {unitsData.length}</span>
          </div>
          <Progress value={0} className="h-2.5" />
        </div>
      </div>

      {/* Units Grid */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          الوحدات الدراسية
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {unitsData.map((unit) => (
            <Link
              key={unit.id}
              to={`/unit/${unit.id}`}
              className="group block"
            >
              <div
                className="relative overflow-hidden rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ borderTopColor: `hsl(var(--${unit.color}))`, borderTopWidth: "4px" }}
              >
                <div className="text-3xl mb-3">{unit.icon}</div>
                <div className="text-xs font-bold mb-1 opacity-60">
                  {typeof unit.number === "number" ? `Unit ${unit.number}` : unit.number === "R" ? "Reconnect" : `Expansion`}
                </div>
                <h3 className="font-bold text-base mb-1 text-foreground group-hover:text-primary transition-colors">
                  {unit.title}
                </h3>
                <p className="text-sm text-muted-foreground">{unit.titleAr}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {unit.grammar.length > 0 && (
                    <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      {unit.grammar.length} قواعد
                    </span>
                  )}
                  {unit.vocabulary.length > 0 && (
                    <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full">
                      {unit.vocabulary.length} كلمة
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-muted-foreground border-t">
        ملخص تفاعلي لمادة الإنجليزي — Mega Goal 1 الفصل الثاني
      </footer>
    </div>
  );
};

export default Index;
