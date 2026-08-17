import { useI18n } from "@/context/I18nContext.tsx";
import enImageBlock from "@/assets/img/en_block.webp";
import enImageBlockMobile from "@/assets/img/en_block_mobile.webp";
import esImageBlock from "@/assets/img/es_block.webp";
import esImageBlockMobile from "@/assets/img/es_block_mobile.webp";
import itImageBlock from "@/assets/img/it_block.webp";
import itImageBlockMobile from "@/assets/img/it_block_mobile.webp";

import enImagePrefix from "@/assets/img/en_prefix.webp";
import enImagePrefixMobile from "@/assets/img/en_prefix_mobile.webp";
import esImagePrefix from "@/assets/img/es_prefix.webp";
import esImagePrefixMobile from "@/assets/img/es_prefix_mobile.webp";
import itImagePrefix from "@/assets/img/it_prefix.webp";
import itImagePrefixMobile from "@/assets/img/it_prefix_mobile.webp";

import enImageStats from "@/assets/img/en_stats.webp";
import enImageStatsMobile from "@/assets/img/en_stats_mobile.webp";
import esImageStats from "@/assets/img/es_stats.webp";
import esImageStatsMobile from "@/assets/img/es_stats_mobile.webp";
import itImageStats from "@/assets/img/it_stats.webp";
import itImageStatsMobile from "@/assets/img/it_stats_mobile.webp";

import enImageSetting from "@/assets/img/en_setting.webp";
import enImageSettingMobile from "@/assets/img/en_setting_mobile.webp";
import esImageSetting from "@/assets/img/es_setting.webp";
import esImageSettingMobile from "@/assets/img/es_setting_mobile.webp";
import itImageSetting from "@/assets/img/it_setting.webp";
import itImageSettingMobile from "@/assets/img/it_setting_mobile.webp";
import logo from "/logo.webp";

interface PhoneMockupProps {
    activeIndex?: number;
}

const PhoneMockup = ({ activeIndex = 0 }: PhoneMockupProps) => {
    const { lang } = useI18n();

    const blockImg = lang === 'es' ? { desktop: esImageBlock, mobile: esImageBlockMobile }
        : lang === 'it' ? { desktop: itImageBlock, mobile: itImageBlockMobile }
        : { desktop: enImageBlock, mobile: enImageBlockMobile };

    const prefixImg = lang === 'es' ? { desktop: esImagePrefix, mobile: esImagePrefixMobile }
        : lang === 'it' ? { desktop: itImagePrefix, mobile: itImagePrefixMobile }
        : { desktop: enImagePrefix, mobile: enImagePrefixMobile };

    const statsImg = lang === 'es' ? { desktop: esImageStats, mobile: esImageStatsMobile }
        : lang === 'it' ? { desktop: itImageStats, mobile: itImageStatsMobile }
        : { desktop: enImageStats, mobile: enImageStatsMobile };

    const settingImg = lang === 'es' ? { desktop: esImageSetting, mobile: esImageSettingMobile }
        : lang === 'it' ? { desktop: itImageSetting, mobile: itImageSettingMobile }
        : { desktop: enImageSetting, mobile: enImageSettingMobile };

    return (
        <div className="phone3d relative w-full aspect-[9/19.5] rounded-4xl md:-mt-26">
            <div className="absolute inset-0 bg-[#0d0d0d] rounded-4xl shadow-xl backface-hidden [transform:translateZ(4px)]">
                {/* Sección 1: Bloqueo por número (LCP) */}
                <img
                    src={blockImg.desktop}
                    srcSet={`${blockImg.mobile} 448w, ${blockImg.desktop} 896w`}
                    sizes="(max-width: 640px) 240px, (max-width: 768px) 240px, 260px"
                    alt="Pantalla de bloqueo por número"
                    width={896}
                    height={2000}
                    loading="eager"
                    decoding="async"
                    className={`phone-screen absolute inset-0 w-full h-full object-cover rounded-4xl p-1 transition-opacity duration-500 ease-in-out ${activeIndex === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />

                {/* Sección 2: Bloqueo por prefijo */}
                <img
                    src={prefixImg.desktop}
                    srcSet={`${prefixImg.mobile} 448w, ${prefixImg.desktop} 896w`}
                    sizes="(max-width: 640px) 240px, (max-width: 768px) 240px, 260px"
                    alt="Pantalla de bloqueo por prefijo"
                    width={896}
                    height={2000}
                    loading="lazy"
                    decoding="async"
                    className={`phone-screen absolute inset-0 w-full h-full object-cover rounded-4xl p-1 transition-opacity duration-500 ease-in-out ${activeIndex === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />

                {/* Sección 3: Estadísticas */}
                <img
                    src={statsImg.desktop}
                    srcSet={`${statsImg.mobile} 448w, ${statsImg.desktop} 896w`}
                    sizes="(max-width: 640px) 240px, (max-width: 768px) 240px, 260px"
                    alt="Pantalla de estadísticas"
                    width={896}
                    height={2000}
                    loading="lazy"
                    decoding="async"
                    className={`phone-screen absolute inset-0 w-full h-full object-cover rounded-4xl p-1 transition-opacity duration-500 ease-in-out ${activeIndex === 2 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />

                {/* Sección 4: Configuración */}
                <img
                    src={settingImg.desktop}
                    srcSet={`${settingImg.mobile} 448w, ${settingImg.desktop} 896w`}
                    sizes="(max-width: 640px) 240px, (max-width: 768px) 240px, 260px"
                    alt="Pantalla de ajustes"
                    width={896}
                    height={2000}
                    loading="lazy"
                    decoding="async"
                    className={`phone-screen absolute inset-0 w-full h-full object-cover rounded-4xl p-1 transition-opacity duration-500 ease-in-out ${activeIndex === 3 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />

                {/* Sección 5: Install */}
                <img
                    src={logo}
                    alt="Logo iOG26"
                    width={500}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className={`phone-screen absolute inset-0 w-full h-auto object-center mt-26 p-1 transition-opacity duration-500 ease-in-out ${activeIndex === 4 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />
            </div>
        </div>
    );
};

export default PhoneMockup;