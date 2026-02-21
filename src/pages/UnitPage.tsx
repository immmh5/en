import { useParams, Link } from "react-router-dom";
import { unitsData } from "@/data/unitsData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight, BookOpen, MessageSquare, BookText, Pen, Languages } from "lucide-react";

const UnitPage = () => {
  const { unitId } = useParams();
  const unit = unitsData.find((u) => u.id === unitId);

  if (!unit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl mb-4">😕</p>
          <p className="text-lg font-bold">الوحدة غير موجودة</p>
          <Link to="/" className="text-primary mt-2 inline-block hover:underline">
            الرجوع للصفحة الرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div
        className="py-8 px-4"
        style={{ background: `linear-gradient(135deg, hsl(var(--${unit.color})), hsl(var(--${unit.color}) / 0.7))` }}
      >
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-1 text-sm mb-4 opacity-80 hover:opacity-100 transition-opacity" style={{ color: "white" }}>
            <ArrowRight className="h-4 w-4" />
            الرجوع للرئيسية
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{unit.icon}</span>
            <div>
              <p className="text-sm font-bold opacity-80" style={{ color: "white" }}>
                {typeof unit.number === "number" ? `Unit ${unit.number}` : unit.number === "R" ? "Reconnect" : "Expansion"}
              </p>
              <h1 className="text-2xl md:text-3xl font-extrabold" style={{ color: "white" }}>
                {unit.title}
              </h1>
              <p className="text-base opacity-80" style={{ color: "white" }}>{unit.titleAr}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Tabs defaultValue="grammar" dir="rtl">
          <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl">
            <TabsTrigger value="grammar" className="flex-1 min-w-[80px] gap-1 text-xs sm:text-sm">
              <BookOpen className="h-3.5 w-3.5" />
              القواعد
            </TabsTrigger>
            <TabsTrigger value="vocabulary" className="flex-1 min-w-[80px] gap-1 text-xs sm:text-sm">
              <Languages className="h-3.5 w-3.5" />
              المفردات
            </TabsTrigger>
            <TabsTrigger value="functions" className="flex-1 min-w-[80px] gap-1 text-xs sm:text-sm">
              <MessageSquare className="h-3.5 w-3.5" />
              الوظائف
            </TabsTrigger>
            <TabsTrigger value="reading" className="flex-1 min-w-[80px] gap-1 text-xs sm:text-sm">
              <BookText className="h-3.5 w-3.5" />
              القراءة
            </TabsTrigger>
            <TabsTrigger value="writing" className="flex-1 min-w-[80px] gap-1 text-xs sm:text-sm">
              <Pen className="h-3.5 w-3.5" />
              الكتابة
            </TabsTrigger>
          </TabsList>

          {/* Grammar Tab */}
          <TabsContent value="grammar" className="mt-4">
            <Accordion type="multiple" className="space-y-3">
              {unit.grammar.map((rule, idx) => (
                <AccordionItem key={idx} value={`grammar-${idx}`} className="border rounded-xl overflow-hidden bg-card shadow-sm">
                  <AccordionTrigger className="px-4 py-3 hover:no-underline">
                    <div className="text-right flex-1">
                      <p className="font-bold text-base">{rule.titleAr}</p>
                      <p className="text-sm text-muted-foreground">{rule.title}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    {/* Explanation */}
                    <div className="arabic-explanation mb-4 p-3 bg-muted/30 rounded-lg border-r-4" style={{ borderColor: `hsl(var(--${unit.color}))` }}>
                      {rule.explanation}
                    </div>

                    {/* Formula */}
                    {rule.formula && (
                      <div className="mb-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                        <p className="text-xs font-bold text-primary mb-1">📐 القاعدة:</p>
                        <pre className="text-sm font-mono whitespace-pre-wrap leading-relaxed text-foreground" dir="ltr">
                          {rule.formula}
                        </pre>
                      </div>
                    )}

                    {/* Table */}
                    {rule.table && (
                      <div className="mb-4 overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              {rule.table.headers.map((h, i) => (
                                <TableHead key={i} className="text-right font-bold text-xs bg-muted/50">
                                  {h}
                                </TableHead>
                              ))}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {rule.table.rows.map((row, i) => (
                              <TableRow key={i}>
                                {row.map((cell, j) => (
                                  <TableCell key={j} className="text-sm py-2">{cell}</TableCell>
                                ))}
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}

                    {/* Examples */}
                    {rule.examples.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-bold text-muted-foreground mb-2">💡 أمثلة:</p>
                        <div className="space-y-2">
                          {rule.examples.map((ex, i) => (
                            <div key={i} className="example-sentence">
                              <p className="font-medium text-foreground" dir="ltr">{ex.en}</p>
                              <p className="text-muted-foreground mt-1">{ex.ar}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Notes */}
                    {rule.notes && rule.notes.length > 0 && (
                      <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                        <p className="text-xs font-bold text-accent mb-2">📝 ملاحظات:</p>
                        <ul className="space-y-1">
                          {rule.notes.map((note, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex gap-2">
                              <span className="text-accent">•</span>
                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>

          {/* Vocabulary Tab */}
          <TabsContent value="vocabulary" className="mt-4">
            {unit.vocabulary.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">لا توجد مفردات محددة لهذا القسم</p>
            ) : (
              <div className="space-y-2">
                {unit.vocabulary.map((word, idx) => (
                  <div key={idx} className="bg-card border rounded-xl p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-lg text-foreground" dir="ltr">{word.word}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                            {word.type}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-primary mb-2">{word.translation}</p>
                        <div className="example-sentence">
                          <p className="text-sm" dir="ltr">{word.example}</p>
                          <p className="text-xs text-muted-foreground mt-1">{word.exampleAr}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Functions Tab */}
          <TabsContent value="functions" className="mt-4">
            {unit.functions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">لا توجد وظائف لغوية محددة لهذا القسم</p>
            ) : (
              <div className="space-y-4">
                {unit.functions.map((func, idx) => (
                  <div key={idx} className="bg-card border rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-lg mb-3" style={{ color: `hsl(var(--${unit.color}))` }}>
                      🗣️ {func.situation}
                    </h3>

                    <div className="mb-4">
                      <p className="text-xs font-bold text-muted-foreground mb-2">عبارات مفيدة:</p>
                      <div className="flex flex-wrap gap-2">
                        {func.expressions.map((exp, i) => (
                          <span key={i} className="text-sm bg-muted px-3 py-1.5 rounded-lg" dir="ltr">
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {func.dialogue && (
                      <div>
                        <p className="text-xs font-bold text-muted-foreground mb-2">مثال محادثة:</p>
                        <div className="bg-muted/30 rounded-lg p-3 space-y-2">
                          {func.dialogue.map((line, i) => (
                            <div key={i} className={`flex gap-2 ${line.speaker === "A" ? "" : "flex-row-reverse text-left"}`}>
                              <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${line.speaker === "A" ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"}`}>
                                {line.speaker}
                              </span>
                              <p className="text-sm" dir="ltr">{line.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Reading Tab */}
          <TabsContent value="reading" className="mt-4">
            <div className="bg-card border rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-xl mb-3" dir="ltr">{unit.reading.title}</h3>

              <div className="arabic-explanation mb-4 p-4 bg-muted/30 rounded-lg">
                {unit.reading.summary}
              </div>

              <div className="mb-4">
                <p className="text-sm font-bold mb-2">💡 الأفكار الرئيسية:</p>
                <ul className="space-y-2">
                  {unit.reading.mainIdeas.map((idea, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span className="text-primary font-bold">{i + 1}.</span>
                      {idea}
                    </li>
                  ))}
                </ul>
              </div>

              {unit.reading.keyVocab.length > 0 && (
                <div>
                  <p className="text-sm font-bold mb-2">📖 مفردات مهمة من النص:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {unit.reading.keyVocab.map((v, i) => (
                      <div key={i} className="bg-muted/30 rounded-lg px-3 py-2 flex justify-between items-center">
                        <span className="font-medium text-sm" dir="ltr">{v.word}</span>
                        <span className="text-xs text-muted-foreground">{v.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Writing Tab */}
          <TabsContent value="writing" className="mt-4">
            <div className="bg-card border rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-xl mb-1">✍️ {unit.writing.type}</h3>

              <div className="mb-4 mt-4">
                <p className="text-sm font-bold mb-2">📋 خطوات الكتابة:</p>
                <ol className="space-y-2">
                  {unit.writing.steps.map((step, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span className="bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {unit.writing.model && (
                <div className="mb-4">
                  <p className="text-sm font-bold mb-2">📄 نموذج:</p>
                  <div className="bg-muted/30 rounded-lg p-4 border-r-4 border-primary/30">
                    <pre className="text-sm whitespace-pre-wrap leading-relaxed font-tajawal" dir="ltr">
                      {unit.writing.model}
                    </pre>
                  </div>
                </div>
              )}

              {unit.writing.tips.length > 0 && (
                <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                  <p className="text-xs font-bold text-accent mb-2">💡 نصائح:</p>
                  <ul className="space-y-1">
                    {unit.writing.tips.map((tip, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-accent">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Navigation */}
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <div className="flex justify-between items-center">
          {(() => {
            const currentIdx = unitsData.findIndex((u) => u.id === unitId);
            const prev = currentIdx > 0 ? unitsData[currentIdx - 1] : null;
            const next = currentIdx < unitsData.length - 1 ? unitsData[currentIdx + 1] : null;
            return (
              <>
                {prev ? (
                  <Link to={`/unit/${prev.id}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                    <ArrowRight className="h-3 w-3" />
                    {prev.titleAr}
                  </Link>
                ) : <div />}
                {next ? (
                  <Link to={`/unit/${next.id}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                    {next.titleAr}
                    <ArrowRight className="h-3 w-3 rotate-180" />
                  </Link>
                ) : <div />}
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default UnitPage;
