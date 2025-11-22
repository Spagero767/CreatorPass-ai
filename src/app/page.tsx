import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Bot,
  FileLock,
  Palette,
  Ticket,
} from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const quickAccessItems = [
  {
    title: 'Create New Content',
    description: 'Mint exclusive content for your audience.',
    href: '/create',
    icon: Palette,
  },
  {
    title: 'AI Content Suggestions',
    description: 'Get AI-powered ideas for your next hit.',
    href: '/suggestions',
    icon: Bot,
  },
  {
    title: 'Manage Memberships',
    description: 'Create and distribute membership passes.',
    href: '/memberships',
    icon: Ticket,
  },
];

const gatedContent = [
  {
    id: '1',
    title: 'Abstract Dimensions',
    type: 'Image',
    status: 'Published',
    accessCount: 1024,
    earnings: 450.0,
    image: PlaceHolderImages.find((img) => img.id === 'content-1'),
  },
  {
    id: '2',
    title: 'Serenity Now',
    type: 'Image',
    status: 'Published',
    accessCount: 850,
    earnings: 320.5,
    image: PlaceHolderImages.find((img) => img.id === 'content-2'),
  },
  {
    id: '3',
    title: 'Vintage Vibes Tutorial',
    type: 'Video',
    status: 'Draft',
    accessCount: 0,
    earnings: 0.0,
    image: PlaceHolderImages.find((img) => img.id === 'content-3'),
  },
  {
    id: '4',
    title: 'Cyberpunk Cityscape',
    type: 'Image',
    status: 'Published',
    accessCount: 2300,
    earnings: 980.0,
    image: PlaceHolderImages.find((img) => img.id === 'content-4'),
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <header>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back, Creator! Here&apos;s your studio overview.
          </p>
        </header>

        <section>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {quickAccessItems.map((item) => (
              <Card
                key={item.title}
                className="group flex flex-col justify-between transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-headline">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={item.href} className="text-sm font-medium text-primary">
                    Go to section{' '}
                    <ArrowRight className="ml-1 inline-block h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Gated Content</CardTitle>
              <CardDescription>
                An overview of your minted digital assets.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="hidden w-[100px] sm:table-cell">
                      <span className="sr-only">Image</span>
                    </TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Accesses
                    </TableHead>
                    <TableHead className="text-right">Earnings</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {gatedContent.map((content) => (
                    <TableRow key={content.id}>
                      <TableCell className="hidden sm:table-cell">
                        {content.image && (
                          <Image
                            alt={content.title}
                            className="aspect-square rounded-md object-cover"
                            data-ai-hint={content.image.imageHint}
                            height="64"
                            src={content.image.imageUrl}
                            width="64"
                          />
                        )}
                      </TableCell>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <FileLock className="h-4 w-4 text-muted-foreground" />
                          {content.title}
                        </div>
                        <div className="text-sm text-muted-foreground md:hidden">
                          {content.accessCount.toLocaleString()} accesses
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            content.status === 'Published'
                              ? 'default'
                              : 'secondary'
                          }
                          className={
                            content.status === 'Published'
                              ? 'bg-green-100 text-green-800'
                              : ''
                          }
                        >
                          {content.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {content.accessCount.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        ${content.earnings.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <ArrowRight className="h-4 w-4" />
                          <span className="sr-only">Details</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
