import React, { useState } from 'react'
import image1 from './assets/img/image1.webp'
import image2 from './assets/img/image2.webp'
import image3 from './assets/img/image3.webp'
import bgimage from './assets/img/bgimage.png'
import amber from './assets/img/biglogo.png'
import infra from './assets/img/infralogo.png'
import { motion } from 'framer-motion';
// import { Heart } from 'lucide-react';

import bgimg from './assets/img/building.webp'
import { Building2, Home, MapPin, Shield, Quote, TrendingUp, DollarSign, BarChart3, Store, Bus, Calendar, Award, File, CupSoda, Trophy, Leaf, User, Users, Heart, Star, Navigation, X, ArrowRight } from 'lucide-react';
import image11 from './assets/img/image11.webp';
import image12 from './assets/img/image12.webp';
// import PropertyCard from './PropertyCard.jsx'
import image13 from './assets/img/image13.webp';
import image14 from './assets/img/image14.webp';
import logo from './assets/img/Logo (1) 1.png'
import frame from './assets/img/frame.webp';
import image21 from './assets/img/image21.png';
import image22 from './assets/img/image22.png';
import image23 from './assets/img/image23.png';
import image24 from './assets/img/image24.png';
import image25 from './assets/img/image25.png';
import image26 from './assets/img/image26.png';
import image27 from './assets/img/image27.png';
import image28 from './assets/img/image28.png';
import image29 from './assets/img/image29.png';
import row11 from './assets/img/row11.png';
import row12 from './assets/img/row12.png';
import row13 from './assets/img/row13.png';
import buildingImage from './assets/img/AMBER.png'; // adjust path
import row21 from './assets/row/dsvklg9snbxg0nvcwn34.webp';
import row22 from './assets/row/ehpmxrln3fjjfrlvsywe.webp';
import row23 from './assets/row/ehpmxrln3fjjfrlvsywe.webp';
import row31 from './assets/row/hqokbnvkiotfv5hp2wva.webp';
import row32 from './assets/row/obxjwqjh6ifeis7q6uvq.webp';
import row33 from './assets/row/q0jdxkqzaq13ln9im9ff.webp';
import row41 from './assets/row/vmgcqqa5h0l7rzuvtiqj.webp';
import row42 from './assets/row/w1vdokwcvj4mchdqp2nx.webp';
import row43 from './assets/row/wor6al6qnglju0wlnshe.webp';
import {  Phone, Mail, Globe } from 'lucide-react';
// import groundfloor from './assets/img/groundfloor.png'
import ground from './assets/img/ground.webp'
import firstfloor from './assets/img/First Floor.webp'
import secthieigh from './assets/img/2nd, 5th & 8th Floors.webp'
import thisixnine from './assets/img/3rd, 6th & 9th Floors.webp'
import fourseven from './assets/img/4th & 7th Floors.webp'
import roof from './assets/img/Roof Plan.webp'
import onebhk from './assets/img/1bk.png'
import twobhk from './assets/img/2bhk.png'
import threebhk from './assets/img/3bhk.png'
import fourbhk from './assets/img/4bhk.png'
import { Link } from 'react-router-dom'
export default function Component() {
      const [activeFloor, setActiveFloor] = useState('ground');

       const benefitss = [
    {
      id: 1,
      title: "Immediate Cash Flow",
      description: "Start earning AED 500,000 monthly income from day one of ownership",
      icon: (
        <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_1105_307)">
<path d="M8.02067 29.8958L34.2707 24.0625V12.3958M8.02067 29.8958L0.729004 24.0625V12.3958M8.02067 29.8958V18.2292M8.02067 18.2292L0.729004 12.3958M8.02067 18.2292L34.2707 12.3958M0.729004 12.3958L26.979 6.5625L34.2707 12.3958M10.9373 13.8542L9.29671 14.2187M25.703 10.5729L24.0623 10.9375M11.2946 10.045L18.229 15.96V27.6267M16.848 8.81417L24.0623 14.665V26.3317M24.0623 23.415L34.2707 21.1458" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.229 24.7098L8.02067 26.979L0.729004 21.1457M24.0623 20.4982L34.2707 18.229" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.229 21.7932L8.02067 24.0623L0.729004 18.229" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.229 18.8767L8.02067 21.1458L0.729004 15.3125M34.2707 15.3125L24.0623 17.5817" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<clipPath id="clip0_1105_307">
<rect width="35" height="35" fill="white"/>
</clipPath>
</defs>
</svg>

      )
    },
    {
      id: 2,
      title: "Zero Vacancy Risk",
      description: "Fully leased property with secured 5-year lease agreement in place",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Residential + Retail Diversification",
      description: "Mixed-use asset reduces risk through diversified tenant base",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Freehold Ownership",
      description: "Complete ownership rights with no restrictions on foreign investors",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Strong Exit Optionality",
      description: "Sell as a whole or exit unit-by-unit based on market conditions",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: 6,
      title: "Dubai's Tax-Efficient Structure",
      description: "No property tax, capital gains tax, or income tax on rental earnings",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    }
  ];
    const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Replace these coordinates with your actual location
  const latitude = 25.28667; // Sharjah coordinates
  const longitude = 55.40624;
  
  // Nearby places of interest
  // const nearbyPlaces = [
  //   { name: "Sharjah Airport", distance: "5 km", icon: "✈️" },
  //   { name: "City Centre Sharjah", distance: "3 km", icon: "🏬" },
  //   { name: "Al Majaz Waterfront", distance: "4 km", icon: "🌊" },
  //   { name: "Sharjah Corniche", distance: "6 km", icon: "🏖️" }
  // ];

  const openInGoogleMaps = () => {
    window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank');
  };

  const getDirections = () => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`, '_blank');
  };

   const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Living at AMBER is convenient, safe, and comfortable, with excellent facilities and professional management.",
      name: "Rohit Sonar",
      designation: "Family Apartment Tenant"
    },
    {
      id: 2,
      rating: 5,
      text: "Owning multiple units here was seamless. Professional management and individual unit deeds make this a worry free property investment.",
      name: "Niket Bhallerao",
      designation: "Bulk Residential Investor"
    },
    {
      id: 3,
      rating: 5,
      text: "AMBER is a hassle-free, income producing investment. Fully managed tenants, maintenance and strong rental returns. It's a turnkey opportunity in a prime Dubai location.",
      name: "Tejas Khairnar",
      designation: "UK-based Property Investor"
    }
  ];
  const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 100 
  },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

   const propertyList = [
    {
      id: 1,
      image: onebhk,
      title: "1 BHK Apartment",
      area: "Ranging from 686 sq. ft. to 1,123 sq. ft.",
      units: "45 Units",
      badge: "1 BHK",
      marginTop: "0px"
    },
    {
      id: 2,
      image: twobhk,
      title: "2 BHK Apartment",
      area: "Ranging from 1144 sq. ft. to 1435 sq. ft.",
      units: "32 Units",
      badge: "2 BHK",
      marginTop: "80px"
    },
    {
      id: 3,
      image: threebhk,
      title: "3 BHK Apartment",
      area: "Ranging from 1435 sq. ft. to 1823 sq. ft.",
      units: "28 Units",
      badge: "3 BHK",
      marginTop: "160px"
    },
    {
      id: 4,
      image: fourbhk,
      title: "Retail Shops",
      area: "Usp 5132 sq. ft.",
      units: "12 Units",
      badge: "SHOPS",
      marginTop: "240px"
    }
  ];
const services = [
    {
      id: 1,
      title: "Rental Management",
      description: "Professional tenant relations, lease renewals, and payment collection",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.1665 13.9957H4.66537C5.28401 13.9957 5.87731 14.2414 6.31475 14.6789C6.75219 15.1163 6.99795 15.7096 6.99795 16.3283V19.8271C6.99795 20.4458 6.75219 21.0391 6.31475 21.4765C5.87731 21.9139 5.28401 22.1597 4.66537 22.1597H3.49908C2.88044 22.1597 2.28714 21.9139 1.8497 21.4765C1.41226 21.0391 1.1665 20.4458 1.1665 19.8271V11.6631C1.1665 8.87923 2.27239 6.20938 4.24089 4.24089C6.20938 2.27239 8.87923 1.1665 11.6631 1.1665C14.447 1.1665 17.1168 2.27239 19.0853 4.24089C21.0538 6.20938 22.1597 8.87923 22.1597 11.6631V19.8271C22.1597 20.4458 21.9139 21.0391 21.4765 21.4765C21.0391 21.9139 20.4458 22.1597 19.8271 22.1597H18.6608C18.0422 22.1597 17.4489 21.9139 17.0115 21.4765C16.574 21.0391 16.3283 20.4458 16.3283 19.8271V16.3283C16.3283 15.7096 16.574 15.1163 17.0115 14.6789C17.4489 14.2414 18.0422 13.9957 18.6608 13.9957H22.1597" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


      )
    },
    {
      id: 2,
      title: "Operations & Maintenance",
      description: "Building upkeep, repairs, and facility management",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      )
    },
    {
      id: 3,
      title: "Tenant Handling",
      description: "24/7 support, complaint resolution, and tenant satisfaction",
      icon: (
       <Users />
      )
    },
    {
      id: 4,
      title: "Performance Monitoring",
      description: "Regular reporting, financial tracking, and asset optimization",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.49902 3.49902V22.1596C3.49902 22.7783 3.74478 23.3716 4.18222 23.809C4.61966 24.2465 5.21296 24.4922 5.8316 24.4922H24.4922" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20.9932 19.8269V10.4966" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M15.1616 19.827V5.83154" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.33008 19.827V16.3281" stroke="white" stroke-width="2.33258" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      )
    }
  ];
    const benefits = [
    {
      icon: TrendingUp,
      title: "Strong Rental Demand",
      description: "Consistent high occupancy rates with attractive rental yields"
    },
    {
      icon: Shield,
      title: "0% Tax Benefits",
      description: "No property tax or capital gains tax on investments"
    },
    {
      icon: Globe,
      title: "100% Foreign Ownership",
      description: "Full freehold ownership rights for international investors"
    },
    {
      icon: Building2,
      title: "Stable Economy",
      description: "Robust economic growth backed by diversified sectors"
    },
    {
      icon: DollarSign,
      title: "USD-Pegged Currency",
      description: "Currency stability and protection against volatility"
    }
  ];
   const floors = [
    { id: 'ground', label: 'Ground Floor' },
    { id: 'first', label: 'First Floor' },
    { id: 'second', label: '2nd, 5th & 8th Floors' },
    { id: 'fourth', label: '4th & 7th Floors' },
    { id: 'third', label: '3rd, 6th & 9th Floors' },
    { id: 'roof', label: 'Roof Plan' }
  ];

  // Placeholder images - replace these with your actual floor plan images
  const floorImages = {
    ground: ground,
    first: firstfloor,
    second: secthieigh,
    fourth: fourseven,
    third: thisixnine,
    roof: roof
  };
  const statss = [
    {
      value: "AED 100 Million",
      label: "Total Sale Price"
    },
    {
      value: "AED 6 Million",
      label: "Gross Annual Income"
    },
   
    {
      value: "6%",
      label: "Gross Rental Yield"
    },
    {
      value: "Fully Leased",
      label: "Lease Status"
    },
   
  ];
   const stats = [
    {
      value: "5-7%",
      label: "Average Rental Yield"
    },
    {
      value: "10-15%",
      label: "Annual Appreciation"
    },
    {
      value: "#1",
      label: "Global Investment Hub"
    }
  ];
    const highlights = [
    {
      number: "1",
      title: "Structure",
      description: "Multi-floor Residential Tower",
      detail: "Total 79,282 sq. ft."
    },
    {
      number: "2",
      title: "Asset Mix",
      description: "Retail Shops, 1 BR, 2 BR, &",
      detail: "3 BR Spacious Apartments"
    },
    {
      number: "3",
      title: "Accessibility",
      description: "Major Transport Links, Markets &",
      detail: "business districts within Walking Distance"
    },
    {
      number: "4",
      title: "Parking",
      description: "Dedicated Parking for",
      detail: "Residents One Space per Unit"
    }
  ];
  const properties = [
    {
      images: [row11, row12, row13],
      title: "Retail Shops",
      units: "7 Units",
      location: "Ground Floor",
      sizeRange: "398 – 1,155 sq. ft.",
      price: "From AED 60,000",
      titleColor: "bg-red-700"
    },
    {
      images: [row21, row22, row23],
      title: "1 BHK Apartment",
      units: "45 Units",
      location: "1st to 9th Floor",
      sizeRange: "Ranging from 686 sq. ft. to 1,123 sq. ft.",
      price: "From AED 60,000",
      titleColor: "bg-red-700"
    },
    {
      images: [row31, row32, row33],
      title: "2 BHK Apartment",
      units: "18 Units",
      location: "1st to 9th Floor",
      sizeRange: "Ranging from 1,184 sq. ft. to 1,946 sq. ft.",
      price: "From AED 95,000",
      titleColor: "bg-red-700"
    },
    {
      images: [row41, row42, row43],
      title: "3 BHK Apartment",
      units: "9 Units",
      location: "1st to 9th Floor",
      sizeRange: "Ranging from 1,435 sq. ft. to 1,542 sq. ft.",
      price: "From AED 115,000",
      titleColor: "bg-red-700"
    }
  ];
  const featuress = [
    {
      icon: MapPin,
      title: "Prime Connectivity",
      description: "Minutes from metro, airport, and downtown perfectly positioned for lifestyle and business"
    },
    {
      icon: TrendingUp,
      title: "Future-Focused Location",
      description: "Al Qusais is part of Dubai 2040 vision with massive infrastructure growth ahead"
    },
    {
      icon: DollarSign,
      title: "Value for Money",
      description: "Competitive pricing in a high-demand area with strong rental yields and appreciation"
    },
    {
      icon: BarChart3,
      title: "Massive Growth Potential",
      description: "Strategic location in a rapidly developing district with excellent long-term prospects"
    },
    {
      icon: Store,
      title: "Retail Convenience",
      description: "Ground-level shops bring daily essentials, cafes, and services right to your building"
    },
    {
      icon: Bus,
      title: "Easy Bus Access",
      description: "Multiple public transport options with bus stops and metro pickup services nearby"
    }
  ];
  const amenities = [
    {
      image: image21,
      title: "24/7 Security",
      description: "Round-the-clock protection & fire alarm systems"
    },
    {
      image: image22,
      title: "CCTV Surveillance",
      description: "Complete coverage with access control"
    },
    {
      image: image23,
      title: "Basement Parking",
      description: "Secure covered parking for all residents"
    },
    {
      image: image24,
      title: "Lift Access",
      description: "High-speed elevators to all floors"
    },
    {
      image: image25,
      title: "Proposed Gym",
      description: "State-of-the-art fitness facilities"
    },
    {
      image: image26,
      title: "Party Hall",
      description: "Community space for gatherings"
    },
    {
      image: image27,
      title: "Ground Floor Retail",
      description: "Convenience at your doorstep"
    },
    {
      image: image28,
      title: "Healthcare Nearby",
      description: "Schools & medical facilities in proximity"
    },
    {
      image: image29,
      title: "Metro Pickup",
      description: "Easy bus access & metro connectivity"
    }
  ];

    const features = [
    {
      icon: Building2,
      title: "A Vision Beyond Walls",
      description: "Amber is a mixed-use building by 1XL Infra, created to bring together modern living, commercial activity, and community convenience under one roof.",
      color: "text-white"
    },
    {
      icon: MapPin,
      title: "Strategically Located",
      description: "Situated in Al Qusais Industrial Area, providing easy access to business districts and major lifestyle destinations for both residents and commercial occupants.",
      color: "text-white"
    },
    {
      icon: Home,
      title: "More Than a Building",
      description: "Fully furnished 1 BHK, 2 BHK, and 3 BHK apartments complemented by dedicated retail and commercial spaces on the lower levels.",
      color: "text-white"
    },
    {
      icon: Shield,
      title: "Built on the 1XL Philosophy",
      description: "Guided by Trust, Growth, Integrity, and Sustainability at every stage of design and development.",
      color: "text-white"
    }
  ];
  const locations = [
    {
      image: image11,
      title: "Al Qusais Metro",
      time: "10 min",
      description: "Quick access to Dubai Metro"
    },
    {
      image: image12,
      title: "DXB Airport",
      time: "15 min",
      description: "International connectivity"
    },
    {
      image: image13,
      title: "Airport Free Zone",
      time: "15 min",
      description: "Business hub proximity"
    },
    {
      image: image14,
      title: "Downtown Dubai",
      time: "25 min",
      description: "Heart of the city"
    }
  ];
  return (
    <div>
   <style>
{`
.underline-brush {
  position: relative;
  display: inline;
  padding-bottom: 0.15em;

  background-image: linear-gradient(#BE1F2E, #BE1F2E);
  background-repeat: no-repeat;
  background-position: 0 90%;
  background-size: 100% 0.12em;

  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

/* Medium screens */
@media (max-width: 1024px) {
  .underline-brush {
    background-size: 100% 0.09em;
    background-position: 0 92%;
  }
}

/* Small screens */
@media (max-width: 640px) {
  .underline-brush {
    background-size: 100% 0.08em;
    background-position: 0 94%;
  }
}
`}
</style>

       <section>
  <div className="relative w-full h-auto min-h-[100vh] lg:h-[1350px]">
    {/* Background */}
    <div
      className="absolute inset-0 bg-cover bg-center opacity-40 xl:opacity-95 lg:opacity-95"
      style={{ backgroundImage: `url(${bgimg})` }}
    >
      <div className="absolute inset-0 bg-yellow/90"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-0  xl:py-8 lg:py-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Logos */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-0 xl:gap-6 mb-2 lg:mb-20">
          <div className="bg-white px-4 py-1 xl:py-3 lg:py-3 sm:px-6 sm:py-4">
            <img src={amber} alt="Amber" className="h-12 sm:h-16 lg:h-20 xl:h-21 w-auto" />
          </div>

          {/* <div className="bg-white px-4 py-3 sm:px-6 sm:py-4">
            <img src={infra} alt="1XL Infra" className="h-12 sm:h-16 lg:h-20 w-auto" />
          </div> */}
        </div>

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-center text-[#002262] mb-10 xl:-mt-15 leading-tight">
          <span className='font-medium'>Acquire</span><span className="bg-[#FCBA01] font-medium px-2 xl:mx-1 rounded-lg">A Fully Leased,</span> Income
          <br />
          Producing <span className="underline-brush font-medium">Residential & Retail Tower</span>
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left */}
          <div className="text-center lg:text-left xl:mt-25">
            <p className="text-sm sm:text-base text-justify text-black xl:font-medium font-semibold xl:text-gray-700">
A fully operational residential and retail tower in a prime Dubai freehold community, delivering secured rental income from day one generating AED 6 million annually.</p>
        <button
  onClick={() => window.location.href = "https://amber.lp.infra.1xl.com/questions/"}
  className="mt-6 cursor-pointer bg-[#0F2C59] hover:text-[#0F2C59] hover:bg-[#FCBA01] text-white lg:px-6 md:px-6 px-26 xl:px-6 py-3 rounded-full font-semibold text-sm shadow-lg"
>
  <span className="inline-block animate-heartbeat">Connect With Us 👉</span>
</button>
<style>
  {`
  @keyframes heartbeat {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.12);
    }
    100% {
      transform: scale(1);
    }
    
  }

  .animate-heartbeat {
    animation: heartbeat 1.5s ease-in-out infinite;
  }
`}
</style>
          </div>

          {/* Center Image */}
        <div className="flex justify-center">
  <img
    src={buildingImage}
    alt="Amber Tower"
    className="
      w-full max-w-[320px]
      sm:max-w-[420px]
      md:max-w-[520px]
      lg:max-w-[600px]
      xl:w-[1500px]
      2xl:max-w-[2000px]
      h-auto 
      object-contain
      lg:mt-28
      xl:mt-122
      drop-shadow-2xl
    "
  />
</div>

          {/* Right */}
          <div className="text-center -mt-30 xl:mt-25 lg:mt-0 lg:text-right flex flex-col items-center lg:items-end">
            <p className="text-sm sm:text-base xl:font-medium font-semibold xl:ml-15 text-justify text-black xl:text-gray-700 ">
Designed for those who value comfort, connectivity, and community, Amber offers fully furnished homes and vibrant retail spaces within a future-focused Dubai address.            </p>
             <a
  href="/brochure.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full  cursor-pointer sm:w-auto mt-2 xl:mt-5 bg-[#FFFFFF1A] hover:bg-[#002262] text-[#002262] hover:text-white hover:border-white font-semibold px-8 py-2 rounded-2xl border-2 border-[#002262] rounded-full hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
>
  <span className="inline-block animate-heartbeat">Download Brochure</span>
</a>
          </div>

        </div>
      </div>
    </div>
  </div>

  {/* Bottom Features */}
  <div className="relative bg-transparent w-full max-w-[1600px] mx-auto">
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
        {/* Feature items unchanged */}
      </div>
    </div>
  </div>
  <div className="w-full bg-white  sm:py-6 px-2 sm:px-4 xl:py-6">
      <div className="max-w-7xl mx-auto">
        {/* Desktop & Tablet: Horizontal Layout */}
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-20">
          {statss.map((stat, index) => (
            <div 
              key={index}
              className="bg-white border justify-center border-gray-200 rounded-lg p-4 xl:py-5  lg:p-3 xl:p-1 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-base lg:text-lg xl:text-xl font-bold text-[#002262] mb-2">
                {stat.value}
              </h3>
              <p className="text-xs lg:text-sm text-gray-600 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: Vertical Layout (2 columns) */}
        <div className="grid grid-cols-2 gap-3 sm:hidden">
          {statss.map((stat, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 my-2 rounded-lg p-3 text-center shadow-sm"
            >
              <h3 className="text-sm font-bold text-gray-900 mb-1">
                {stat.value}
              </h3>
              <p className="text-[10px] text-gray-600 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
</section>

      <section className='bg-[#FAF8F5] pt-8'>
        <div id='about'>
<button style={{fontFamily: 'arial'}} className="flex items-center mx-auto justify-center  rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px] tracking-[0.15em] text-[#0A2F5C]">
      WHAT IS AMBER?
    </button>
    <h1 className='text-[40px] text-[#002262] font-semibold text-center'>
        A Vision Beyond <span className="bg-[#FCBA01] font-medium px-2 rounded-lg">Walls</span>
    </h1>
     <div className="w-full  py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Content Section */}
          <div className="space-y-4 sm:space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="bg-#D4AF371A rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className={`${feature.color} bg-[#FCBA01] p-3 rounded-lg flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm sm:text-base text-justify text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Images Section */}
          <div className="space-y-4 sm:space-y-6">
            {/* Main Large Image */}
            <div className=" overflow-hidden shadow-lg hover:shadow-2xl  transition-shadow duration-300">
              <img 
                src={image1} 
                alt="Amber Building Front View"
                className="w-full  h-64 sm:h-80 lg:h-96 object-contcain "
              />
            </div>

            {/* Two Smaller Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className=" overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img 
                  src={image2} 
                  alt="Amber Building Side View"
                  className="w-full h-48 sm:h-56 lg:h-64 object-contcain"
                />
              </div>
              <div className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <img 
                  src={image3} 
                  alt="Amber Building Architecture"
                  className="w-full h-48 sm:h-56 lg:h-64 object-contcain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="w-full flex justify-center px-4">
      <div
        className="
          flex items-center gap-3
          max-w-4xl w-full
          rounded-lg
          bg-[#FCBA01]
          px-4 sm:px-6 md:px-8
          py-3 sm:py-4
          text-white
          shadow-lg mb-10
        "
      >
        {/* Icon */}
        <div className="flex-shrink-0 text-[#0A2F5C]">
          <Quote size={10} className="sm:size-7 md:size-7" />
        </div>

        {/* Text */}
        <p
          className="
            text-center sm:text-left
            text-xs sm:text-sm md:text-base lg:text-lg
            font-medium leading-relaxed italic w-auto text-[#0A2F5C]
          "
        >
          A modern residential landmark that blends design, lifestyle,
          and lasting investment potential.
        </p>
      </div>
    </div>
</div>
      </section>
      <section className=''>
<div className="w-full bg-[#002262] py-12 px-4 sm:py-16 sm:px-6 lg:py-20 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-15">
         <button style={{fontFamily: 'arial'}} className=" flex items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-white">
      PROJECT HIGHLIGHTS
    </button>
          <h2 className="text-3xl mt-5 sm:text-4xl lg:text-5xl font-bold text-white">
            The Perfect Blend Of <span className='text-[#FCBA01]'>Space And Value</span>
          </h2>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="bg-[#FAF8F51A] rounded-lg p-6 text-center relative hover:bg-[#FAF8F51A] transition-colors duration-300"
            >
              {/* Number Badge */}
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                <div className="w-12 h-12 bg-[#FAF8F5] rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-[#002262] text-xl font-bold">{highlight.number}</span>
                </div>
              </div>

              {/* Content */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-[#FCBA01] mb-3">
                  {highlight.title}
                </h3>
                <p className="text-sm text-regular text-[#FFFFFF] leading-relaxed">
                  {highlight.description}
                </p>
                <p className="text-sm text-[#FFFFFF] leading-relaxed">
                  {highlight.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
         <button onClick={() => (window.location.href = "https://amber.lp.infra.1xl.com/questions/")} className="w-full cursor-pointer sm:w-auto bg-[#FCBA01] hover:bg-white hover:text-[#002262] text-white font-semibold px-15 py-4 rounded-full transition-colors duration-300 shadow-md hover:shadow-lg">
            <span className="inline-block animate-heartbeat">Own the entire building today</span>
          </button>
           <a
  href="/brochure.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full cursor-pointer sm:w-auto bg-white hover:bg-[#FCBA01] text-[#002262] font-semibold px-8 py-4 rounded-2xl border-2 border-[#002262]  rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
>
  <span className="inline-block animate-heartbeat">View Brochure</span>
</a>
        </div>
      </div>
    </div>
      </section>
      <section>
        <div className="text-center  py-5">
         <button style={{fontFamily: 'arial'}} className=" flex items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#0A2F5C]">
      LOCATION ADVANTAGE
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#002262]">
<span className='bg-[#FCBA01] rounded-lg px-2'>Urban Oasis</span>  in the Heart of Al Qusais         </h2>
        </div>
      </section>
      <section>
        <div className="w-full bg-gray-50 py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {locations.map((location, index) => (
            <div 
              key={index}
              className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-40 sm:h-44 overflow-hidden">
                <img 
                  src={location.image}
                  alt={location.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
                  {location.title}
                </h3>
                <p className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">
                  {location.time}
                </p>
                <p className="text-sm sm:text-base text-[#4A4A4A]">
                  {location.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full flex justify-center px-14">
       <button onClick={() => (window.location.href = "https://amber.lp.infra.1xl.com/questions/")} className="mt-10 cursor-pointer bg-[#0F2C59] hover:bg-[#FCBA01] hover:text-[#0F2C59] text-white px-12 py-5 rounded-full font-semibold text-sm shadow-lg">
              <span className="inline-block animate-heartbeat">Connect With Us 👉</span>
            </button>
    </div>
    </div>
    
      </section>
      <section className='xl:py-2 xl:-mt-2 xl:-mt-7 bg-white'>
        <div className="text-center mb-14 sm:mb-15 xl:-mt-2 py-5">
         <button style={{fontFamily: 'arial'}} className="mt-5 flex items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#0A2F5C]">
      GALLERY
    </button>
          <h2 className="mt-1 xl:mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2F5C]">
Reference Views         </h2>
        </div>
        <img src={frame} alt="Gallery Image" className="w-xl -mt-9 h-auto object-contain justify-center flex mx-auto px-2 md:px-1 lg:px-0 lg:w-4xl md:w-3xl shadow-md hover:shadow-xl transition-shadow duration-300" />
      </section>
      <section className='bg-[#0A2F5C] mt-10 py-1'>
         <div className="text-center mb-14 sm:mb-15">
         <button style={{fontFamily: 'arial'}} className="mt-5 flex items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#B8935F]">
      FLOOR PLANS
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
Building <span className='text-[#FCBA01]'>Layout & Design </span>       </h2>
<h3 className='text-white mt-5'>
    Explore our meticulously planned floor configurations
</h3>
        </div>
        <div className="w-full  bg-[#0A2F5C] py-0 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Floor Navigation Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 justify-center">
          {floors.map((floor) => (
            <button
              key={floor.id}
              onClick={() => setActiveFloor(floor.id)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 whitespace-nowrap ${
                activeFloor === floor.id
                  ? 'bg-[#FCBA01] text-white shadow-lg'
                  : 'bg-[#FFFFFF1A] text-white hover:bg-gray-100 hover:text-[#FCBA01] shadow'
              }`}
            >
              {floor.label}
            </button>
          ))}
        </div>

        {/* Floor Plan Display */}
        {/* <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 lg:p-8"> */}
          {/* <div className="border-4 border-[#C4374C] rounded-lg overflow-hidden bg-white"> */}
           <div className="relative w-full max-w-[472px] mx-auto px-4 h-auto md:max-w-[700px] xl:max-w-[772px]" style={{ aspectRatio: '592 / 546' }}>
  <img
    src={floorImages[activeFloor]}
    alt={floors.find(f => f.id === activeFloor)?.label}
    className="absolute inset-0 w-full   p-2 md:p-4"
  />
</div>

        {/* Instructions for updating images */}
        
      </div>
    </div>
      </section>
      <section id='amenities'>
        <div className="text-center mb-14 sm:mb-15">
         <button style={{fontFamily: 'arial'}} className="mt-5 flex items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#0A2F5C]">
      AMENITIES & FEATURES
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#002262]">
Premium <span className='bg-[#FCBA01] rounded-lg px-2'>Living Experience</span>      </h2>
<h3 className='mt-10 px-2 xl:px-0'>
    Comprehensive facilities designed for comfort, security, and modern convenience
</h3>
</div>
         <div className="w-full -mt-10 xl:-mt-15 bg-white py-8 px-4 sm:py-12 sm:px-6 lg:py-12 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {amenities.map((amenity, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl border-2 border-[#BF1E2E] overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center h-full">
                {/* Image Section */}
                <div className="w-2/5 h-32 sm:h-36 flex-shrink-0">
                  <img 
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content Section */}
                <div className="flex-1 p-4 sm:p-5">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">
                    {amenity.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
      </section>
      <section className='bg-[#FAF8F5] py-2'>
 <div className="text-center mb-14 sm:mb-15">
         <button style={{fontFamily: 'arial'}} className="mt-5 flex items-center mx-auto justify-center rounded-full   px-6 py-2 text-[14px] sm:text-[14px]  text-[#0A2F5C] bg-[#FCBA011A]">
      MANAGEMENT
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#002262]">
Hands-Free <span className='bg-[#FCBA01] rounded-lg px-2'>Ownership</span>      </h2>
<h3 className='mt-5 px-2'>
    All operational, rental, and property management is handled by 1XL Property Management
</h3>
</div>
 <div className=" px-4 sm:px-6 lg:px-8 flex xl:-mt-5 items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5  sm:mb-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl p-6 sm:p-7 lg:p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex gap-4 sm:gap-5"
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-[50px] sm:h-[50px] bg-[#FDB933] rounded-lg flex items-center justify-center text-white">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center py-5 md:py-2 md:-mt-5">
           <button onClick={() => (window.location.href = "https://amber.lp.infra.1xl.com/questions/")} className="bg-[#1e3a8a] hover:bg-[#FCBA01] hover:text-[#1e3a8a] cursor-pointer text-white font-semibold px-6 sm:px-12 py-3 sm:py-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 sm:gap-3 text-sm sm:text-base w-full sm:w-auto justify-center">
<span className="inline-flex items-center animate-heartbeat whitespace-nowrap">
  Secure The Entire Building <ArrowRight />
</span>     
          </button>
        </div>
      </div>
    </div>
      </section>
      <section>
        <div className="text-center  bg-[#002D72] py-10">
         <button style={{fontFamily: 'arial'}} className=" py-5 flex items-center mx-auto justify-center rounded-full  bg-[#FCBA011A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#FFFFFF]">
      INVESTMENT HIGHLIGHTS
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
Why Acquire The  <span className='text-[#FCBA01]'>Entire Building? </span>       </h2>
<h3 className='text-white mt-5'>
A rare opportunity to own a fully operational, income-generating asset in one of the world's most investor-friendly markets</h3>
        </div>
        <div className=" bg-[#002D72] px-4 sm:px-6 lg:px-8 flex items-center justify-center">
         
     
      <div className="max-w-6xl mt-5 w-full">
        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-8 sm:mb-10">
          {benefitss.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="mb-4">
                <div className="w-12 h-12 bg-[#FDB933] rounded-xl flex items-center justify-center text-white">
                  {benefit.icon}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 leading-tight">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
         <button onClick={() => (window.location.href = "https://amber.lp.infra.1xl.com/questions/")} className="bg-[#FDB933] hover:bg-white cursor-pointer mb-10 hover:text-[#FDB933] text-[#002D72] font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base w-full sm:w-auto">
            <span className="inline-block animate-heartbeat">Proceed With The Acquisition</span>
          </button>
        </div>
      </div>
    </div>
      </section>
      
      <section className='bg-[#FAF8F5] py-8 ' id='investment'>
         <div className="text-center ">
         <button style={{fontFamily: 'arial'}} className=" flex items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#B8935F]">
      WHY CHOOSE AMBER
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
Your Smart <span className='bg-[#FCBA01] rounded-lg px-2'>Investment Choice </span>    </h2>
<h3 className='mt-10 px-2'>
   Discover the strategic advantages that make Amber an exceptional opportunity
</h3>
</div>
<div className="w-full  py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {featuress.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-[#FCBA01] rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
    <div className="flex justify-center">
           <button onClick={() => (window.location.href = "https://amber.lp.infra.1xl.com/questions/")} className="bg-[#1e3a8a] hover:bg-[#FCBA01] cursor-pointer hover:text-[#1e3a8a] text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 sm:gap-3 text-sm sm:text-base w-full sm:w-auto justify-center">
            <span className="inline-flex items-center animate-heartbeat whitespace-nowrap">
              Secure The Entire Building <ArrowRight />
            </span>
          </button>
        </div>
      </section>
      
      <section>
         <div className="text-center " id='unit-mix'>
         <button style={{fontFamily: 'arial'}} className=" flex mt-15 items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#B8935F]">
     UNIT MIX & PRICING
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
Unit <span className='bg-[#FCBA01] rounded-lg px-2'>Composition</span>     </h2>
<h3 className='mt-10'>
  Thoughtfully designed units to match diverse lifestyle needs and investment goals
</h3>
</div>
 <div className="bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Desktop: Cascading layout */}
        <motion.div 
          className="hidden lg:flex items-start justify-center gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {propertyList.map((property, index) => (
            <motion.div 
              key={property.id}
              variants={itemVariants}
              className="relative w-64 rounded-2xl overflow-hidden shadow-xl group cursor-pointer transition-transform hover:scale-105"
              style={{ 
                marginTop: `${index * 0}px`
              }}
            >
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-64 object-cover"
              />
              
              <button className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 transition-colors z-10">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="absolute  bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              
              {/* <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold leading-tight">{property.title}</h3>
                  {property.units && (
                    <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0">
                      {property.units}
                    </span>
                  )}
                </div>
                <p className="text-yellow-400 text-sm font-medium leading-relaxed">
                  {property.area}
                </p>
              </div> */}
              
              {property.badge && (
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1.5 rounded-full">
                    {property.badge}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Tablet: 2 columns with slight offset */}
        <motion.div 
          className="hidden sm:grid lg:hidden grid-cols-2 gap-6 max-w-2xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {propertyList.map((property, index) => (
            <motion.div 
              key={property.id}
              variants={itemVariants}
              className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer transition-transform hover:scale-105"
              style={{ 
                marginTop: index % 2 === 1 ? '40px' : '0'
              }}
            >
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-64 object-cover"
              />
              
              <button className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 transition-colors z-10">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold leading-tight">{property.title}</h3>
                  {property.units && (
                    <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0">
                      {property.units}
                    </span>
                  )}
                </div>
                <p className="text-yellow-400 text-sm font-medium leading-relaxed">
                  {property.area}
                </p>
              </div>
              
              {property.badge && (
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1.5 rounded-full">
                    {property.badge}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile: Single column */}
        <motion.div 
          className="sm:hidden flex flex-col gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {propertyList.map((property) => (
            <motion.div 
              key={property.id}
              variants={itemVariants}
              className="relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer transition-transform active:scale-95"
            >
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-64 object-cover"
              />
              
              <button className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-md active:bg-gray-100 transition-colors z-10">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold leading-tight">{property.title}</h3>
                  {property.units && (
                    <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap flex-shrink-0">
                      {property.units}
                    </span>
                  )}
                </div>
                <p className="text-yellow-400 text-sm font-medium leading-relaxed">
                  {property.area}
                </p>
              </div>
              
              {property.badge && (
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1.5 rounded-full">
                    {property.badge}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
    
      </section>
      
      <section>
        
         <div className="text-center " id='location'>
         <button style={{fontFamily: 'arial'}} className=" flex -mt-0 md:mt-5 items-center mx-auto justify-center rounded-full  bg-[#D4A5741A] px-6 py-2 text-[14px] sm:text-[14px]  text-[#0A2F5C]">
     OUR LOCATION
    </button>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#002262]">
MAP     </h2>
<h3 className='mt-5 mb-10 px-1'>
 Discover the compelling advantages that make Dubai a premier destination for real estate investment
</h3>


      {/* Overlay for better text readability */}
      
    </div>
     <div className="w-full bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
     

        {/* Map Container */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden md:-mt-15 -mt-15">
            <div className="relative">
              {/* Map Iframe */}
              <div className={`relative ${isFullscreen ? 'h-screen' : 'h-64 sm:h-80 md:h-96 lg:h-[500px]'}`}>
                <iframe
src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2046.994378620469!2d55.40488565142877!3d25.286746717055582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5e9c5729ea63%3A0x4152b65273fcaec2!2sKriscon%20Tower!5e0!3m2!1sen!2sin!4v1771673124848!5m2!1sen!2sin"                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                />
                
                {/* View larger map button */}
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="absolute top-4 left-4 bg-white text-gray-700 px-4 py-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2 z-10"
                >
                  {isFullscreen ? (
                    <>
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">Close</span>
                    </>
                  ) : (
                    <>
                      <MapPin className="w-4 h-4" />
                      <span className="hidden sm:inline">View larger map</span>
                    </>
                  )}
                </button>
              </div>

              {/* Action Buttons */}
              {!isFullscreen && (
                <div className="p-4 sm:p-6 border-t bg-gray-50">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={openInGoogleMaps}
                      className="flex-1 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <MapPin className="w-5 h-5" />
                      Open in Google Maps
                    </button>
                    <button
                      onClick={getDirections}
                      className="flex-1 cursor-pointer bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <Navigation className="w-5 h-5" />
                      Get Directions
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        {/* Nearby Places */}
       

        {/* Address Section */}
       
      </div>
    </div>
      </section>
      <section>
        <div className="w-full bg-[#FAF8F5] py-12 px-4 sm:py-16 sm:px-6 lg:py-10 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        {/* Limited Availability Badge */}
        <div className="inline-block mb-6">
          <div className="bg-[#FCBA011A] text-[#0A2F5C] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider ">
            Limited Availability
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2F5C] mb-4 sm:mb-6">
          Acquire A <span className='bg-[#FCBA01] rounded-lg px-2'>Cash-Flowing Asset</span> in Dubai
        </h2>

        {/* Subheading */}
        <p className="text-base sm:text-lg lg:text-xl text-[#2B2B2B] mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed">
          Join a community where lifestyle meets investment. Your future home awaits in the heart of Al Qusais.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 sm:mb-12">
          <button  onClick={() => (window.location.href = "https://amber.lp.infra.1xl.com/questions/")} className="w-full cursor-pointer hover:bg-[#FCBA01] hover:text-[#002262] sm:w-auto bg-[#002262]  text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
            {/* <Calendar className="w-5 h-5" /> */}
           <span className="inline-block animate-heartbeat">Connect With Us 👉</span>
          </button>
     <a
  href="/brochure.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full  cursor-pointer sm:w-auto bg-[#FFFFFF1A] hover:bg-[#FCBA01] text-[#002262] font-semibold px-8 py-4 rounded-2xl border-2 border-[#002262] hover:border-[#002262] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
>
  <span className="inline-block animate-heartbeat">View Brochure</span>
</a>

        </div>

        {/* Contact Information */}
       
      </div>
    </div>
      </section>
      <section className='xl:-mt-10'>
        <footer className="bg-[#002262] text-white px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8">
          {/* Logo and Description */}
          <div className="sm:col-span-2 lg:col-span-1">
           <img src={logo} alt="" className='w-35 h-auto mb-2' />
            <p className="text-sm leading-relaxed">
              A premium mixed-use development in Al Quasis, Dubai. Where design meets lifestyle and lasting values.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-base">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:underline transition-all">About Amber</a></li>
              <li><a href="#location" className="hover:underline transition-all">Location</a></li>
              <li><a href="#unit-mix" className="hover:underline transition-all">Unit Mix & Pricing</a></li>
              <li><a href="#amenities" className="hover:underline transition-all">Amenities</a></li>
              <li><a href="#investment" className="hover:underline transition-all">Investment Opportunities</a></li>
            </ul>
          </div>

          {/* Terms & Privacy */}
          <div>
            <h3 className="font-semibold mb-4 text-base">Terms & Privacy</h3>
            <ul className="space-y-2 text-sm">
    {[
      { name: "Trust & Safety", path: "/trust-safety" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Privacy Policy", path: "/privacy"},
    ].map((item, idx) => (
      <li key={idx}>
       <Link
  to={item.path}
  className="hover:underline transition-all inline-block"
>
  {item.name}
</Link>
      </li>
    ))}
  </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-4 text-base">Connect</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:support@1XL.com" className="hover:underline transition-all">support@1XL.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+97105555571234" className="hover:underline transition-all">+971 55 055 1234</a>
              </li>
              <li className="flex items-center gap-2 cursor-pointer">
                <Globe size={16} />
                <a href="https://www.infra.1XL.com" target='_blank' className="hover:underline transition-all">Infra.1XL.com</a>
              </li>
            </ul>
            
            {/* Social Media Icons */}
            <div className="flex gap-3 mt-4">
              <a href='https://www.facebook.com/1XLInfra/' target='_blank' className="w-8 h-8  rounded flex cursor-pointer items-center justify-center hover:bg-gradient-to-r from-[#0A2F5C] to-[#071F3D] hover:text-[#C4A574] transition-all">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 19.9979C0 8.95339 8.95339 0 19.9979 0C31.0425 0 39.9959 8.95339 39.9959 19.9979C39.9959 31.0425 31.0425 39.9959 19.9979 39.9959C8.95339 39.9959 0 31.0425 0 19.9979Z" fill="white" fill-opacity="0.1"/>
<path d="M27.0135 12.9733C25.6245 11.5849 23.8549 10.6395 21.9286 10.2568C20.0024 9.87407 18.0058 10.0711 16.1915 10.8231C14.3773 11.575 12.8267 12.8481 11.7359 14.4812C10.6451 16.1144 10.0631 18.0343 10.0635 19.9983C10.0635 22.6323 11.1095 25.1586 12.9716 27.0216C14.8337 28.8846 17.3594 29.9319 19.9935 29.9333C21.2969 29.9333 22.5878 29.6785 23.7935 29.1833C24.995 28.6758 26.0881 27.9425 27.0135 27.0233C27.9361 26.1008 28.668 25.0056 29.1673 23.8002C29.6667 22.5949 29.9237 21.303 29.9237 19.9983C29.9237 18.6936 29.6667 17.4017 29.1673 16.1963C28.668 14.9909 27.9361 13.8957 27.0135 12.9733ZM26.3135 26.3133C24.8836 27.7494 23.0073 28.6558 20.9935 28.8833V22.3233H22.8735C23.1387 22.3233 23.393 22.2179 23.5806 22.0304C23.7681 21.8428 23.8735 21.5885 23.8735 21.3233C23.8735 21.0581 23.7681 20.8037 23.5806 20.6162C23.393 20.4286 23.1387 20.3233 22.8735 20.3233H20.9935V17.5833C20.9935 17.3181 21.0988 17.0637 21.2864 16.8762C21.4739 16.6886 21.7283 16.5833 21.9935 16.5833H23.1935C23.4587 16.5833 23.713 16.4779 23.9006 16.2904C24.0881 16.1028 24.1935 15.8485 24.1935 15.5833C24.1935 15.3181 24.0881 15.0637 23.9006 14.8762C23.713 14.6886 23.4587 14.5833 23.1935 14.5833H21.4935C20.8304 14.5833 20.1946 14.8467 19.7257 15.3155C19.2569 15.7843 18.9935 16.4202 18.9935 17.0833V20.3233H17.1235C16.8583 20.3233 16.6039 20.4286 16.4164 20.6162C16.2288 20.8037 16.1235 21.0581 16.1235 21.3233C16.1235 21.5885 16.2288 21.8428 16.4164 22.0304C16.6039 22.2179 16.8583 22.3233 17.1235 22.3233H18.9935V28.8833C17.1364 28.6714 15.3928 27.8814 14.0089 26.6249C12.6251 25.3685 11.671 23.709 11.2814 21.8809C10.8918 20.0528 11.0863 18.1485 11.8376 16.4369C12.5889 14.7254 13.8589 13.2932 15.4682 12.3425C17.0776 11.3918 18.9449 10.9708 20.8065 11.1389C22.6681 11.307 24.4298 12.0557 25.8428 13.2792C27.2559 14.5028 28.2488 16.1393 28.6814 17.9577C29.1139 19.7762 28.9642 21.6845 28.2535 23.4133C27.7999 24.496 27.1411 25.4808 26.3135 26.3133Z" fill="white"/>
</svg>

              </a>
              <a href="https://www.instagram.com/1XLInfra/" target='_blank' className="w-8 h-8  rounded flex items-center justify-center hover:bg-gradient-to-r from-[#0A2F5C] to-[#071F3D] hover:text-[#C4A574] transition-all">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 19.9979C0 8.95339 8.95339 0 19.9979 0C31.0425 0 39.9959 8.95339 39.9959 19.9979C39.9959 31.0425 31.0425 39.9959 19.9979 39.9959C8.95339 39.9959 0 31.0425 0 19.9979Z" fill="white" fill-opacity="0.1"/>
<g clip-path="url(#clip0_134_420)">
<path d="M24.1589 11.665H15.8264C13.5254 11.665 11.6602 13.5303 11.6602 15.8313V24.1637C11.6602 26.4647 13.5254 28.33 15.8264 28.33H24.1589C26.4598 28.33 28.3251 26.4647 28.3251 24.1637V15.8313C28.3251 13.5303 26.4598 11.665 24.1589 11.665Z" stroke="white" stroke-width="1.66649" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M23.3262 19.473C23.4291 20.1665 23.3106 20.8747 22.9877 21.497C22.6648 22.1192 22.154 22.6239 21.5278 22.939C20.9016 23.2542 20.1919 23.3639 19.4998 23.2526C18.8076 23.1412 18.1682 22.8144 17.6725 22.3187C17.1768 21.823 16.85 21.1836 16.7386 20.4914C16.6272 19.7993 16.737 19.0896 17.0521 18.4634C17.3673 17.8372 17.8719 17.3263 18.4942 17.0035C19.1165 16.6806 19.8247 16.5621 20.5182 16.665C21.2255 16.7699 21.8804 17.0995 22.3861 17.6051C22.8917 18.1108 23.2213 18.7656 23.3262 19.473Z" stroke="white" stroke-width="1.66649" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M24.5762 15.415H24.5845" stroke="white" stroke-width="1.66649" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<clipPath id="clip0_134_420">
<rect width="19.9979" height="19.9979" fill="white" transform="translate(9.99414 9.99902)"/>
</clipPath>
</defs>
</svg>

              </a>
              <a href="https://www.linkedin.com/company/1XLinfra/" target='_blank' className="w-8 h-8  rounded flex items-center justify-center hover:bg-gradient-to-r from-[#0A2F5C] to-[#071F3D] hover:text-[#C4A574] transition-all">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 19.9979C0 8.95339 8.95339 0 19.9979 0C31.0425 0 39.9959 8.95339 39.9959 19.9979C39.9959 31.0425 31.0425 39.9959 19.9979 39.9959C8.95339 39.9959 0 31.0425 0 19.9979Z" fill="white" fill-opacity="0.1"/>
<path d="M23.3257 16.665C24.6516 16.665 25.9232 17.1918 26.8608 18.1294C27.7984 19.0669 28.3251 20.3386 28.3251 21.6645V27.4973H24.9922V21.6645C24.9922 21.2225 24.8166 20.7987 24.504 20.4861C24.1915 20.1736 23.7676 19.998 23.3257 19.998C22.8837 19.998 22.4598 20.1736 22.1473 20.4861C21.8347 20.7987 21.6592 21.2225 21.6592 21.6645V27.4973H18.3262V21.6645C18.3262 20.3386 18.8529 19.0669 19.7905 18.1294C20.7281 17.1918 21.9997 16.665 23.3257 16.665Z" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14.9931 17.498H11.6602V27.497H14.9931V17.498Z" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.3267 14.998C14.247 14.998 14.9931 14.2519 14.9931 13.3315C14.9931 12.4112 14.247 11.665 13.3267 11.665C12.4063 11.665 11.6602 12.4112 11.6602 13.3315C11.6602 14.2519 12.4063 14.998 13.3267 14.998Z" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

              </a>
              <a href="https://www.youtube.com/@1XLInfra" target='_blank' className="w-8 h-8 rounded flex items-center justify-center hover:bg-gradient-to-r from-[#0A2F5C] to-[#071F3D] hover:text-[#C4A574] transition-all">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 19.9979C0 8.95339 8.95339 0 19.9979 0C31.0425 0 39.9959 8.95339 39.9959 19.9979C39.9959 31.0425 31.0425 39.9959 19.9979 39.9959C8.95339 39.9959 0 31.0425 0 19.9979Z" fill="white" fill-opacity="0.1"/>
<path d="M21.9932 19.998L18.4932 21.998V17.998L21.9932 19.998Z" fill="white" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.99316 20.7064V19.2904C9.99316 16.3954 9.99316 14.9474 10.8982 14.0164C11.8042 13.0844 13.2302 13.0444 16.0812 12.9634C17.4312 12.9254 18.8112 12.8984 19.9932 12.8984C21.1752 12.8984 22.5542 12.9254 23.9052 12.9634C26.7562 13.0444 28.1822 13.0844 29.0872 14.0164C29.9922 14.9484 29.9932 16.3964 29.9932 19.2904V20.7054C29.9932 23.6014 29.9932 25.0484 29.0882 25.9804C28.1822 26.9114 26.7572 26.9524 23.9052 27.0324C22.5552 27.0714 21.1752 27.0984 19.9932 27.0984C18.8112 27.0984 17.4322 27.0714 16.0812 27.0324C13.2302 26.9524 11.8042 26.9124 10.8982 25.9804C9.99216 25.0484 9.99316 23.6004 9.99316 20.7064Z" stroke="white" stroke-width="1.5"/>
</svg>

              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/30 pt-6">
          {/* Disclaimer */}
          <div className="mb-4">
            <h4 className="font-semibold text-sm mb-2">Disclaimer:</h4>
            <p className="text-xs leading-relaxed opacity-90 text-justify">
              All information provided is for general informational purposes only. Prices, specifications, and availability are subject to change without notice. Images and renderings are for illustrative purposes and may not reflect the final product. This does not constitute a formal offer or contract. Investors are advised to verify all details independently and seek professional advice before making investment decisions. 1XL Infra reserves the right to make modifications to this project as deemed necessary.
            </p>
          </div>

          {/* Copyright */}
          <p className="text-xs opacity-75 text-center sm:text-left">
            © {new Date().getFullYear()}{" "} Amber by 1XL Infra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
      </section>
    </div>
  )
}
