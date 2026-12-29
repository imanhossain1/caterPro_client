

// src/app/packages/[id]/page.js
import PackageDetailsContent from "@/components/customer/PackageDetailsContent";

export default function PublicPackageDetailsPage() {
  return <PackageDetailsContent backHref="/packages" />;
}