import "./globals.css";
export const metadata={title:"JURY — Demo Store",description:"Demo store concept for JURY (@jury.eg), Egyptian women's wear. Prices printed on photos; rest estimated demo."};
export default function RootLayout({children}){return(<html lang="ar" dir="rtl"><head>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet"/>
</head><body>{children}</body></html>);}
