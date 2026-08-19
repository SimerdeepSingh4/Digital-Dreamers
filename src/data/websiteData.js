// Import Team Assets
import sagrikaImg from '../assets/About us/Sagrika.png'
import bhartiImg from '../assets/About us/Bharti.png'
import rohitImg from '../assets/About us/Rohit.png'
import paulImg from '../assets/About us/Paul.png'
import adityaImg from '../assets/About us/Aditya.png'
import rishabImg from '../assets/About us/Rishab.png'

// Import Service Assets
import videoServiceImg from '../assets/Our services/video.png'
import micServiceImg from '../assets/Our services/Mic.png'
import cameraServiceImg from '../assets/Our services/camera.png'
import laptopServiceImg from '../assets/Our services/laptop.png'

// Import Common Assets
import phoneReceiverImg from '../assets/contact/contact.png'

// Import Client A Assets
import clientABefore from '../assets/ClientA/image48.jpeg'
import clientAAfter from '../assets/ClientA/image49.jpeg'
import clientAReel1 from '../assets/ClientA/image53.jpeg'
import clientAReel2 from '../assets/ClientA/image54.jpeg'
import clientAReel3 from '../assets/ClientA/image55.jpeg'

// Import Client B Assets
import clientBBefore from '../assets/ClientB/image57.jpeg'
import clientBAfter from '../assets/ClientB/image58.jpeg'
import clientBReel1 from '../assets/ClientB/image66.png'
import clientBReel2 from '../assets/ClientB/image67.png'
import clientBReel3 from '../assets/ClientB/image62.jpeg'

// Import Client C Assets
import clientCBefore from '../assets/ClientC/image68.jpeg'
import clientCAfter from '../assets/ClientC/image69.jpeg'
import clientCReel1 from '../assets/ClientC/image77.png'
import clientCReel2 from '../assets/ClientC/image78.png'
import clientCReel3 from '../assets/ClientC/image73.jpeg'

// Import Client D Assets
import clientDBefore from '../assets/ClientD/image79.jpeg'
import clientDAfter from '../assets/ClientD/image80.jpeg'
import clientDReel1 from '../assets/ClientD/image84.png'
import clientDReel2 from '../assets/ClientD/image85.png'
import clientDReel3 from '../assets/ClientD/image83.jpeg'

// Import Achievement Assets
import ach1 from '../assets/achievements/image1.png'
import ach2 from '../assets/achievements/image2.png'
import ach3 from '../assets/achievements/image3.png'
import ach4 from '../assets/achievements/image4.png'

// Import Past Client Logos
import clientLogo19 from '../assets/Past clients/image19.png'
import clientLogo20 from '../assets/Past clients/image20.jpeg'
import clientLogo21 from '../assets/Past clients/image21.png'
import clientLogo22 from '../assets/Past clients/image22.jpeg'
import clientLogo23 from '../assets/Past clients/image23.jpeg'
import clientLogo24 from '../assets/Past clients/image24.png'
import clientLogo25 from '../assets/Past clients/image25.jpeg'
import clientLogo26 from '../assets/Past clients/image26.jpeg'
import clientLogo27 from '../assets/Past clients/image27.png'
import clientLogo28 from '../assets/Past clients/image28.png'
import clientLogo29 from '../assets/Past clients/image29.jpeg'
import clientLogo30 from '../assets/Past clients/image30.jpeg'
import clientLogo31 from '../assets/Past clients/image31.jpeg'
import clientLogo32 from '../assets/Past clients/image32.jpeg'
import clientLogo33 from '../assets/Past clients/image33.png'
import clientLogo34 from '../assets/Past clients/image34.jpeg'
import clientLogo35 from '../assets/Past clients/image35.png'
import clientLogo36 from '../assets/Past clients/image36.png'
import clientLogo37 from '../assets/Past clients/image37.png'
import clientLogo38 from '../assets/Past clients/image38.png'
import clientLogo39 from '../assets/Past clients/image39.png'
import clientLogo40 from '../assets/Past clients/image40.png'

// Team Data (About Us)
export const teamMembers = [
  {
    id: 1,
    name: "SAGRIKA KAKKAR",
    role: "FOUNDER",
    image: sagrikaImg,
    badge: "FOUNDER"
  },
  {
    id: 2,
    name: "BHARTI MORYA",
    role: "SMM",
    image: bhartiImg,
    badge: "SMM"
  },
  {
    id: 3,
    name: "ROHIT SHARMA",
    role: "EDITOR",
    image: rohitImg,
    badge: "EDITOR"
  },
  {
    id: 4,
    name: "PAUL ABRAHAM",
    role: "VIDEOGRAPHER",
    image: paulImg,
    badge: "VIDEOGRAPHER"
  },
  {
    id: 5,
    name: "ADITYA RAJPUT",
    role: "EDITOR",
    image: adityaImg,
    badge: "EDITOR"
  },
  {
    id: 6,
    name: "RISHAB",
    role: "DESIGNER",
    image: rishabImg,
    badge: "DESIGNER"
  }
]

// Services Data (Our Services)
export const servicesList = [
  {
    id: "01",
    title: "SHORT-FORM VIDEOS",
    subtitle: "(TikTok, Reels, YT Shorts)",
    description: "Scroll-stopping short videos that capture attention, spark engagement, and grow your brand.",
    image: videoServiceImg,
    category: "Video Production",
    iconType: "clapper"
  },
  {
    id: "02",
    title: "LONG-FORM VIDEOS",
    subtitle: "(Podcasts, Youtube Videos)",
    description: "In-depth videos and podcasts that educate, entertain, and build a stronger connection with your audience.",
    image: micServiceImg,
    category: "Podcasts & YouTube",
    iconType: "monitor"
  },
  {
    id: "03",
    title: "SHOOTS AND VIDEO-GRAPHY",
    subtitle: "Product Photography and Videography",
    description: "High-quality photo and video content that showcase your products, people, and brand in the best light.",
    image: cameraServiceImg,
    category: "Commercial Shoots",
    iconType: "camera"
  },
  {
    id: "04",
    title: "GRAPHIC DESIGNING",
    subtitle: "Logo Designing, Branding and Social Media Creatives",
    description: "Creative designs that build your brand identity and make your content visually impactful.",
    image: laptopServiceImg,
    category: "Branding & Visuals",
    iconType: "pen"
  },
  {
    id: "05",
    title: "WEBSITE DEVELOPMENT",
    subtitle: "Website development and Maintenance of existing ones",
    description: "Build fast, responsive, and user-friendly websites that represent your brand and deliver results.",
    category: "Web & Tech",
    iconType: "code"
  },
  {
    id: "06",
    title: "META ADS",
    subtitle: "Facebook and Instagram meta ads",
    description: "High-converting paid advertising campaigns that drive targeted traffic and generate consistent leads.",
    category: "Performance Marketing",
    iconType: "meta"
  }
]

// Past Clients (Grid with actual client assets)
export const pastClients = [
  {
    id: 1,
    name: "ALLUREX",
    sub: "THE ESSENCE OF LUXURY",
    logoImg: clientLogo29
  },
  {
    id: 2,
    name: "SETHI JEWELLERS",
    sub: "SINCE 1984",
    logoImg: clientLogo35
  },
  {
    id: 3,
    name: "RIHAS",
    sub: "CHOCOLATES & NUTS",
    logoImg: clientLogo39
  },
  {
    id: 4,
    name: "ORGAHENNA",
    sub: "ORGANIC BEAUTY",
    logoImg: clientLogo36
  },
  {
    id: 5,
    name: "THE CRICKET STUDIO",
    sub: "SPORTS APPAREL",
    logoImg: clientLogo23
  },
  {
    id: 6,
    name: "VERTE FOODS",
    sub: "FINEST GRAINS",
    logoImg: clientLogo38
  },
  {
    id: 7,
    name: "REGAL PIPES",
    sub: "SATHI HAR GHAR KA",
    logoImg: clientLogo21
  },
  {
    id: 8,
    name: "TEA TOWN",
    sub: "HARRISONS MALAYALAM",
    logoImg: clientLogo19
  },
  {
    id: 9,
    name: "INDIAN KADAK CHAI",
    sub: "AUTHENTIC CHAI",
    logoImg: clientLogo24
  },
  {
    id: 10,
    name: "WEDDING GRAM",
    sub: "CINEMATIC STORIES",
    logoImg: clientLogo27
  }
]

// Extra partner logos from Past clients asset folder for marquee/ticker
export const brandLogos = [
  clientLogo19,
  clientLogo20,
  clientLogo21,
  clientLogo22,
  clientLogo23,
  clientLogo24,
  clientLogo25,
  clientLogo26,
  clientLogo27,
  clientLogo28,
  clientLogo33
]

// Selected Projects / Portfolio Projects
export const portfolioProjects = [
  {
    id: "01",
    clientName: "CLIENT A",
    category: "INTERIOR STYLING BRAND",
    tagline: "Interior Styling Brand",
    description: "A premium interior styling brand focused on creating warm, harmonious, and beautifully balanced living spaces. We helped them strengthen their digital presence and attract the right audience through strategic content and targeted advertising.",
    deliverables: [
      "Social Media Management",
      "Content Strategy & Creation",
      "Professional Photo & Video Shoots",
      "Meta Ads & Lead Generation"
    ],
    stats: [
      { label: "INCREASE IN REACH", value: "148%", icon: "eye" },
      { label: "TOTAL VIEWS", value: "5.8M", icon: "heart" },
      { label: "INCREASE IN ENGAGEMENT", value: "92%", icon: "send" },
      { label: "QUALITY LEADS GENERATED", value: "740+", icon: "user" }
    ],
    beforeScreen: clientABefore,
    afterScreen: clientAAfter,
    topReels: [
      {
        title: "Things Guests Notice First When They Enter Your Home",
        views: "112K",
        viewsLabel: "112K Views",
        bgImg: clientAReel1,
        subtitle: "Interior Styling Tip"
      },
      {
        title: "A Premium Renovation",
        views: "98K",
        viewsLabel: "98K Views",
        bgImg: clientAReel2,
        subtitle: "Luxury Transformation"
      },
      {
        title: "Designing Spaces That Feel Like You",
        views: "76K",
        viewsLabel: "76K Views",
        bgImg: clientAReel3,
        subtitle: "Client Showcase"
      }
    ]
  },
  {
    id: "02",
    clientName: "CRAVE COOKIES",
    category: "ARTISAN DESSERT BRAND",
    tagline: "Dessert & Bakery Brand",
    description: "A viral gourmet cookie boutique needing mouthwatering visual storytelling to dominate local dessert deliveries and nationwide gift packs. We overhauled their visual aesthetic, reels pacing, and UGC creators network.",
    deliverables: [
      "Viral Food Videography",
      "Meta Ads Campaign Scaling",
      "Influencer Gifting Collabs",
      "Product Packaging Creative"
    ],
    stats: [
      { label: "INCREASE IN SALES", value: "215%", icon: "eye" },
      { label: "VIRAL REEL VIEWS", value: "4.2M", icon: "heart" },
      { label: "REPEAT ORDERS RATE", value: "68%", icon: "send" },
      { label: "DELIVERY ORDERS", value: "1,200+", icon: "user" }
    ],
    beforeScreen: clientBBefore,
    afterScreen: clientBAfter,
    topReels: [
      {
        title: "Melting hearts, one cookie at a time.",
        views: "140K",
        viewsLabel: "140K Views",
        bgImg: clientBReel1,
        subtitle: "Signature Cookie Reveal"
      },
      {
        title: "Freshly Baked Every Single Hour",
        views: "125K",
        viewsLabel: "125K Views",
        bgImg: clientBReel2,
        subtitle: "Kitchen Behind The Scenes"
      },
      {
        title: "Gooey Chocolate Lava Explosion",
        views: "94K",
        viewsLabel: "94K Views",
        bgImg: clientBReel3,
        subtitle: "Dessert ASMR"
      }
    ]
  },
  {
    id: "03",
    clientName: "SETHI JEWELLERS",
    category: "LUXURY JEWELLERY BRAND",
    tagline: "Fine Jewellery Since 1990",
    description: "A heritage family jewellery house seeking modern digital elegance to attract young brides and high-net-worth buyers without losing their 30-year legacy of royal craft and authenticity.",
    deliverables: [
      "Cinematic Jewellery Shoots",
      "Bridal Campaign Strategy",
      "High-Value Lead Funnels",
      "Catalog Design & Retouching"
    ],
    stats: [
      { label: "BRIDAL INQUIRIES", value: "185%", icon: "eye" },
      { label: "CAMPAIGN REACH", value: "6.4M", icon: "heart" },
      { label: "STORE FOOTFALL UPLIFT", value: "74%", icon: "send" },
      { label: "HIGH-TICKET LEADS", value: "520+", icon: "user" }
    ],
    beforeScreen: clientCBefore,
    afterScreen: clientCAfter,
    topReels: [
      {
        title: "Timeless beauty, crafted to shine.",
        views: "160K",
        viewsLabel: "1.6M Views",
        bgImg: clientCReel1,
        subtitle: "Polki Bridal Set"
      },
      {
        title: "The Royal Emerald Choker",
        views: "138K",
        viewsLabel: "1.3M Views",
        bgImg: clientCReel2,
        subtitle: "Heritage Craftsmanship"
      },
      {
        title: "Diamond Solitaires That Speak",
        views: "110K",
        viewsLabel: "1.1M Views",
        bgImg: clientCReel3,
        subtitle: "Engagement Season"
      }
    ]
  },
  {
    id: "04",
    clientName: "GURMEENA SILVER",
    category: "CONTEMPORARY SILVER JEWELLERY",
    tagline: "Silver Jewellery Brand",
    description: "An everyday luxury 925 sterling silver brand aiming to transition from offline wholesale into a thriving Direct-to-Consumer powerhouse with pan-India shipping and viral styling reels.",
    deliverables: [
      "D2C Ad Creative System",
      "Daily Styling Lookbooks",
      "Influencer Outreach",
      "Shopify Store Optimization"
    ],
    stats: [
      { label: "D2C REVENUE GROWTH", value: "310%", icon: "eye" },
      { label: "ORGANIC REEL REACH", value: "3.9M", icon: "heart" },
      { label: "ROAS ON META ADS", value: "4.8x", icon: "send" },
      { label: "PAN-INDIA ORDERS", value: "3,400+", icon: "user" }
    ],
    beforeScreen: clientDBefore,
    afterScreen: clientDAfter,
    topReels: [
      {
        title: "Elegance in every single detail.",
        views: "110K",
        viewsLabel: "1.1M Views",
        bgImg: clientDReel1,
        subtitle: "Minimalist Silver"
      },
      {
        title: "3 Ways To Style Silver Hoops",
        views: "95K",
        viewsLabel: "950K Views",
        bgImg: clientDReel2,
        subtitle: "Everyday Styling"
      },
      {
        title: "Oxidised Silver Statement Rings",
        views: "88K",
        viewsLabel: "880K Views",
        bgImg: clientDReel3,
        subtitle: "Festive Must-Haves"
      }
    ]
  }
]

// Achievements Data (Crossed 1M+ Views)
export const achievementVideos = [
  {
    id: 1,
    title: "Small changes, big difference.",
    views: "1.2M",
    img: ach3,
    caption: "Interior Design Transformation"
  },
  {
    id: 2,
    title: "Melting hearts, one cookie at a time.",
    views: "1.4M",
    img: clientBReel1,
    caption: "Artisan Dessert Viral Reel"
  },
  {
    id: 3,
    title: "Timeless beauty, crafted to shine.",
    views: "1.6M",
    img: ach1,
    caption: "Jewellery Showcase Masterpiece",
    isCenter: true
  },
  {
    id: 4,
    title: "Elegance in every detail.",
    views: "1.1M",
    img: ach2,
    caption: "Contemporary Silver Styling"
  },
  {
    id: 5,
    title: "Traditional taste, every celebration.",
    views: "1.3M",
    img: ach4,
    caption: "Authentic Sweets & Delicacies"
  }
]

export const achievementStats = [
  {
    number: "1M+",
    label: "Total Views Crossed",
    icon: "eye"
  },
  {
    number: "3500+",
    label: "Content Pieces Created",
    icon: "play"
  },
  {
    number: "75+",
    label: "Brands Trust Us",
    icon: "heart"
  },
  {
    number: "10+",
    label: "International Clients",
    icon: "globe"
  }
]

// Testimonials Data
export const testimonials = [
  {
    id: 1,
    client: "CLIENT A",
    category: "Interior Styling",
    rating: 5,
    logoLetter: "A",
    text: "Digital Dreamers completely transformed our social media presence. The content, strategy, and creativity they bring to the table is exceptional. Highly recommended!"
  },
  {
    id: 2,
    client: "CRAVE COOKIES",
    category: "Dessert Brand",
    rating: 5,
    logoLetter: "Crave",
    text: "The team understands our brand so well and creates content that truly connects. Our engagement and sales have grown tremendously since we started working with them."
  },
  {
    id: 3,
    client: "SETHI JEWELLERS",
    category: "Jewellery Brand",
    rating: 5,
    logoLetter: "SJ",
    text: "Professional, creative, and result-driven! Digital Dreamers helped us reach a wider audience and build a strong online presence. Their shoots and campaigns are top-notch."
  },
  {
    id: 4,
    client: "GURMEENA SILVER JEWELLERY",
    category: "Jewellery Brand",
    rating: 5,
    logoLetter: "G",
    text: "From content creation to paid ads, everything is handled with perfection. We've seen incredible growth in brand awareness and customer engagement."
  },
  {
    id: 5,
    client: "CHANDIGARH MITHAIWALA",
    category: "Sweets & Snacks",
    rating: 5,
    logoLetter: "CM",
    text: "The Digital Dreamers team is young, dynamic, and full of amazing ideas. They made our brand stand out and brought our vision to life."
  }
]

export const testimonialHighlights = [
  { value: "75+", label: "Happy Clients" },
  { value: "10M+", label: "People Reached" },
  { value: "3500+", label: "Content Pieces Created" },
  { value: "10+", label: "Countries Served" }
]

// Contact Info
export const contactDetails = {
  phone: "+91 94590-81939",
  email: "reachdigitaldreamers@gmail.com",
  location: "Sector 127, Kharar, Mohali, Punjab",
  portfolio: "digitaldreamers.in",
  phoneImage: phoneReceiverImg
}
