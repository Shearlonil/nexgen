import { Helmet } from "react-helmet-async";

export default function SEO({ 
    title, 
    description, 
    image, 
    url, 
    type = "website",
    article,
    breadcrumbs 
}) {
    const siteName = "Nexgen Automotive - Premium Auto Care";
    const siteUrl = url || "https://nexgenauto.ng";
    const defaultImage = "https://nexgenauto.ng/og-image.jpg";
    const defaultDescription = "Expert auto repair and diagnostics in Abeokuta, Ogun State. Quality service, transparent pricing, and 24-month warranty. Call 08125501550.";

    // Generate breadcrumb schema if provided
    const breadcrumbSchema = breadcrumbs ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": crumb.name,
            "item": crumb.url
        }))
    } : null;

    // Generate article schema if provided
    const articleSchema = article ? {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": description,
        "image": image || defaultImage,
        "author": {
            "@type": "Organization",
            "name": "Nexgen Automotive"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Nexgen Automotive",
            "logo": {
                "@type": "ImageObject",
                "url": "https://nexgenauto.ng/logo.png"
            }
        },
        "datePublished": article.datePublished,
        "dateModified": article.dateModified
    } : null;

    return (
        <Helmet>
            {/* Basic Meta Tags */}
            <title>{title ? `${title} | Nexgen Automotive` : siteName}</title>
            <meta name="description" content={description || defaultDescription} />
            <meta name="keywords" content="auto repair Abeokuta, car mechanic Ogun State, car service Nigeria, vehicle diagnostics, oil change, brake repair, engine repair, car maintenance, auto electrical, wheel alignment, Nexgen auto" />
            <meta name="author" content="Nexgen Automotive" />
            <link rel="canonical" href={siteUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={siteUrl} />
            <meta property="og:title" content={title ? `${title} | Nexgen Automotive` : siteName} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={image || defaultImage} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="en_NG" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={siteUrl} />
            <meta name="twitter:title" content={title ? `${title} | Nexgen Automotive` : siteName} />
            <meta name="twitter:description" content={description || defaultDescription} />
            <meta name="twitter:image" content={image || defaultImage} />

            {/* Additional SEO */}
            <meta name="robots" content="index, follow" />
            <meta name="googlebot" content="index, follow" />
            <meta name="theme-color" content="#7c3aed" />

            {/* Structured Data */}
            {breadcrumbSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
            )}
            {articleSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
            )}
        </Helmet>
    );
}
