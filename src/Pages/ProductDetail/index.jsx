import { Box, Button, Container, Typography } from "@mui/material";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { products, catalogSpecifications, productTechnicalDrawings } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, direction, t } = useLanguage();
  const backPath = location.state?.from || "/shop";
  const product = products.find((item) => item.id === Number(id));
  const title = product ? (language === "en" ? product.titleEn || product.title : product.title) : "";
  const description = product ? (language === "en" ? product.descriptionEn || product.description : product.description) : "";
  const familySpecs = product ? catalogSpecifications[product.category] : null;
  const technicalDrawings = product ? (productTechnicalDrawings[product.id] || []) : [];

  if (!product) return (
    <Container maxWidth="md" dir={direction} sx={{ py: 6, textAlign: "center", mt: 8 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>{t("محصول موردنظر پیدا نشد.")}</Typography>
      <Button variant="contained" onClick={() => navigate(backPath)} sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: "bold" }}>{t("بازگشت به محصولات")}</Button>
    </Container>
  );

  return (
    <Box dir={direction} sx={{ width: "100%", boxSizing: "border-box", px: { xs: 2, sm: 4, md: 6 }, pt: { xs: 12, sm: 14 }, pb: { xs: 4, sm: 6 } }}>
      <Container maxWidth="lg" disableGutters>
        <Box sx={{ width: "100%", boxSizing: "border-box", p: { xs: 2, sm: 4, md: 5 }, borderRadius: 3, bgcolor: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.12)", transition: "box-shadow .3s ease", "&:hover": { boxShadow: "0 10px 32px rgba(0,0,0,.18)" } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 5 }, alignItems: "center" }}>
            <Box sx={{ width: "100%", height: { xs: 280, sm: 350, md: 400 }, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#f7f7f7", borderRadius: 2, overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,.12)" }}>
              <Box component="img" src={product.image} alt={title} sx={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h4" fontWeight="bold" sx={{ fontSize: { xs: "1.5rem", sm: "2rem" }, overflowWrap: "anywhere" }}>{title}</Typography>
              <Typography sx={{ mt: 3, lineHeight: 2.2, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{description}</Typography>
              {product.price > 0 && <Typography sx={{ mt: 3 }} fontWeight="bold" color="primary">{product.price.toLocaleString(language === "fa" ? "fa-IR" : "en-US")} {t("تومان")}</Typography>}
            </Box>
          </Box>
        </Box>
        {familySpecs && <Box sx={{ mt: 4, p: { xs: 2, sm: 3 }, borderRadius: 3, bgcolor: "#fff", border: "1px solid #e0ecea", boxShadow: "0 8px 28px rgba(21,52,52,.06)" }}>
          <Typography variant="h5" fontWeight={900} sx={{ mb: 1.5, color: "#173336" }}>{language === "en" ? familySpecs.heading.split(" / ")[1] || familySpecs.heading : familySpecs.heading.split(" / ")[0]}</Typography>
          <Typography sx={{ lineHeight: 2, color: "text.secondary", mb: 1 }}>{language === "en" ? familySpecs.materialsEn : familySpecs.materialsFa}</Typography>
          <Typography sx={{ lineHeight: 2, color: "text.secondary", mb: 2 }}>{language === "en" ? familySpecs.usageEn : familySpecs.usageFa}</Typography>
          <Typography sx={{ fontWeight: 900, mb: 1.5 }}>{language === "en" ? "Catalogue specifications by model" : "مشخصات کاتالوگ به تفکیک مدل"}</Typography>
          <Box sx={{ width: "100%", overflowX: "auto", border: "1px solid #e3ecea", borderRadius: 2 }}>
            <Box component="table" sx={{ width: "100%", minWidth: Math.max(620, familySpecs.columns.length * 78), borderCollapse: "collapse", fontSize: 13, direction: "ltr", "& th": { bgcolor: "#eaf7f5", color: "#174e4b", fontWeight: 900, whiteSpace: "nowrap" }, "& th, & td": { borderBottom: "1px solid #e3ecea", px: 1.2, py: 1, textAlign: "center", whiteSpace: "nowrap" }, "& tbody tr:nth-of-type(even)": { bgcolor: "#fafdfc" } }}>
              <thead><tr>{familySpecs.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
              <tbody>{familySpecs.rows.map((row, index) => <tr key={`${row[0]}-${index}`}>{row.map((value, cellIndex) => <td key={`${row[0]}-${cellIndex}`}>{value}</td>)}</tr>)}</tbody>
            </Box>
          </Box>
          <Typography sx={{ mt: 1.5, fontSize: 12, color: "text.secondary", lineHeight: 1.8 }}>{language === "en" ? "Note: this table lists models in the same catalogue family. Confirm the exact model-to-image match and units with the company before publishing a quote." : "توجه: جدول بالا مدل‌های درج‌شده در خانواده کاتالوگ را نشان می‌دهد. پیش از انتشار قیمت یا سفارش، تطبیق دقیق مدل با تصویر و واحدها را با شرکت تأیید کنید."}</Typography>
        </Box>}
        {technicalDrawings.length > 0 && <Box sx={{ mt: 4, p: { xs: 2, sm: 3 }, borderRadius: 3, bgcolor: "#fff", border: "1px solid #e0ecea", boxShadow: "0 8px 28px rgba(21,52,52,.06)" }}>
          <Typography variant="h5" fontWeight={900} sx={{ mb: 2, color: "#173336" }}>{language === "en" ? "Related technical drawings" : "نقشه‌ها و تصاویر فنی مرتبط"}</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" }, gap: 2 }}>
            {technicalDrawings.map((drawing) => <Box key={drawing.src} sx={{ minWidth: 0, border: "1px solid #e3ecea", borderRadius: 2, overflow: "hidden", bgcolor: "#fbfdfd" }}>
              <Box component="img" src={drawing.src} alt={language === "en" ? drawing.titleEn || drawing.title : drawing.title} loading="lazy" sx={{ display: "block", width: "100%", maxHeight: 420, objectFit: "contain", bgcolor: "#fff", p: 1 }} />
              <Box sx={{ p: 1.5 }}>
                <Typography fontWeight={800} sx={{ fontSize: 14 }}>{language === "en" ? drawing.titleEn || drawing.title : drawing.title}</Typography>
                <Typography sx={{ mt: .5, color: "text.secondary", fontSize: 12, lineHeight: 1.8 }}>{language === "en" ? drawing.noteEn || "Reference drawing from the supplied catalogue." : drawing.note}</Typography>
              </Box>
            </Box>)}
          </Box>
          <Typography sx={{ mt: 1.5, fontSize: 12, color: "text.secondary", lineHeight: 1.8 }}>{language === "en" ? "Drawings are grouped by product family where the presentation does not confirm an exact model match." : "در مواردی که فایل ارائه‌شده مدل دقیق را مشخص نمی‌کند، نقشه‌ها بر اساس خانواده محصول گروه‌بندی شده‌اند."}</Typography>
        </Box>}
        <Box sx={{ display: "flex", justifyContent: "center", mt: { xs: 4, md: 6 } }}>
          <Button variant="contained" onClick={() => navigate(backPath)} sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: "bold" }}>{t("بازگشت به محصولات")}</Button>
        </Box>
      </Container>
    </Box>
  );
}
