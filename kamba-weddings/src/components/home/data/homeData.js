import {
    CheckCircleIcon,
    StarIcon,
    SettingsIcon,
    LinkIcon,
    UnlockIcon,
} from "@chakra-ui/icons";

export const features = [
    {
        title: "Event Styling Support",
        text: "MUCADO supports event styling, attire, beauty, and presentation with polished expertise.",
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
        title: "Event Memory Albums",
        text: "Curated post-event albums and thank-you notes powered by technology.",
        icon: CheckCircleIcon,
    },
];

export const pricingPlans = [
    {
        name: "Starter",
        price: "K1,000",
        description: "Perfect for hosts starting their event plan",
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
        description: "Enhanced planning with beautiful event invitations",
        features: [
            "Everything in Starter",
            "Custom Event Invitations",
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
        description: "The complete event experience with guest portal",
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
        role: "Happy Hosts",
        avatar: "https://bit.ly/dan-abramov",
        content:
            "MUCADO made our dream a reality. The attention to detail and digital tools were a lifesaver!",
    },
    {
        name: "Mutale & Bwalya",
        role: "Celebration Hosts",
        avatar: "https://bit.ly/kent-c-dodds",
        content:
            "The styling support was exceptional. I felt fully taken care of on the event day. Thank you, MUCADO!",
    },
    {
        name: "Aisha & David",
        role: "Grateful Hosts",
        avatar: "https://bit.ly/ryan-florence",
        content:
            "Planning was seamless and stress-free. We loved the guest experience features.",
    },
];
