import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import HeroDefault from "./HeroDefault";
import HeroVideo from "./HeroVideo";
import HeroSlider from "./HeroSlider";
import HeroFixed from "./HeroFixed";

type SlideData = {
  badge?: string;
  title: string;
  description?: string;
  image?: { asset: { _ref: string } };
  backgroundColor?: string;
  accentColor?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

type SiteSettings = {
  heroType?: "default" | "video" | "slider" | "fixed";
  // video
  videoSource?: "url" | "upload";
  videoUrl?: string;
  videoFile?: { asset?: { url?: string } };
  videoTitle?: string;
  videoSubtitle?: string;
  videoCtaLabel?: string;
  videoCtaHref?: string;
  // slider
  sliderSlides?: SlideData[];
  // fixed
  fixedImage?: { asset: { _ref: string } };
  fixedTitle?: string;
  fixedSubtitle?: string;
  fixedCtaLabel?: string;
  fixedCtaHref?: string;
};

async function getHeroSettings(): Promise<SiteSettings> {
  try {
    const settings = await client.fetch<SiteSettings>(
      `*[_type == "siteSettings" && _id == "siteSettings"][0]{
        heroType,
        videoSource,
        videoUrl,
        "videoFile": videoFile { asset-> { url } },
        videoTitle,
        videoSubtitle,
        videoCtaLabel,
        videoCtaHref,
        sliderSlides[] {
          badge,
          title,
          description,
          image,
          backgroundColor,
          accentColor,
          ctaLabel,
          ctaHref
        },
        fixedImage,
        fixedTitle,
        fixedSubtitle,
        fixedCtaLabel,
        fixedCtaHref
      }`,
      {},
      { next: { revalidate: 60 } }
    );
    return settings ?? {};
  } catch {
    return {};
  }
}

const Hero = async () => {
  const s = await getHeroSettings();
  const heroType = s.heroType ?? "default";

  switch (heroType) {
    case "video": {
      // Resolve video URL from either source option
      const resolvedVideoUrl =
        s.videoSource === "upload"
          ? (s.videoFile?.asset?.url ?? null)
          : (s.videoUrl ?? null);
      return (
        <HeroVideo
          videoUrl={resolvedVideoUrl}
          title={s.videoTitle}
          subtitle={s.videoSubtitle}
          ctaLabel={s.videoCtaLabel}
          ctaHref={s.videoCtaHref}
        />
      );
    }

    case "slider": {
      const slides = (s.sliderSlides ?? []).map((slide) => ({
        ...slide,
        imageUrl: slide.image?.asset
          ? urlFor(slide.image).width(480).height(500).url()
          : null,
      }));
      return <HeroSlider slides={slides} />;
    }

    case "fixed": {
      const fixedImageUrl = s.fixedImage?.asset
        ? urlFor(s.fixedImage).width(1440).url()
        : null;
      return (
        <HeroFixed
          imageUrl={fixedImageUrl}
          title={s.fixedTitle}
          subtitle={s.fixedSubtitle}
          ctaLabel={s.fixedCtaLabel}
          ctaHref={s.fixedCtaHref}
        />
      );
    }

    default:
      return <HeroDefault />;
  }
};

export default Hero;
