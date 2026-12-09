import { useState } from "react";
import {
  Box, Container, Typography, Card, CardMedia, Dialog, IconButton,
  Chip, Stack,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import NewspaperRoundedIcon from "@mui/icons-material/NewspaperRounded";
import { useLanguage } from "../../i18n/LanguageContext";

const gallery = [
  { src: "/factory/photo_1_2026-11-01_11-58-08.jpg", alt: "نمایی از سالن تولید شرکت شهاب فر طوس" },
  { src: "/factory/photo_4_2026-11-01_11-58-08.jpg", alt: "تجهیزات و ماشین‌آلات تولید" },
  { src: "/factory/photo_8_2026-11-01_11-58-08.jpg", alt: "فضای داخلی مجموعه تولیدی" },
  { src: "/factory/photo_12_2026-11-01_11-58-08.jpg", alt: "بخشی از خط تولید شرکت" },
];

export default function News() {
  const { direction, language, t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);
  const english = language === "en";

  return (
    <Box dir={direction} sx={{ bgcolor: "#f7faf9", minHeight: "70vh", pt: { xs: 12, md: 14 }, pb: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ color: "#0c9f96", mb: 1 }}>
            <NewspaperRoundedIcon />
            <Typography sx={{ fontWeight: 900, letterSpacing: ".04em" }}>{t("تازه‌های شهاب فر طوس")}</Typography>
          </Stack>
          <Typography variant="h3" sx={{ fontWeight: 950, color: "#172b2d", fontSize: { xs: 27, sm: 34, md: 42 }, lineHeight: 1.6 }}>
            {t("اخبار و رویدادها")}
          </Typography>
          <Box sx={{ width: 68, height: 4, bgcolor: "#36c7b8", borderRadius: 9, mx: "auto", mt: 1 }} />
          <Typography sx={{ color: "#718183", mt: 2, maxWidth: 650, mx: "auto", lineHeight: 2 }}>
            {t("آخرین خبرها، رویدادها و فعالیت‌های شرکت شهاب فر طوس را در این بخش دنبال کنید.")}
          </Typography>
        </Box>

        <Card elevation={0} sx={{ overflow: "hidden", borderRadius: { xs: 3, md: 4 }, border: "1px solid #e3eeec", boxShadow: "0 20px 60px rgba(20,55,55,.07)", bgcolor: "#fff" }}>
          <Box sx={{ p: { xs: 2.5, md: 4 }, pb: { xs: 2, md: 3 }, background: "linear-gradient(120deg, #102426 0%, #173c3d 100%)", color: "#fff", position: "relative", overflow: "hidden" }}>
            <Box sx={{ position: "absolute", width: 240, height: 240, borderRadius: "50%", bgcolor: "rgba(54,199,184,.10)", insetInlineEnd: -80, top: -140 }} />
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, position: "relative" }}>
              <Chip label={t("رویداد نمایشگاهی")} size="small" sx={{ bgcolor: "rgba(54,199,184,.16)", color: "#80eee2", border: "1px solid rgba(128,238,226,.25)", fontWeight: 800 }} />
              <Typography sx={{ color: "rgba(255,255,255,.62)", fontSize: 12 }}>{t("اخبار شرکت")}</Typography>
            </Stack>
            <Typography variant="h4" sx={{ fontWeight: 950, fontSize: { xs: 22, md: 32 }, lineHeight: 1.8, maxWidth: 850, position: "relative" }}>
              {t("حضور شهاب فر طوس در بیست‌وششمین نمایشگاه بین‌المللی صنعت برق ایران")}
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,.72)", mt: 1.5, lineHeight: 2, maxWidth: 780, position: "relative", fontSize: { xs: 13, md: 15 } }}>
              {t("گامی برای معرفی توانمندی‌ها، توسعه ارتباطات تخصصی و آشنایی نزدیک‌تر فعالان صنعت با محصولات و راهکارهای تولیدی شرکت.")}
            </Typography>
          </Box>

          <Box sx={{ p: { xs: 2.5, md: 4 } }}>
            <Typography sx={{ color: "#405254", lineHeight: 2.25, fontSize: { xs: 14, md: 15.5 }, textAlign: "justify" }}>
              {t("شرکت تولیدی صنعتی شهاب فر طوس با تمرکز بر طراحی و تولید انواع قرقره‌های صنعتی سیم و کابل، قرقره‌های سیم‌لاکی و قطعات پلاستیکی موردنیاز صنایع، حضور در بیست‌وششمین نمایشگاه بین‌المللی صنعت برق ایران را فرصتی ارزشمند برای معرفی ظرفیت‌ها و توانمندی‌های خود می‌داند. این رویداد بستری مناسب برای گفت‌وگو با متخصصان، تولیدکنندگان و فعالان صنعت برق، تبادل تجربه و شناخت نیازهای روز بازار فراهم می‌کند.")}
            </Typography>
            <Typography sx={{ color: "#405254", lineHeight: 2.25, fontSize: { xs: 14, md: 15.5 }, textAlign: "justify", mt: 2 }}>
              {t("شهاب فر طوس همواره تلاش کرده است با تکیه بر تجربه تولید، دانش فنی و توجه به کیفیت، محصولاتی متناسب با نیاز مشتریان صنعتی ارائه کند. امیدواریم ارتباطات شکل‌گرفته در این رویداد زمینه‌ساز همکاری‌های مؤثرتر و گسترش تعامل با فعالان این حوزه باشد.")}
            </Typography>

            <Box sx={{ mt: { xs: 4, md: 5 } }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 2.5 }}>
                <Typography variant="h5" sx={{ color: "#173638", fontWeight: 950, fontSize: { xs: 18, md: 22 } }}>{t("گالری تصاویر")}</Typography>
                <Typography sx={{ color: "#829293", fontSize: 12 }}>{english ? "4 photos" : "۴ تصویر"}</Typography>
              </Box>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, minmax(0, 1fr))" }, gap: { xs: 1.2, md: 2 } }}>
                {gallery.map((item, index) => (
                  <Box key={item.src} onClick={() => setSelectedImage(item)} role="button" tabIndex={0}
                    onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedImage(item); }}
                    sx={{ cursor: "pointer", overflow: "hidden", borderRadius: 2.5, position: "relative", bgcolor: "#e9f0ef", aspectRatio: "4 / 3", outlineOffset: 3, "&:hover img": { transform: "scale(1.055)" } }}>
                    <CardMedia component="img" image={item.src} alt={t(item.alt)} loading="lazy" sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .35s ease" }} />
                    <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 55%, rgba(5,25,26,.62))" }} />
                    <Typography sx={{ position: "absolute", bottom: 1, insetInlineStart: 1.5, color: "#fff", fontSize: 11, fontWeight: 800 }}>{english ? `Photo ${index + 1}` : `تصویر ${index + 1}`}</Typography>
                  </Box>
                ))}
              </Box>
              <Typography sx={{ color: "#8a999a", fontSize: 11, mt: 1.5, lineHeight: 1.9 }}>
                {t("تصاویر فعلی، نمایی از فضای تولید شرکت هستند و برای تکمیل گزارش نمایشگاه می‌توان آن‌ها را با عکس‌های اختصاصی رویداد جایگزین کرد.")}
              </Typography>
            </Box>
          </Box>
        </Card>

        <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
          <Box component="a" href="/" sx={{ display: "inline-flex", alignItems: "center", gap: 1, color: "#087f78", textDecoration: "none", fontWeight: 850, fontSize: 14, p: 1, "&:hover": { color: "#075e59" } }}>
            {t("بازگشت به صفحه اصلی")} <ArrowBackRoundedIcon sx={{ fontSize: 18, transform: direction === "rtl" ? "none" : "rotate(180deg)" }} />
          </Box>
        </Box>
      </Container>

      <Dialog open={Boolean(selectedImage)} onClose={() => setSelectedImage(null)} maxWidth="lg" fullWidth PaperProps={{ sx: { bgcolor: "#0b1718", borderRadius: 3, overflow: "hidden" } }}>
        <IconButton onClick={() => setSelectedImage(null)} aria-label={t("بستن")} sx={{ position: "absolute", top: 8, insetInlineEnd: 8, zIndex: 2, bgcolor: "rgba(0,0,0,.55)", color: "#fff", "&:hover": { bgcolor: "rgba(0,0,0,.8)" } }}><CloseRoundedIcon /></IconButton>
        {selectedImage && <Box component="img" src={selectedImage.src} alt={t(selectedImage.alt)} sx={{ display: "block", width: "100%", maxHeight: "82vh", objectFit: "contain" }} />}
      </Dialog>
    </Box>
  );
}
