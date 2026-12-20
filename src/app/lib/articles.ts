export type Article = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  tldr: string;
  points: string[];
  verdict?: string;
  url: string;
  source: string;
  image: string;
};

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1200`;

export const THOUGHTS: Article[] = [
  {
    slug: "shared-responsibility-model-real-breaches",
    date: "Dec 17, 2026",
    title: "The shared responsibility model, explained with real breaches",
    excerpt:
      "Where the cloud provider's responsibility ends, where yours begins, and what real breaches teach about the line.",
    tldr: "AWS secures the cloud itself: data centers, hardware, network, and the host layer. You secure what you put in it: your data, your access rules, your configuration. The model is a liability boundary, and most breaches live on the customer side of that one-word difference, of versus in.",
    points: [
      "Security of the cloud is what AWS operates.",
      "Security in the cloud is what you configure, and it is where breaches usually happen.",
      "IAM and bucket settings are not exam filler, they are the boundary in practice.",
    ],
    url: "https://builder.aws.com/content/3NcOe4H1ZVXCSib7UnqyMKzH6Zv/the-shared-responsibility-model-explained-with-real-breaches",
    source: "AWS Builder Center",
    image: U("1544197150-b99a580bb7a8"),
  },
  {
    slug: "rag-done-right",
    date: "Dec 16, 2026",
    title:
      "RAG done right: chunking, embeddings, and evaluating retrieval before you blame the model",
    excerpt:
      "Chunking, embeddings, and evaluating retrieval before blaming the model for a bad answer.",
    tldr: "Most beginner RAG demos fail quietly: the model answers fluently, the answer is wrong, and everyone blames the model. Usually the model never saw the right text. Retrieval failed first, and generation covered for it with confidence. Fix chunking, embeddings, and retrieval evaluation before touching the model.",
    points: [
      "A fluent wrong answer usually means retrieval failed first.",
      "Chunking decides what the model can ever see.",
      "Evaluate retrieval on its own, before judging generation.",
    ],
    url: "https://builder.aws.com/content/3NYKwopREoeZhdpK1KJOiIekibg/rag-done-right-chunking-embeddings-and-evaluating-retrieval-before-you-blame-the-model",
    source: "AWS Builder Center",
    image: U("1507842217343-583bb7270b66"),
  },
  {
    slug: "bedrock-agents-under-the-hood",
    date: "Dec 15, 2026",
    title: "How Bedrock Agents actually work under the hood",
    excerpt: "A plain look at how Bedrock Agents work under the hood.",
    tldr: "A chatbot produces text. An agent produces text, decides the text is not enough, calls something real, reads the result, and only then answers. That loop, with action groups and orchestration around it, is the whole product. Everything else is plumbing.",
    points: [
      "An agent is a loop, not a smarter chatbot.",
      "Action groups are what the model is allowed to reach.",
      "The same model does different jobs based on its tools and knowledge base.",
    ],
    url: "https://builder.aws.com/content/3NWL55PQZKFa3timrwbfO4U1pWY/how-bedrock-agents-actually-work-under-the-hood",
    source: "AWS Builder Center",
    image: U("1485827404703-89b55fcc595e"),
  },
  {
    slug: "ec2-windows-server-hands-on",
    date: "Dec 14, 2026",
    title:
      "EC2 hands-on: launching, securing, and killing a Windows Server instance without breaking anything",
    excerpt:
      "Launching, securing, and killing a Windows Server instance without breaking anything.",
    tldr: "Launching EC2 takes three clicks if you accept every default, and that is the problem. The defaults are not a configuration, they are the absence of one. The launch wizard is seven decisions, and the lifecycle after it, running, stopped, terminated, decides what you keep paying for.",
    points: [
      "Treat the launch wizard as seven decisions, not three clicks.",
      "Secure access at launch, not after the instance is live.",
      "Stopped is not terminated, and storage can keep billing.",
    ],
    url: "https://builder.aws.com/content/3NTVu2IPQb12DQ7MAbxkBGomvuI/ec2-hands-on-launching-securing-and-killing-a-windows-server-instance-without-breaking-anything",
    source: "AWS Builder Center",
    image: U("1558494949-ef010cbdcc31"),
  },
  {
    slug: "cloud-101-seven-core-services",
    date: "Dec 14, 2026",
    title: "Cloud 101's 7 core services in plain English",
    excerpt: "The seven core cloud services, explained in plain English.",
    tldr: "Seven services carry most of the cloud: S3 stores files in buckets, EC2 runs servers, VPC is your private network, RDS runs databases, IAM decides who can do what, Lambda runs code without servers, and CloudWatch watches all of it. Learn how they fit together and the rest stops looking random.",
    points: [
      "S3, EC2, VPC, RDS, IAM, Lambda, CloudWatch.",
      "Each service has one plain job.",
      "The value is seeing how they fit together in one system.",
    ],
    url: "https://builder.aws.com/content/3NSHFjCZhsK5IXohIbyvpfsIITm/cloud-101s-7-core-services-in-plain-english",
    source: "AWS Builder Center",
    image: U("1451187580459-43490279c0fa"),
  },
];

export const FIELD_NOTES: Article[] = [
  {
    slug: "tellbreak-replays-you-can-trust",
    date: "Dec 2026",
    title: "Tellbreak: replays you can trust, within honest limits",
    excerpt:
      "Devpost writeup for Tellbreak: Seat Duel, the 60-second seeded booth game.",
    tldr: "Tellbreak is a 60-second, three-lane read-and-counter arcade game built for event booths. Every player faces the same seeded challenge, feints arrive in the final 10 seconds, and the champion is a validated replay, so the score you chase is one a real run actually produced.",
    points: [
      "Same seeded challenge for every player, so scores compare fairly.",
      "Feints in the final 10 seconds punish guessing.",
      "The champion ghost is a validated replay, within honest limits.",
    ],
    url: "https://devpost.com/software/tellbreak-seat-duel",
    source: "Devpost",
    image:
      "https://raw.githubusercontent.com/joshwilsonwill-boop/tellbreak/main/docs/screenshots/03-gameplay-telegraph.png",
  },
  {
    slug: "s3-simulation-three-controls",
    date: "Dec 11, 2026",
    title:
      "The S3 simulation taught me three controls beginners mix up: versioning, bucket policies, and presigned URLs",
    excerpt:
      "Versioning, bucket policies, and presigned URLs are three different controls. The simulation made that concrete.",
    tldr: "Versioning, bucket policies, and presigned URLs solve three different problems, and confusing them is how buckets end up public. Versioning is your undo button, not your lock. A bucket policy decides who can reach the bucket. A presigned URL lends temporary access to one object.",
    points: [
      "Versioning is recovery, not access control.",
      "Bucket policies decide who can reach the bucket at all.",
      "Presigned URLs lend temporary, narrow access.",
    ],
    url: "https://builder.aws.com/content/3NJzCD3M2XjkGMZ4t1toMmWMcN0/the-s3-simulation-taught-me-three-controls-beginners-mix-up-versioning-bucket-policies-and-presigned-urls",
    source: "AWS Builder Center",
    image: U("1553413077-190dd305871c"),
  },
  {
    slug: "simulearn-bedrock-agents",
    date: "Dec 11, 2026",
    title: "What SimuLearn taught me about building with Bedrock agents",
    excerpt:
      "What the SimuLearn exercises taught me about building with Bedrock agents.",
    tldr: "Ten SimuLearn trainings, ten business problems, each ending in a live console build, and almost none of the work was the model. The model was the easy part. Retrieval, tools, guardrails, and evaluation were the actual job of building Bedrock agents.",
    points: [
      "An agent is a model plus everything you bolt onto it.",
      "Knowledge bases ground answers in real documents.",
      "Guardrails and evaluation are part of the build, not polish.",
    ],
    url: "https://builder.aws.com/content/3NKOLGgblFahWafUS2SlyxDv4jS/what-simulearn-taught-me-about-building-with-bedrock-agents",
    source: "AWS Builder Center",
    image:
      "https://prod-assets.cosmic.aws.dev/a/3NKSfnFAFVXDaHa7WThJmfQIost/cove.webp",
  },
  {
    slug: "defense-in-depth-prompt-injection",
    date: "Dec 10, 2026",
    title: "Defense in Depth Against Prompt Injection",
    excerpt: "Notes on defense in depth against prompt injection.",
    tldr: "No single filter stops prompt injection, so the defense has to be layered: constrain what the model can reach, treat retrieved and user text as untrusted, validate outputs and tool calls, and keep a human or a hard rule between the model and anything irreversible.",
    points: [
      "Assume injected text will reach the model.",
      "Layer input, tool, and output controls, no single filter is enough.",
      "Keep irreversible actions behind validation or a human.",
    ],
    url: "https://builder.aws.com/content/3NGljOtGxtbxIkHjVYcSOUgh63J/defense-in-depth-against-prompt-injection",
    source: "AWS Builder Center",
    image: U("1510511459019-5dda7724fd87"),
  },
];
