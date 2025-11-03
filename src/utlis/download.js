import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export async function downloadPDF(element, filename = "My_CV") {
  if (!element) return;

  // Clone DOM node to safely modify styles for PDF
  const clone = element.cloneNode(true);
  clone.style.backgroundColor = "#ffffff"; // Ensure white background

  clone.querySelectorAll("*").forEach((el) => {
    const style = window.getComputedStyle(el);
    if (style.color.includes("oklch")) el.style.color = "#000000";
    if (style.backgroundColor.includes("oklch"))
      el.style.backgroundColor = "#ffffff";
  });

  document.body.appendChild(clone); // temporarily add to DOM

  const canvas = await html2canvas(clone, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
    scrollX: 0,
    scrollY: 0,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = pdfHeight;
  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
  heightLeft -= pdf.internal.pageSize.getHeight();

  while (heightLeft > 0) {
    position = heightLeft - pdfHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, pdfHeight);
    heightLeft -= pdf.internal.pageSize.getHeight();
  }
const handleDownloadPDF = async () => {
    const element = componentRef.current;

    // Clone element and override styles to avoid "oklch" errors
    const clone = element.cloneNode(true);
    clone.style.backgroundColor = "#ffffff"; // white background
    clone.querySelectorAll("*").forEach((el) => {
      const style = window.getComputedStyle(el);
      // Replace unsupported oklch colors with safe hex colors
      if (style.color.includes("oklch")) el.style.color = "#000000";
      if (style.backgroundColor.includes("oklch")) el.style.backgroundColor = "#ffffff";
    });

    document.body.appendChild(clone); // temporarily attach to DOM

    const canvas = await html2canvas(clone, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${basicDetails.name || "My_CV"}.pdf`);

    document.body.removeChild(clone); // clean up
  };
  pdf.save(`${filename}.pdf`);
  document.body.removeChild(clone);
}
