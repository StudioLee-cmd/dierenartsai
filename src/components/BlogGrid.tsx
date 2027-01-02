"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/afspraak-verzetten-dierenarts-makkelijk-no-shows.jpg": "/images/blog/afspraak-verzetten-dierenarts-makkelijk-no-shows-2.jpg",
    "/images/blog/ai-telefonist-eerste-30-dagen-meten-dierenarts.jpg": "/images/blog/ai-telefonist-eerste-30-dagen-meten-dierenarts-2.jpg",
    "/images/blog/ai-telefonist-spoeddienst-doorschakelen-dierenarts.jpg": "/images/blog/ai-telefonist-spoeddienst-doorschakelen-dierenarts-2.jpg",
    "/images/blog/ai-voor-dierenartsen-slimmer-plannen-klanten-binden.png": "/images/blog/ai-voor-dierenartsen-slimmer-plannen-klanten-binden-2.jpg",
    "/images/blog/bereikbaarheid-dierenarts.png": "/images/blog/bereikbaarheid-dierenarts-2.jpg",
    "/images/blog/beste-praktijksoftware-dierenartsen-2026.png": "/images/blog/beste-praktijksoftware-dierenartsen-2026-2.jpg",
    "/images/blog/castratie-sterilisatie-dierenarts-programma.jpg": "/images/blog/castratie-sterilisatie-dierenarts-programma-2.jpg",
    "/images/blog/chatbot-dierenarts-medische-vragen-grens.jpg": "/images/blog/chatbot-dierenarts-medische-vragen-grens-2.jpg",
    "/images/blog/chatbot-functies-dierenarts.jpg": "/images/blog/chatbot-functies-dierenarts-2.jpg",
    "/images/blog/chatbot-gesprekken-analyseren-dierenartspraktijk.jpg": "/images/blog/chatbot-gesprekken-analyseren-dierenartspraktijk-2.jpg",
    "/images/blog/chatbot-koppelen-praktijkagenda-dierenarts.jpg": "/images/blog/chatbot-koppelen-praktijkagenda-dierenarts-2.jpg",
    "/images/blog/chatbot-trainen-dierenarts-4-bronnen.jpg": "/images/blog/chatbot-trainen-dierenarts-4-bronnen-2.jpg",
    "/images/blog/chatbot-vs-faq-pagina-dierenartspraktijk.jpg": "/images/blog/chatbot-vs-faq-pagina-dierenartspraktijk-2.jpg",
    "/images/blog/crm-implementatie-dierenarts-5-dagen-weg-uit-excel.jpg": "/images/blog/crm-implementatie-dierenarts-5-dagen-weg-uit-excel-2.jpg",
    "/images/blog/cross-sell-mailflow-dierenarts.jpg": "/images/blog/cross-sell-mailflow-dierenarts-2.jpg",
    "/images/blog/dierenarts-chatbot-van-vraag-tot-afspraak.jpg": "/images/blog/dierenarts-chatbot-van-vraag-tot-afspraak-2.jpg",
    "/images/blog/dierenarts-crm-patientgegevens-terugkomende-klanten.jpg": "/images/blog/dierenarts-crm-patientgegevens-terugkomende-klanten-2.jpg",
    "/images/blog/dierenarts-in-de-buurt-vindbaar-worden-merk-generiek.jpg": "/images/blog/dierenarts-in-de-buurt-vindbaar-worden-merk-generiek-2.jpg",
    "/images/blog/dierenarts-reviews-vragen-na-bezoek.jpg": "/images/blog/dierenarts-reviews-vragen-na-bezoek-2.jpg",
    "/images/blog/dierenarts-sneller-reageren-aanvragen.jpg": "/images/blog/dierenarts-sneller-reageren-aanvragen-2.jpg",
    "/images/blog/dierenarts-tarieven-telefonisch-ai-telefonist.jpg": "/images/blog/dierenarts-tarieven-telefonisch-ai-telefonist-2.jpg",
    "/images/blog/dierenarts-vindbaar-chatgpt-ai-search.jpg": "/images/blog/dierenarts-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/dierenarts-vindbaar-google-lokale-seo.jpg": "/images/blog/dierenarts-vindbaar-google-lokale-seo-2.jpg",
    "/images/blog/dierenarts-website-teampagina-vertrouwen.jpg": "/images/blog/dierenarts-website-teampagina-vertrouwen-2.jpg",
    "/images/blog/dierenartsai-vs-personeel.jpg": "/images/blog/dierenartsai-vs-personeel-2.jpg",
    "/images/blog/dierenartsai-vs-personeel.png": "/images/blog/dierenartsai-vs-personeel-2.jpg",
    "/images/blog/dierenartsassistente-vacature-social-media-werven.jpg": "/images/blog/dierenartsassistente-vacature-social-media-werven-2.jpg",
    "/images/blog/dierenartsenwebsite-afsprakenmachine.png": "/images/blog/dierenartsenwebsite-afsprakenmachine-2.jpg",
    "/images/blog/dierenartsenwebsite-spoed-afspraak-specialisme-scheiden.jpg": "/images/blog/dierenartsenwebsite-spoed-afspraak-specialisme-scheiden-2.jpg",
    "/images/blog/dierenartspraktijk-automatiseren.jpg": "/images/blog/dierenartspraktijk-automatiseren-2.jpg",
    "/images/blog/dierenartspraktijk-opschalen-solo-naar-5-artsen-zonder-kwaliteitsverlies.jpg": "/images/blog/dierenartspraktijk-opschalen-solo-naar-5-artsen-zonder-kwaliteitsverlies-2.jpg",
    "/images/blog/dierenartspraktijk-website-laten-maken.jpg": "/images/blog/dierenartspraktijk-website-laten-maken-2.jpg",
    "/images/blog/dierenartspraktijk-website-laten-maken.png": "/images/blog/dierenartspraktijk-website-laten-maken-2.jpg",
    "/images/blog/elite-dierenarts-app.jpg": "/images/blog/elite-dierenarts-app-2.jpg",
    "/images/blog/elite-dierenarts-app.png": "/images/blog/elite-dierenarts-app-2.jpg",
    "/images/blog/email-marketing-dierenarts-herinneringen.png": "/images/blog/email-marketing-dierenarts-herinneringen-2.jpg",
    "/images/blog/facebook-ads-dierenarts-volle-agenda.jpg": "/images/blog/facebook-ads-dierenarts-volle-agenda-2.jpg",
    "/images/blog/geen-review-vragen-na-euthanasie-dierenarts.jpg": "/images/blog/geen-review-vragen-na-euthanasie-dierenarts-2.jpg",
    "/images/blog/google-bedrijfsprofiel-categorie-dierenarts.jpg": "/images/blog/google-bedrijfsprofiel-categorie-dierenarts-2.jpg",
    "/images/blog/google-bedrijfsprofiel-diensten-dierenarts.jpg": "/images/blog/google-bedrijfsprofiel-diensten-dierenarts-2.jpg",
    "/images/blog/google-bedrijfsprofiel-dierenarts-vragen.jpg": "/images/blog/google-bedrijfsprofiel-dierenarts-vragen-2.jpg",
    "/images/blog/google-bedrijfsprofiel-dierenarts.png": "/images/blog/google-bedrijfsprofiel-dierenarts-2.jpg",
    "/images/blog/google-posts-contentkalender-dierenarts.jpg": "/images/blog/google-posts-contentkalender-dierenarts-2.jpg",
    "/images/blog/google-reviews-dierenarts-praktijk-maakt-of-breekt.jpg": "/images/blog/google-reviews-dierenarts-praktijk-maakt-of-breekt-2.jpg",
    "/images/blog/hittegolf-campagne-zomer-dierenartsen.jpg": "/images/blog/hittegolf-campagne-zomer-dierenartsen-2.jpg",
    "/images/blog/hoe-ai-dierenartsen-helpt.jpg": "/images/blog/hoe-ai-dierenartsen-helpt-2.jpg",
    "/images/blog/hoe-ai-dierenartsen-helpt.png": "/images/blog/hoe-ai-dierenartsen-helpt-2.jpg",
    "/images/blog/hoe-dierenartsen-meer-klanten-vinden-via-google.jpg": "/images/blog/hoe-dierenartsen-meer-klanten-vinden-via-google-2.jpg",
    "/images/blog/hoe-dierenartsen-meer-klanten-vinden-via-google.png": "/images/blog/hoe-dierenartsen-meer-klanten-vinden-via-google-2.jpg",
    "/images/blog/hondenuitlaters-kennelclubs-referrer-netwerk-dierenarts-mond-tot-mond.jpg": "/images/blog/hondenuitlaters-kennelclubs-referrer-netwerk-dierenarts-mond-tot-mond-2.jpg",
    "/images/blog/instagram-dierenartspraktijk-30-min-per-week.jpg": "/images/blog/instagram-dierenartspraktijk-30-min-per-week-2.jpg",
    "/images/blog/instagram-ideeen-dierenarts-zonder-patientfotos.jpg": "/images/blog/instagram-ideeen-dierenarts-zonder-patientfotos-2.jpg",
    "/images/blog/instagram-reels-dierenartsen-5-formats.jpg": "/images/blog/instagram-reels-dierenartsen-5-formats-2.jpg",
    "/images/blog/klantbehoud-dierenarts-trouwe-baasjes.png": "/images/blog/klantbehoud-dierenarts-trouwe-baasjes-2.jpg",
    "/images/blog/klanttevredenheid-dierenarts-meten-verbeteren.jpg": "/images/blog/klanttevredenheid-dierenarts-meten-verbeteren-2.jpg",
    "/images/blog/knmvd-richtlijnen-tonen-op-dierenartswebsite.jpg": "/images/blog/knmvd-richtlijnen-tonen-op-dierenartswebsite-2.jpg",
    "/images/blog/kosten-dierenarts-berekenen-prijsindicatie-tool.jpg": "/images/blog/kosten-dierenarts-berekenen-prijsindicatie-tool-2.jpg",
    "/images/blog/leadgeneratie-dierenarts.png": "/images/blog/leadgeneratie-dierenarts-2.jpg",
    "/images/blog/leads-opvolgen-dierenarts-afspraak.jpg": "/images/blog/leads-opvolgen-dierenarts-afspraak-2.jpg",
    "/images/blog/leads-opvolgen-dierenartspraktijk-tips.jpg": "/images/blog/leads-opvolgen-dierenartspraktijk-tips-2.jpg",
    "/images/blog/leads-opvolgen-dierenartspraktijk.jpg": "/images/blog/leads-opvolgen-dierenartspraktijk-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-dierenarts-website.jpg": "/images/blog/live-chat-of-ai-chatbot-dierenarts-website-2.jpg",
    "/images/blog/lokale-dierenartspraktijken-benchmarken-6-datapunten-concurrentieanalyse.jpg": "/images/blog/lokale-dierenartspraktijken-benchmarken-6-datapunten-concurrentieanalyse-2.jpg",
    "/images/blog/lokale-seo-dierenarts-meer-baasjes.jpg": "/images/blog/lokale-seo-dierenarts-meer-baasjes-2.jpg",
    "/images/blog/marketing-uitbesteden-of-zelf-doen-rekensom-per-kanaal.jpg": "/images/blog/marketing-uitbesteden-of-zelf-doen-rekensom-per-kanaal-2.jpg",
    "/images/blog/meer-google-reviews-dierenartspraktijk.png": "/images/blog/meer-google-reviews-dierenartspraktijk-2.jpg",
    "/images/blog/meer-klanten-als-dierenarts.png": "/images/blog/meer-klanten-als-dierenarts-2.jpg",
    "/images/blog/meertalige-ai-telefonist-dierenarts.jpg": "/images/blog/meertalige-ai-telefonist-dierenarts-2.jpg",
    "/images/blog/mobiele-websitesnelheid-dierenarts-baasjes-afhaken.jpg": "/images/blog/mobiele-websitesnelheid-dierenarts-baasjes-afhaken-2.jpg",
    "/images/blog/mond-tot-mondreclame-dierenarts.png": "/images/blog/mond-tot-mondreclame-dierenarts-2.jpg",
    "/images/blog/multi-channel-vaccinatie-herinneringen-dierenarts.jpg": "/images/blog/multi-channel-vaccinatie-herinneringen-dierenarts-2.jpg",
    "/images/blog/multi-locatie-crm-dierenarts-klantenbestand.jpg": "/images/blog/multi-locatie-crm-dierenarts-klantenbestand-2.jpg",
    "/images/blog/multi-pet-huishouden-binden-dierenarts-family-crm-klantcommunicatie.jpg": "/images/blog/multi-pet-huishouden-binden-dierenarts-family-crm-klantcommunicatie-2.jpg",
    "/images/blog/nazorg-dierenarts-na-behandeling.jpg": "/images/blog/nazorg-dierenarts-na-behandeling-2.jpg",
    "/images/blog/ndg-chip-registreren-dierenarts-automatiseren.jpg": "/images/blog/ndg-chip-registreren-dierenarts-automatiseren-2.jpg",
    "/images/blog/nieuwe-clienten-dierenarts-opvolgen.jpg": "/images/blog/nieuwe-clienten-dierenarts-opvolgen-2.jpg",
    "/images/blog/no-show-aanbetaling-dierenarts.jpg": "/images/blog/no-show-aanbetaling-dierenarts-2.jpg",
    "/images/blog/no-show-kosten-dierenarts-berekenen.jpg": "/images/blog/no-show-kosten-dierenarts-berekenen-2.jpg",
    "/images/blog/no-shows-dierenartspraktijk-verminderen.jpg": "/images/blog/no-shows-dierenartspraktijk-verminderen-2.jpg",
    "/images/blog/no-shows-dierenartspraktijk-voorkomen.jpg": "/images/blog/no-shows-dierenartspraktijk-voorkomen-2.jpg",
    "/images/blog/online-reputatie-dierenarts.png": "/images/blog/online-reputatie-dierenarts-2.jpg",
    "/images/blog/online-zichtbaarheid-dierenarts-vergroten.jpg": "/images/blog/online-zichtbaarheid-dierenarts-vergroten-2.jpg",
    "/images/blog/paraveterinair-aannemen-dierenartspraktijk-2026.jpg": "/images/blog/paraveterinair-aannemen-dierenartspraktijk-2026-2.jpg",
    "/images/blog/patientcommunicatie-dierenarts-5-contactmomenten.jpg": "/images/blog/patientcommunicatie-dierenarts-5-contactmomenten-2.jpg",
    "/images/blog/patientfotos-social-media-avg-dierenarts.jpg": "/images/blog/patientfotos-social-media-avg-dierenarts-2.jpg",
    "/images/blog/personal-branding-dierenarts-praktijk.png": "/images/blog/personal-branding-dierenarts-praktijk-2.jpg",
    "/images/blog/personal-branding-individuele-dierenarts-groepspraktijk.jpg": "/images/blog/personal-branding-individuele-dierenarts-groepspraktijk-2.jpg",
    "/images/blog/post-operatieve-communicatie-dierenarts-baasjes.jpg": "/images/blog/post-operatieve-communicatie-dierenarts-baasjes-2.jpg",
    "/images/blog/praktijksoftware-migreren-dierenarts.jpg": "/images/blog/praktijksoftware-migreren-dierenarts-2.jpg",
    "/images/blog/prijslijst-dierenarts-transparant-voorrijkosten-spoedtarief-verzekering.jpg": "/images/blog/prijslijst-dierenarts-transparant-voorrijkosten-spoedtarief-verzekering-2.jpg",
    "/images/blog/prijzen-op-dierenarts-website-wat-wel-en-niet.jpg": "/images/blog/prijzen-op-dierenarts-website-wat-wel-en-niet-2.jpg",
    "/images/blog/reisvaccinaties-dierenpaspoort-zomerdrukte-omzetbron.jpg": "/images/blog/reisvaccinaties-dierenpaspoort-zomerdrukte-omzetbron-2.jpg",
    "/images/blog/review-hardware-dierenarts-nfc-qr-of-poster.jpg": "/images/blog/review-hardware-dierenarts-nfc-qr-of-poster-2.jpg",
    "/images/blog/review-na-behandeling-dierenarts.jpg": "/images/blog/review-na-behandeling-dierenarts-2.jpg",
    "/images/blog/review-respons-automatiseren-dierenarts.jpg": "/images/blog/review-respons-automatiseren-dierenarts-2.jpg",
    "/images/blog/review-strategie-dierenarts.jpg": "/images/blog/review-strategie-dierenarts-2.jpg",
    "/images/blog/review-vragen-dierenarts-na-behandeling.jpg": "/images/blog/review-vragen-dierenarts-na-behandeling-2.jpg",
    "/images/blog/reviews-dierenarts-google-verzamelen.jpg": "/images/blog/reviews-dierenarts-google-verzamelen-2.jpg",
    "/images/blog/robot-dierenarts-2026.jpg": "/images/blog/robot-dierenarts-2026-2.jpg",
    "/images/blog/same-day-afspraak-dierenarts-ai-waitlist.jpg": "/images/blog/same-day-afspraak-dierenarts-ai-waitlist-2.jpg",
    "/images/blog/samenwerken-als-dierenarts-partnerschappen.png": "/images/blog/samenwerken-als-dierenarts-partnerschappen-2.jpg",
    "/images/blog/schema-markup-dierenarts-vindbaarheid.jpg": "/images/blog/schema-markup-dierenarts-vindbaarheid-2.jpg",
    "/images/blog/seizoensmarketing-dierenarts-voorjaar.png": "/images/blog/seizoensmarketing-dierenarts-voorjaar-2.jpg",
    "/images/blog/senioren-zorg-programma-dierenarts-3-tier-pakket-preventieve-zorg.jpg": "/images/blog/senioren-zorg-programma-dierenarts-3-tier-pakket-preventieve-zorg-2.jpg",
    "/images/blog/social-media-dierenartsen-community.png": "/images/blog/social-media-dierenartsen-community-2.jpg",
    "/images/blog/specialiseren-dierenarts.png": "/images/blog/specialiseren-dierenarts-2.jpg",
    "/images/blog/spoedgevallen-dierenarts-avond-weekend.jpg": "/images/blog/spoedgevallen-dierenarts-avond-weekend-2.jpg",
    "/images/blog/spoedgevallen-dierenarts-noodoproepen-opvangen.jpg": "/images/blog/spoedgevallen-dierenarts-noodoproepen-opvangen-2.jpg",
    "/images/blog/stad-landingspaginas-dierenarts.jpg": "/images/blog/stad-landingspaginas-dierenarts-2.jpg",
    "/images/blog/tarieven-dierenarts-vertrouwen-transparantie.jpg": "/images/blog/tarieven-dierenarts-vertrouwen-transparantie-2.jpg",
    "/images/blog/telefonie-voor-dierenartsen-bereikbaar-tijdens-consulten.jpg": "/images/blog/telefonie-voor-dierenartsen-bereikbaar-tijdens-consulten-2.jpg",
    "/images/blog/telefonische-triage-dierenarts-voice-ai.jpg": "/images/blog/telefonische-triage-dierenarts-voice-ai-2.jpg",
    "/images/blog/telegeneeskunde-dierenarts-aanbieden.jpg": "/images/blog/telegeneeskunde-dierenarts-aanbieden-2.jpg",
    "/images/blog/tiktok-dierenartsen-content-vertrouwen.jpg": "/images/blog/tiktok-dierenartsen-content-vertrouwen-2.jpg",
    "/images/blog/vaccinatie-herinneringen-dierenarts-automatiseren.png": "/images/blog/vaccinatie-herinneringen-dierenarts-automatiseren-2.jpg",
    "/images/blog/vaccinatieherinneringen-dierenarts-automatisch.jpg": "/images/blog/vaccinatieherinneringen-dierenarts-automatisch-2.jpg",
    "/images/blog/voice-ai-dierenarts-welke-calls-niet-automatiseren.jpg": "/images/blog/voice-ai-dierenarts-welke-calls-niet-automatiseren-2.jpg",
    "/images/blog/voice-ai-hybride-call-center-dierenarts-piekdagen.jpg": "/images/blog/voice-ai-hybride-call-center-dierenarts-piekdagen-2.jpg",
    "/images/blog/voice-ai-trainen-dierenarts-hoeveel-data.jpg": "/images/blog/voice-ai-trainen-dierenarts-hoeveel-data-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-dierenarts.jpg": "/images/blog/voice-ai-vs-voicemail-dierenarts-2.jpg",
    "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-dierenarts.png": "/images/blog/wat-is-chatgpt-hoe-gebruik-je-het-als-dierenarts-2.jpg",
    "/images/blog/welkom-mailflow-dierenarts-eerste-consult.jpg": "/images/blog/welkom-mailflow-dierenarts-eerste-consult-2.jpg",
    "/images/blog/werkbon-facturatie-automatiseren-dierenarts-petplan-declaratie-5-minuten.jpg": "/images/blog/werkbon-facturatie-automatiseren-dierenarts-petplan-declaratie-5-minuten-2.jpg",
    "/images/blog/werkdruk-dierenartsassistente-verlagen-2026.jpg": "/images/blog/werkdruk-dierenartsassistente-verlagen-2026-2.jpg",
    "/images/blog/werkdruk-verlagen-dierenartspraktijk.jpg": "/images/blog/werkdruk-verlagen-dierenartspraktijk-2.jpg",
    "/images/blog/whatsapp-chatbot-dierenarts-avond-aanvragen.jpg": "/images/blog/whatsapp-chatbot-dierenarts-avond-aanvragen-2.jpg",
    "/images/blog/whatsapp-dierenarts-sneller-reageren-baasjes.jpg": "/images/blog/whatsapp-dierenarts-sneller-reageren-baasjes-2.jpg",
    "/images/blog/whatsapp-templates-dierenartspraktijk-7-berichten-klantreis.jpg": "/images/blog/whatsapp-templates-dierenartspraktijk-7-berichten-klantreis-2.jpg",
    "/images/blog/wie-vraagt-de-review-dierenartspraktijk.jpg": "/images/blog/wie-vraagt-de-review-dierenartspraktijk-2.jpg",
    "/images/blog/workflow-automatisering-dierenarts-hoogste-roi.jpg": "/images/blog/workflow-automatisering-dierenarts-hoogste-roi-2.jpg",
    "/images/blog/wormcyclus-jaarrooster-voor-hondenbaasjes.jpg": "/images/blog/wormcyclus-jaarrooster-voor-hondenbaasjes-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
