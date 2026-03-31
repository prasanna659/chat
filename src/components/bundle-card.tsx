import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { BuyButton } from "./buy-button";

interface BundleCardProps {
  bundle: {
    id: string;
    title: string;
    shortDescription: string;
    price: number;
    thumbnailUrl: string | null;
  };
  isPurchased?: boolean;
  driveLink?: string;
}

export function BundleCard({ bundle, isPurchased, driveLink }: BundleCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gradient-to-br from-primary/10 to-primary/5">
        {bundle.thumbnailUrl ? (
          <Image src={bundle.thumbnailUrl} alt={bundle.title} fill className="object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl">📦</div>
        )}
        {isPurchased && (
          <div className="absolute top-2 right-2">
            <Badge variant="success">Purchased</Badge>
          </div>
        )}
      </div>
      <CardHeader className="pb-2">
        <h3 className="font-semibold text-lg leading-tight">{bundle.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{bundle.shortDescription}</p>
      </CardHeader>
      <CardContent className="flex-1" />
      <CardFooter className="flex items-center justify-between pt-0">
        <span className="text-2xl font-bold text-primary">{formatPrice(bundle.price)}</span>
        {isPurchased && driveLink ? (
          <a href={driveLink} target="_blank" rel="noopener noreferrer">
            <button className="inline-flex items-center justify-center rounded-md bg-green-600 text-white px-4 py-2 text-sm font-medium hover:bg-green-700 transition-colors">
              Access Files
            </button>
          </a>
        ) : (
          <BuyButton bundleId={bundle.id} bundleName={bundle.title} price={bundle.price} />
        )}
      </CardFooter>
    </Card>
  );
}
