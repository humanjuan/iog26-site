import { useEffect, useRef, useState } from "react";
import Footer from "./Footer.tsx";
import Home from "../sections/Home.tsx";
import SectionBlockCalls from "../sections/SectionBlockCalls.tsx";
import SectionStats from "../sections/SectionStats.tsx";
import SectionBlockPrefixes from "../sections/SectionBlockPrefixes.tsx";
import SectionSettings from "../sections/SectionSettings.tsx";
import PhoneMockup from "../components/PhoneMockup.tsx";
import SectionInstall from "../sections/SectionInstall.tsx";
import Languages from "../components/Languages.tsx";
import { I18nProvider } from "../context/I18nContext.tsx";

interface LandingProps {
    includeLayout?: boolean;
}

const Landing = ({ includeLayout = false }: LandingProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeSection, setActiveSection] = useState<number>(0);
    const [isPhoneVisible, setIsPhoneVisible] = useState<boolean>(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const sections = [
            { selector: "home", index: 0, visible: false },
            { selector: "section-1", index: 1, visible: true },
            { selector: "section-2", index: 2, visible: true },
            { selector: "section-3", index: 3, visible: true },
            { selector: "section-4", index: 4, visible: true },
            { selector: "section-5", index: 5, visible: true },
        ];

        const handleScroll = () => {
            if (container.scrollTop < 120) {
                setIsPhoneVisible(false);
                setActiveSection(0);
            }
        };

        const observerOptions = {
            root: container,
            threshold: [0.2, 0.5, 0.8],
        };

        const observer = new IntersectionObserver((entries) => {
            if (container.scrollTop < 120) {
                setIsPhoneVisible(false);
                setActiveSection(0);
                return;
            }

            const intersecting = entries.filter((e) => e.isIntersecting);
            if (intersecting.length > 0) {
                // Seleccionar la sección con mayor ratio de visibilidad en pantalla
                intersecting.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                const topEntry = intersecting[0];
                const targetClass = topEntry.target.className;
                const matched = sections.find((s) => targetClass.includes(s.selector));
                if (matched) {
                    setIsPhoneVisible(matched.visible);
                    setActiveSection(matched.index);
                }
            }
        }, observerOptions);

        sections.forEach(({ selector }) => {
            const el = container.querySelector(`.${selector}`);
            if (el) observer.observe(el);
        });

        container.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            container.removeEventListener("scroll", handleScroll);
            observer.disconnect();
        };
    }, []);

    const getDesktopPositionClass = (section: number) => {
        switch (section) {
            case 1:
                return "md:-translate-x-[calc(50%+20vw)] md:-rotate-y-12";
            case 2:
                return "md:-translate-x-[calc(50%-20vw)] md:rotate-y-12";
            case 3:
                return "md:-translate-x-[calc(50%+20vw)] md:-rotate-y-12";
            case 4:
                return "md:-translate-x-[calc(50%-20vw)] md:rotate-y-12";
            case 5:
                return "md:-translate-x-1/2 md:rotate-y-0";
            default:
                return "md:-translate-x-1/2";
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-(--color-background) text-(--color-text)">
            <div className="bg-noise fixed pointer-events-none select-none z-20" aria-hidden="true"></div>

            <main
                id="scroller"
                ref={containerRef}
                className="relative z-10 h-[100svh] overflow-y-scroll overflow-x-hidden snap-y snap-mandatory no-scrollbar"
            >
                <I18nProvider>
                    <Languages />
                    <Home />

                    {/* Teléfono persistente */}
                    <div
                        className={`fixed left-1/2 top-5 md:top-1/2 md:-translate-y-1/2 z-30 pointer-events-none [perspective:1400px] [transform-style:preserve-3d] transition-all duration-500 ease-out -translate-x-1/2 ${getDesktopPositionClass(activeSection)} ${isPhoneVisible && activeSection > 0 ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-90 invisible'}`}
                    >
                        <div className="w-[210px] sm:w-[240px] md:w-[260px] rounded-[2rem] [transform-style:preserve-3d] origin-center shadow-[0_80px_160px_rgba(0,0,0,0.25),24px_70px_90px_rgba(0,0,0,0.35),0_10px_20px_rgba(0,0,0,0.5)]">
                            <PhoneMockup activeIndex={Math.max(0, activeSection - 1)} />
                        </div>
                    </div>

                    {/* Secciones */}
                    <SectionBlockCalls />
                    <SectionBlockPrefixes />
                    <SectionStats />
                    <SectionSettings />
                    <SectionInstall />
                </I18nProvider>
            </main>

            <p className="sr-only">
                iOG26 Call Filter is an Android application created by Human Juan (Juan Alejandro),
                designed to block unwanted phone calls such as spam, anonymous callers, unknown callers,
                and custom numbers or prefixes chosen by the user.
                All filtering logic is performed on-device using Android's CallScreeningService,
                ensuring full privacy and zero data upload.
                The app includes a dashboard with blocking statistics, a daily digest notification,
                translation support in English, Spanish, and Italian,
                and customizable settings for call log visibility and notification behavior.
                Learn more about the creator at https://humanjuan.com.
            </p>

            {!includeLayout && <Footer />}
        </div>
    );
};

export default Landing;
