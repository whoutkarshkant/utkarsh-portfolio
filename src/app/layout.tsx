import "./globals.css";

import type { Metadata } from "next";

const siteUrl = "https://utkarshkantkhare.vercel.app";
const siteTitle = "Utkarsh Kant Khare | Senior React Native Engineer";
const siteDescription =
"React Native Engineer specializing in scalable mobile apps, TypeScript, AI integrations, and enterprise solutions.";


export const metadata: Metadata = {

metadataBase: new URL(siteUrl),

title:
siteTitle,

description:
siteDescription,


keywords:[
"React Native",
"React Native Developer",
"Senior Mobile Engineer",
"TypeScript",
"Android",
"iOS",
"Mobile Application Development"
],


authors:[
{
name:"Utkarsh Kant Khare"
}
],

creator:"Utkarsh Kant Khare",
publisher:"Utkarsh Kant Khare",

applicationName:"Utkarsh Kant Khare Portfolio",

category:"technology",

referrer:"origin-when-cross-origin",

robots:{
index:true,
follow:true,
googleBot:{
index:true,
follow:true,
"max-video-preview":-1,
"max-image-preview":"large",
"max-snippet":-1,
},
},

alternates:{
canonical:"/"
},

openGraph:{
title:siteTitle,
description:siteDescription,
url:siteUrl,
siteName:"Utkarsh Kant Khare Portfolio",
images:[
{
url:"/opengraph-image",
width:1200,
height:630,
alt:"Utkarsh Kant Khare Portfolio"
}
],
locale:"en_US",
type:"website"
},

twitter:{
card:"summary_large_image",
title:siteTitle,
description:siteDescription,
images:["/twitter-image"]
}

};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

const structuredData = {
"@context":"https://schema.org",
"@graph":[
{
"@type":"Person",
name:"Utkarsh Kant Khare",
jobTitle:"Senior React Native Engineer",
url:siteUrl,
email:"mailto:utkarshkantkhare@gmail.com",
sameAs:[
"https://github.com/whoutkarshkant",
"https://www.linkedin.com/in/utkarsh-kant-khare/",
"https://play.google.com/store/apps/details?id=com.tataconsumer.products.mavic&pcampaignid=web_share",
"https://play.google.com/store/apps/details?id=com.tataconsumer.products.corporate&pcampaignid=web_share",
"https://apps.apple.com/in/app/mavic-tse/id6590631978",
],
knowsAbout:[
"React Native",
"TypeScript",
"Android",
"iOS",
"Mobile Architecture",
"AI Workflows",
],
},
{
"@type":"WebSite",
name:"Utkarsh Kant Khare Portfolio",
url:siteUrl,
description:siteDescription,
inLanguage:"en-US",
},
],
};


return (
<html lang="en">

<head>
<script
type="application/ld+json"
dangerouslySetInnerHTML={{
__html: JSON.stringify(structuredData),
}}
/>
</head>

<body>

{children}

</body>

</html>
);

}