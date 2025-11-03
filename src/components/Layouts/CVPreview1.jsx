import { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axios from "axios";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/authContext";

export default function CVPreview1({ data }) {
  const { basicDetails, education, experience, projects, skills, socials } =
    data;
  const componentRef = useRef();
  const navigate = useNavigate();
  const { user } = useAuth();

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

    // Clone element and override styles to avoid "oklch" errors
    const clone = element.cloneNode(true);
    clone.style.backgroundColor = "#ffffff"; // white background
    clone.querySelectorAll("*").forEach((el) => {
      const style = window.getComputedStyle(el);
      // Replace unsupported oklch colors with safe hex colors
      if (style.color.includes("oklch")) el.style.color = "#000000";
      if (style.backgroundColor.includes("oklch"))
        el.style.backgroundColor = "#ffffff";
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

  return (
    <div>
      <div
        ref={componentRef}
        className="p-6 border rounded shadow font-sans bg-white text-black"
      >
        {basicDetails.image && (
          <img
            src={basicDetails.image}
            alt="Profile"
            className="w-24 h-24 rounded-full mb-4 object-cover"
          />
        )}
        <h1 className="text-2xl font-bold">{basicDetails.name}</h1>
        <p>{basicDetails.email}</p>
        <p>{basicDetails.phone}</p>
        <p>
          {basicDetails.address}, {basicDetails.city}, {basicDetails.state}{" "}
          {basicDetails.pincode}
        </p>
        <p className="mt-2 italic">{basicDetails.intro}</p>

        <Section
          title="Education"
          data={education}
          fields={["degree", "institution", "percentage", "year"]}
        />
        <Section
          title="Experience"
          data={experience}
          fields={["organization", "position", "ctc", "technologies"]}
        />
        <Section
          title="Projects"
          data={projects}
          fields={["title", "description", "technologies"]}
        />
        <Section
          title="Skills"
          data={skills}
          fields={["skill", "percentage"]}
        />
        <Section
          title="Social Profiles"
          data={socials}
          fields={["platform", "link"]}
        />
      </div>

      <div className="flex justify-end mt-4">
        <button
          onClick={handlePaymentAndDownload}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

function Section({ title, data, fields }) {
  if (!data?.length) return null;
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold border-b mb-2">{title}</h2>
      {data.map((item, i) => (
        <div key={i} className="text-sm mb-1">
          {fields.map(
            (f) =>
              item[f] && (
                <span key={f} className="mr-2">
                  <b>{f}:</b> {item[f]}
                </span>
              )
          )}
        </div>
      ))}
    </div>
  );
}
