import {BuyMeACoffee, Github, GooglePlay} from "../components/Icons.tsx";
import {useI18n} from "../context/I18nContext.tsx";
import { Link } from "react-router-dom";
import { EXTERNAL_LINKS } from "@/constants/links";

const SectionInstall = () => {
    const {t} = useI18n();
    return (
        <section
            className="section-5 w-full min-h-[100svh] flex flex-col justify-end items-center bg-gradient-to-b from-[#A68D6E] to-[#F4E1C1] text-(--color-background) pb-2">

            <div
                className="relative z-10 flex items-center justify-end flex-col min-h-[100svh] w-full p-2 overflow-hidden animate-fade-in"
            >
                {/* === Íconos decorativos === */}
                <div
                    className="flex justify-center gap-10 mt-10 text-(--color-accent-2) animate-scale-in"
                >
                    <a
                        href={EXTERNAL_LINKS.googlePlay}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open on Google Play"
                        title="Google Play"
                        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent-2) rounded"
                    >
                        <GooglePlay size={40} className="hover:scale-110 transition-transform duration-300"/>
                    </a>
                    <a
                        href={EXTERNAL_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open GitHub repository"
                        title="GitHub"
                        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent-2) rounded"
                    >
                        <Github size={40} color="#1b1f24" className="hover:scale-110 transition-transform duration-300"/>
                    </a>
                    <a
                        href={EXTERNAL_LINKS.buyMeACoffee}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Support on Buy Me a Coffee"
                        title="Buy Me a Coffee"
                        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent-2) rounded"
                    >
                        <BuyMeACoffee size={40} color="#1b1f24" className="hover:scale-110 transition-transform duration-300"/>
                    </a>
                </div>

                {/* === Línea decorativa === */}
                <div
                    className="mt-4 w-24 h-[2px] bg-gradient-to-r from-(--color-accent) via-(--color-accent-2) to-(--color-accent-3) rounded-full opacity-90 animate-fade-in"
                />

                {/* === politicas === */}
                <p
                    className="mt-2 text-sm text-(--color-text-secondary) font-light tracking-wide italic select-none max-w-xl animate-fade-in"
                >
                    <Link to="/privacy/iog26" className="text-(--color-accent) font-medium not-italic">
                        {t('section5.privacyPolicy')}
                    </Link>
                </p>
            </div>
        </section>

    );
};
export default SectionInstall;
