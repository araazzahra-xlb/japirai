import { Bot, Code, Image, LayoutDashboard, LineChart, LucideIcon, Mic, PenTool, Video } from "lucide-react";

export type Tool = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  imageHint: string;
  link: string;
  rating: number;
  reviewCount: number;
};

export type Review = {
  id: string;
  toolId: string;
  author: string;
  avatarUrl: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
};

export type Category = {
  name: string;
  slug: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  { name: 'Copywriting', slug: 'copywriting', icon: PenTool },
  { name: 'Image Generation', slug: 'image-generation', icon: Image },
  { name: 'Productivity', slug: 'productivity', icon: LayoutDashboard },
  { name: 'Video', slug: 'video', icon: Video },
  { name: 'SEO', slug: 'seo', icon: LineChart },
];

export const tools: Tool[] = [
  {
    id: "1",
    slug: "copy-ai",
    name: "Copy.ai",
    category: "Copywriting",
    categorySlug: "copywriting",
    description: "AI-powered copywriter that generates high-quality marketing copy in seconds.",
    longDescription: "Copy.ai is an advanced AI-powered copywriter designed to help businesses create high-quality marketing copy, blog posts, social media content, and more. By leveraging state-of-the-art language models, it can generate creative and engaging text that resonates with your target audience, saving you time and effort in content creation.",
    imageUrl: "https://picsum.photos/seed/101/400/300",
    imageHint: "abstract gradients",
    link: "https://www.copy.ai/",
    rating: 4.5,
    reviewCount: 125,
  },
  {
    id: "2",
    slug: "midjourney",
    name: "Midjourney",
    category: "Image Generation",
    categorySlug: "image-generation",
    description: "Generate stunning and unique images from textual descriptions.",
    longDescription: "Midjourney is a research lab and the name of an artificial intelligence program that creates images from textual descriptions, similar to OpenAI's DALL-E. It allows users to create a wide variety of artistic and photorealistic images, making it a favorite among artists, designers, and creative professionals.",
    imageUrl: "https://picsum.photos/seed/102/400/300",
    imageHint: "colorful particles",
    link: "https://www.midjourney.com/",
    rating: 4.8,
    reviewCount: 340,
  },
  {
    id: "3",
    slug: "notion-ai",
    name: "Notion AI",
    category: "Productivity",
    categorySlug: "productivity",
    description: "Your connected workspace for docs, projects, and knowledge, now with AI.",
    longDescription: "Notion AI integrates the power of artificial intelligence directly into your Notion workspace. It can help you write better, brainstorm ideas, summarize long documents, and even translate text. It's a powerful assistant that enhances your productivity and creativity within the all-in-one workspace.",
    imageUrl: "https://picsum.photos/seed/103/400/300",
    imageHint: "geometric shapes",
    link: "https://www.notion.so/product/ai",
    rating: 4.7,
    reviewCount: 210,
  },
  {
    id: "4",
    slug: "runway-ml",
    name: "RunwayML",
    category: "Video",
    categorySlug: "video",
    description: "AI-powered video editing tools for creators and artists.",
    longDescription: "RunwayML is a comprehensive platform for artists and creators that uses AI to offer a wide range of video editing capabilities. From text-to-video generation (Gen-2) to automated rotoscoping and inpainting, Runway provides next-generation tools to make video creation faster, easier, and more magical.",
    imageUrl: "https://picsum.photos/seed/104/400/300",
    imageHint: "waveforms audio",
    link: "https://runwayml.com/",
    rating: 4.6,
    reviewCount: 180,
  },
  {
    id: "5",
    slug: "surfer-seo",
    name: "Surfer SEO",
    category: "SEO",
    categorySlug: "seo",
    description: "Optimize your articles for search engines with AI-driven insights.",
    longDescription: "Surfer SEO is a content intelligence tool that helps you write perfectly optimized articles for your target keywords. It analyzes top-ranking pages and provides data-driven recommendations on content structure, keyword usage, and other on-page SEO factors to help you rank higher in search results.",
    imageUrl: "https://picsum.photos/seed/105/400/300",
    imageHint: "glowing chart",
    link: "https://surferseo.com/",
    rating: 4.4,
    reviewCount: 95,
  },
  {
    id: "6",
    slug: "jasper",
    name: "Jasper",
    category: "Copywriting",
    categorySlug: "copywriting",
    description: "The AI Content Platform for teams to create high-performing content.",
    longDescription: "Jasper is the AI Content Platform that helps you and your team break through creative blocks to create amazing, original content 10X faster. It's perfect for writing blog articles, social media posts, website copy, and more, all while maintaining your brand's voice.",
    imageUrl: "https://picsum.photos/seed/106/400/300",
    imageHint: "network nodes",
    link: "https://www.jasper.ai/",
    rating: 4.9,
    reviewCount: 512,
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    toolId: "1",
    author: "Marketing Mike",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    rating: 5,
    title: "A Game Changer!",
    comment: "Copy.ai has saved me countless hours on writing marketing copy. The quality is surprisingly good and it's super easy to use.",
    date: "2023-05-10",
  },
  {
    id: "r2",
    toolId: "1",
    author: "Sarah J.",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026705d",
    rating: 4,
    title: "Very helpful for brainstorming",
    comment: "While I still do a final edit, it's an incredible tool for overcoming writer's block and generating ideas.",
    date: "2023-05-12",
  },
  {
    id: "r3",
    toolId: "2",
    author: "Artistic Alex",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026706d",
    rating: 5,
    title: "Mind-blowing visuals",
    comment: "The images Midjourney creates are out of this world. It has completely transformed my creative process.",
    date: "2023-06-01",
  },
  {
    id: "r4",
    toolId: "6",
    author: "Content Chloe",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026707d",
    rating: 5,
    title: "The best AI writer, period.",
    comment: "I've tried them all, and Jasper is in a league of its own. The Brand Voice feature is incredible and the output quality is top-notch. It's a core part of our content workflow now.",
    date: "2023-08-20",
  },
  {
    id: "r5",
    toolId: "6",
    author: "Ben Carter",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026708d",
    rating: 5,
    title: "Worth every penny",
    comment: "The speed at which we can now produce high-quality blog content is insane. Jasper has an incredible ROI for our business.",
    date: "2023-08-15",
  },
  {
    id: "r6",
    toolId: "3",
    author: "Productive Pete",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026709d",
    rating: 5,
    title: "Seamless Integration",
    comment: "Having AI right inside Notion is so convenient. It helps me summarize meeting notes and draft documents without ever leaving my workspace.",
    date: "2023-07-22",
  },
];

export const getToolBySlug = (slug: string) => tools.find(tool => tool.slug === slug);
export const getReviewsByToolId = (toolId: string) => reviews.filter(review => review.toolId === toolId);
