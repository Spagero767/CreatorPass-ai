import { DashboardLayout } from '@/components/dashboard-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { FileUp, Lock, Ticket } from 'lucide-react';
import { AIAssetGenerator } from '@/components/ai-asset-generator';

export default function CreatePage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 p-4 md:p-8">
        <header>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Create New Asset
          </h1>
          <p className="text-muted-foreground">
            Bring your next idea to life. Mint gated content, generate assets
            with AI, or issue new membership passes.
          </p>
        </header>

        <Tabs defaultValue="ai-asset" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
            <TabsTrigger value="ai-asset">AI Asset</TabsTrigger>
            <TabsTrigger value="gated-content">Gated Content</TabsTrigger>
            <TabsTrigger value="membership">Membership</TabsTrigger>
          </TabsList>
          <TabsContent value="ai-asset">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Generate with AI
                </CardTitle>
                <CardDescription>
                  Describe the digital asset you want to create, and our AI will
                  generate it for you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AIAssetGenerator />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="gated-content">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Mint Gated Content
                </CardTitle>
                <CardDescription>
                  Upload your content and set on-chain access requirements.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="content-title">Content Title</Label>
                  <Input
                    id="content-title"
                    placeholder="e.g., My Exclusive Podcast Ep. 1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content-description">Description</Label>
                  <Textarea
                    id="content-description"
                    placeholder="Tell your audience what this content is about..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Upload Content</Label>
                  <div className="flex h-32 w-full items-center justify-center rounded-md border-2 border-dashed">
                    <div className="text-center">
                      <FileUp className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">
                        Drag & drop files here or
                      </p>
                      <Button variant="link" className="p-0 h-auto">
                        browse files
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="access-token">
                    Access Token Requirement
                  </Label>
                  <Input
                    id="access-token"
                    placeholder="e.g., 0x... (Token Contract Address)"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter the contract address of the token required for access.
                  </p>
                </div>
                <Button>
                  <Lock className="mr-2 h-4 w-4" />
                  Mint Gated Content
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="membership">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Create Membership Pass
                </CardTitle>
                <CardDescription>
                  Generate tokenized membership passes (NFTs) that grant
                  exclusive benefits to your community.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="pass-name">Pass Name</Label>
                  <Input
                    id="pass-name"
                    placeholder="e.g., Gold Tier Membership"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pass-benefits">Benefits</Label>
                  <Textarea
                    id="pass-benefits"
                    placeholder="List the exclusive benefits for pass holders (one per line)..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pass-price">Price (in ETH)</Label>
                  <Input id="pass-price" type="number" placeholder="0.1" />
                </div>
                <Button>
                  <Ticket className="mr-2 h-4 w-4" />
                  Generate Membership Pass
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
