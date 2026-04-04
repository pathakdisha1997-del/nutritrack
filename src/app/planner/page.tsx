"use client";

import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

import { BMICalculator } from "@/components/planner/BMICalculator";
import { MealPlanCard } from "@/components/planner/MealPlanCard";
import { PlanSummaryAI } from "@/components/planner/PlanSummaryAI";
import { ProfileForm } from "@/components/planner/ProfileForm";
import { Button } from "@/components/ui/Button";
import { callGeminiWithRetry } from "@/lib/gemini";
import { buildDietPlan } from "@/lib/planGenerator";
import { useDietPlanner } from "@/hooks/useDietPlanner";
import type { PlannerFormInput } from "@/types/planner";

export default function PlannerPage() {
  const { profile, setProfile, metrics, latestPlan, setPlan } = useDietPlanner();
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [summary, setSummary] = useState<string | undefined>(latestPlan?.aiSummary);
  const exportRef = useRef<HTMLDivElement | null>(null);

  const onGenerate = async (values: PlannerFormInput) => {
    setLoading(true);
    try {
      setProfile(values);

      const plan = buildDietPlan({
        profile: values,
        metrics,
        duration: values.duration,
      });

      const text = await callGeminiWithRetry({
        mode: "diet-summary",
        prompt: "Explain this meal plan in friendly language with action points.",
        context: JSON.stringify(plan),
      });

      const completedPlan = { ...plan, aiSummary: text };
      setSummary(text);
      setPlan(completedPlan);
      toast.success("Plan generated successfully");
    } catch {
      toast.error("AI summary unavailable. Static plan generated.");
      const plan = buildDietPlan({
        profile: values,
        metrics,
        duration: values.duration,
      });
      setPlan(plan);
      setSummary(undefined);
    } finally {
      setLoading(false);
    }
  };

  const exportPdf = async () => {
    if (!latestPlan) {
      toast.error("No plan to export");
      return;
    }

    setExporting(true);
    try {
      // Create a temporary container for export
      const exportContainer = document.createElement("div");
      exportContainer.style.position = "absolute";
      exportContainer.style.left = "-9999px";
      exportContainer.style.width = "210mm";
      exportContainer.style.backgroundColor = "#ffffff";
      exportContainer.style.padding = "20px";
      exportContainer.style.fontFamily = "Arial, sans-serif";
      exportContainer.style.color = "#000000";

      // Add title
      const title = document.createElement("h1");
      title.textContent = "NutriTrack - Diet Plan";
      title.style.fontSize = "24px";
      title.style.fontWeight = "bold";
      title.style.marginBottom = "20px";
      title.style.textAlign = "center";
      exportContainer.appendChild(title);

      // Add plan details
      const detailsDiv = document.createElement("div");
      detailsDiv.style.marginBottom = "20px";
      detailsDiv.style.fontSize = "12px";
      detailsDiv.innerHTML = `
        <p><strong>Profile:</strong> Age ${profile.age}, ${profile.gender.toUpperCase()}, ${profile.weightKg}kg, ${profile.heightCm}cm</p>
        <p><strong>Activity Level:</strong> ${profile.activityLevel}</p>
        <p><strong>Goal:</strong> ${profile.goal}</p>
        <p><strong>Diet Type:</strong> ${profile.dietPreference}</p>
        <p><strong>Target Calories:</strong> ${Math.round(metrics.targetCalories)} kcal/day</p>
      `;
      exportContainer.appendChild(detailsDiv);

      // Add days
      latestPlan.days.forEach((day) => {
        const daySection = document.createElement("div");
        daySection.style.marginBottom = "20px";
        daySection.style.pageBreakInside = "avoid";
        daySection.style.borderBottom = "1px solid #cccccc";
        daySection.style.paddingBottom = "15px";

        const dayTitle = document.createElement("h2");
        dayTitle.textContent = day.day;
        dayTitle.style.fontSize = "16px";
        dayTitle.style.fontWeight = "bold";
        dayTitle.style.marginBottom = "10px";
        daySection.appendChild(dayTitle);

        // Add meals in grid
        const mealsGrid = document.createElement("div");
        mealsGrid.style.display = "grid";
        mealsGrid.style.gridTemplateColumns = "1fr 1fr";
        mealsGrid.style.gap = "10px";
        mealsGrid.style.fontSize = "11px";

        const meals = [
          { title: "Breakfast", items: day.breakfast },
          { title: "Lunch", items: day.lunch },
          { title: "Snack", items: day.snack },
          { title: "Dinner", items: day.dinner },
        ];

        meals.forEach(({ title, items }) => {
          const mealBox = document.createElement("div");
          mealBox.style.border = "1px solid #dddddd";
          mealBox.style.padding = "8px";
          mealBox.style.borderRadius = "4px";

          const mealTitle = document.createElement("strong");
          mealTitle.textContent = title;
          mealTitle.style.display = "block";
          mealTitle.style.marginBottom = "5px";
          mealBox.appendChild(mealTitle);

          const itemsList = document.createElement("ul");
          itemsList.style.margin = "0";
          itemsList.style.paddingLeft = "15px";
          items.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = `${item.name} (${item.calories} kcal)`;
            itemsList.appendChild(li);
          });
          mealBox.appendChild(itemsList);

          mealsGrid.appendChild(mealBox);
        });

        daySection.appendChild(mealsGrid);
        exportContainer.appendChild(daySection);
      });

      document.body.appendChild(exportContainer);

      // Use html2canvas with better options
      const canvas = await html2canvas(exportContainer, {
        scale: 2,
        backgroundColor: "#ffffff",
        allowTaint: true,
        useCORS: true,
        logging: false,
        windowHeight: exportContainer.scrollHeight,
        windowWidth: exportContainer.scrollWidth,
        ignoreElements: (el) => el.id === "no-export",
      });

      // Remove temporary container
      document.body.removeChild(exportContainer);

      const image = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 190;
      const pageHeight = 277;
      let imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add pages to PDF - handle multi-page exports
      pdf.addImage(image, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(image, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("nutritrack-plan.pdf");
      toast.success("Plan exported as PDF successfully");
    } catch (error) {
      console.error("PDF export error:", error);
      toast.error("Failed to export PDF. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-black text-ink">Smart Diet Planner</h1>
      <ProfileForm
        defaultValues={{
          ...profile,
          duration: latestPlan?.days.length === 1 ? "daily" : "weekly",
        }}
        onGenerate={onGenerate}
      />
      <BMICalculator metrics={metrics} />
      <PlanSummaryAI text={summary} loading={loading} />

      {latestPlan && (
        <div ref={exportRef} className="space-y-3">
          {latestPlan.days.map((day) => (
            <MealPlanCard key={day.day} day={day} />
          ))}
        </div>
      )}

      {latestPlan && (
        <Button 
          onClick={exportPdf} 
          className="w-full sm:w-auto"
          disabled={exporting}
        >
          {exporting ? "Exporting..." : "Export as PDF"}
        </Button>
      )}
    </div>
  );
}
