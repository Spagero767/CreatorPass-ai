import Link from 'next/link';
import Image from 'next/image';
import { DashboardLayout } from '@/components/dashboard-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const membershipPasses = [
  {
    id: 'gold',
    name: 'Gold Founder Pass',
    price: '0.5 ETH',
    holders: 50,
    image: PlaceHolderImages.find((img) => img.id === 'membership-pass-1'),
  },
  {
    id: 'silver',
    name: 'Silver Supporter Pass',
    price: '0.1 ETH',
    holders: 250,
    image: PlaceHolderImages.find((img) => img.id === 'membership-pass-2'),
  },
  {
    id: 'bronze',
    name: 'Bronze Follower Pass',
    price: '0.01 ETH',
    holders: 1200,
    image: PlaceHolderImages.find((img) => img.id === 'membership-pass-3'),
  },
];

export default function MembershipsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <header className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">
              Memberships
            </h1>
            <p className="text-muted-foreground">
              Create and manage your tokenized community passes.
            </p>
          </div>
          <Button asChild>
            <Link href="/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Pass
            </Link>
          </Button>
        </header>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {membershipPasses.map((pass) => (
            <Card key={pass.id} className="overflow-hidden">
              <CardHeader className="p-0">
                {pass.image && (
                  <div className="aspect-[3/4] overflow-hidden">
                    <Image
                      src={pass.image.imageUrl}
                      alt={pass.name}
                      data-ai-hint={pass.image.imageHint}
                      width={400}
                      height={600}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="font-headline text-lg">
                  {pass.name}
                </CardTitle>
                <CardDescription className="text-primary font-semibold">
                  {pass.price}
                </CardDescription>
              </CardContent>
              <CardFooter className="flex justify-between bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{pass.holders.toLocaleString()} Holders</span>
                </div>
                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>
      </div>
    </DashboardLayout>
  );
}
