import { Mail, MapPin, Phone } from "lucide-react";
import { getImages } from "@/lib/images";
import { siteConfig } from "@/data/site";
import { isFilled } from "@/lib/utils";
import Photo from "@/components/ui/Photo";

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="card flex items-start gap-4 p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-tint text-accent">
        <Icon size={24} strokeWidth={1.8} />
      </div>
      <div>
        <h3 className="mb-0.5 text-lg font-bold">{title}</h3>
        <div className="text-mut">{children}</div>
      </div>
    </div>
  );
}

export default function ContactInfo() {
  const { phone, email } = siteConfig.contact;
  const [image] = getImages("contact");

  return (
    <div className="grid gap-4">
      <InfoCard icon={Phone} title="Phone">
        {isFilled(phone) ? (
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="font-semibold hover:text-accent">{phone}</a>
        ) : (
          phone
        )}
      </InfoCard>

      <InfoCard icon={Mail} title="Email">
        {isFilled(email) ? (
          <a href={`mailto:${email}`} className="font-semibold hover:text-accent">{email}</a>
        ) : (
          email
        )}
      </InfoCard>

      <InfoCard icon={MapPin} title="Our cities">
        {siteConfig.cities.join(" · ")}
      </InfoCard>

      <Photo src={image} label="OFFICE PHOTO" alt="Cornerstone office" className="h-[220px]" rounded="rounded-[22px]" />
    </div>
  );
}