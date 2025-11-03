import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";
import { useAuth } from "../../context/authContext";

export default function CVPreview2({ data }) {
  const { basicDetails, education, projects, experience, skills } = data;
  const componentRef = useRef();
  const { user } = useAuth;

  const handlePaymentAndDownload = async () => {
    try {
      const data = {
        amount: 500,
        currency: "INR",
        receipt: "qwsaq1",
      };
      console.log("Payment initate");
      const { data: order } = await axios.post(
        "http://localhost:9000/api/payment/create-order",
        data,
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
          withCredentials: true,
        }
      );

      const options = {
        key: "rzp_test_RamRhwcu8zpb4v",
        amount: order.amount,
        currency: order.currency,
        name: "CV Builder",
        description: "PDF Download Payment",
        order_id: order.id,
        handler: async function (response) {
          await handleDownloadPDF();
          setTimeout(() => navigate("/dashboard"), 1500);
        },
        prefill: {
          name: "Rajesh Doari",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: { color: "#3399cc" },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error(err);
      alert("Payment initiation failed.");
    }
  };
  const handleDownloadPDF = async () => {
    const element = componentRef.current;
    if (!element) return;

    const clone = element.cloneNode(true);

    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.left = "0";
    container.style.top = "0";
    container.style.width = "800px";
    container.style.background = "#ffffff";
    container.style.padding = "20px";
    container.style.zIndex = "-1";
    container.style.display = "block";
    container.style.opacity = "1";

    container.appendChild(clone);
    document.body.appendChild(container);

    clone.querySelectorAll("*").forEach((el) => {
      const style = window.getComputedStyle(el);
      if (style.color.includes("oklch")) el.style.color = "#000000";
      if (style.backgroundColor.includes("oklch"))
        el.style.backgroundColor = "#ffffff";
    });

    await new Promise((r) => setTimeout(r, 100));

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${basicDetails.name || "My_CV"}.pdf`);

    document.body.removeChild(container);
  };

  return (
    <div>
      <div ref={componentRef} className="p-6 bg-white font-serif text-black">
        <h1 className="text-3xl font-bold text-green-700">
          {basicDetails.name}
        </h1>
        <p className="text-sm">{basicDetails.email}</p>
        <p className="text-sm">{basicDetails.phone}</p>
        <p className="mt-2 italic">{basicDetails.intro}</p>

        <div className="mt-4">
          <h2 className="text-xl text-green-700 border-b mb-2">Education</h2>
          {education.map((e, i) => (
            <div key={i} className="mb-2">
              <b>{e.degree}</b> - {e.institution} ({e.percentage}%)
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h2 className="text-xl text-green-700 border-b mb-2">Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <b>{exp.position}</b> @ {exp.organization} ({exp.technologies})
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h2 className="text-xl text-green-700 border-b mb-2">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="mb-2">
              <b>{p.title}</b>
              <p>{p.description}</p>
              {p.technologies && <p>Technologies: {p.technologies}</p>}
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h2 className="text-xl text-green-700 border-b mb-2">Skills</h2>
          <ul className="list-disc ml-5">
            {skills.map((s, i) => (
              <li key={i}>
                {s.skill} - {s.percentage}%
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={handlePaymentAndDownload}
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}
