import "./globals.css";


export const metadata = {

title:
"Utkarsh Kant Khare | Senior React Native Engineer",

description:
"React Native Engineer specializing in scalable mobile apps, TypeScript, AI integrations, and enterprise solutions.",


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
]

};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {


return (
<html lang="en">

<body>

{children}

</body>

</html>
);

}