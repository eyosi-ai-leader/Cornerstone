import PageHeader from "@/components/ui/PageHeader";
import RateCards from "@/components/prices/RateCards";
import CostEstimator from "@/components/prices/CostEstimator";
import PriceFactors from "@/components/prices/PriceFactors";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Prices | Cornerstone Language & Translation Centre",
  description:
    "Urdu lessons from about 1,500 to 2,000 PKR per hour. Estimate your cost with our calculator.",
};

export default function PricesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Prices"
        title="Simple, flexible pricing"
        text="Fees depend on format, lesson type and total hours booked."
      />
      <RateCards />
      <CostEstimator />
      <PriceFactors />
      <CtaBanner title="Want an exact price for your goals?" />
    </>
  );
}