import {
    CheckCircleIcon,
    StarIcon,
    SettingsIcon,
    LinkIcon,
    CheckIcon,
    UnlockIcon,
} from "@chakra-ui/icons";

export const features = [
    {
        title: "Expert Bridal Styling",
        text: "Kamba leads styling, gowns, makeup, nails, and hair services with glamorous expertise.",
        icon: StarIcon,
    },
    {
        title: "Digital Planning Tools",
        text: "Comprehensive planning with checklist, budget tracking, and guest management.",
        icon: SettingsIcon,
    },
    {
        title: "Revolutionary Guest Portal",
        text: "Live photo sharing, real-time timeline updates, QR code access, and instant memory creation for all your guests.",
        icon: LinkIcon,
    },
    {
        title: "Wedding Memory Albums",
        text: "Curated post-wedding albums and thank-you notes powered by technology.",
        icon: CheckCircleIcon,
    },
];

export const pricingPlans = [
    {
        name: "Starter",
        price: "K1,000",
        description: "Perfect for couples starting their wedding journey",
        features: [
            "Planning Dashboard Access",
            "Basic Checklist Management",
            "Budget Tracking Tools",
            "Guest List Management",
            "Mobile-Responsive Design",
        ],
        icon: SettingsIcon,
        colorScheme: "gray",
        popular: false,
    },
    {
        name: "Basic",
        price: "K2,500",
        description: "Enhanced planning with beautiful wedding cards",
        features: [
            "Everything in Starter",
            "Custom Wedding Cards",
            "Digital Invitations",
            "RSVP Management",
            "Advanced Task Categories",
            "Budget Analytics",
        ],
        icon: StarIcon,
        colorScheme: "brand",
        popular: true,
    },
    {
        name: "Pro",
        price: "K3,200",
        description: "The complete wedding experience with guest portal",
        features: [
            "Everything in Basic",
            "Interactive Guest Portal",
            "Real-Time Photo Sharing",
            "QR Code Access",
            "Live Timeline Updates",
            "Auto-Generated Albums",
            "Priority Support",
        ],
        icon: UnlockIcon,
        colorScheme: "gold",
        popular: false,
    },
];

export const testimonials = [
    {
        name: "Thandiwe & Chileshe",
        role: "Happy Couple",
        avatar: "https://bit.ly/dan-abramov",
        content:
            "Kamba Weddings made our dream a reality. The attention to detail and digital tools were a lifesaver!",
    },
    {
        name: "Mutale & Bwalya",
        role: "Newlyweds",
        avatar: "https://bit.ly/kent-c-dodds",
        content:
            "The bridal styling was exceptional. I felt like a queen on my wedding day. Thank you, Kamba!",
    },
    {
        name: "Aisha & David",
        role: "Grateful Couple",
        avatar: "https://bit.ly/ryan-florence",
        content:
            "Planning was seamless and stress-free. We loved the guest experience features.",
    },
];
