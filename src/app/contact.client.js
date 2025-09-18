"use client";
import Styles from "../app/ui/button/button.module.css";

const Mensaje = ({ title, card }) => {
  const handleSaveContact = () => {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${card.nombreTarjeta}
TEL;TYPE=WORK,VOICE:${card.telefonoMovil ? card.telefonoMovil : card.telefonoFijo}
EMAIL:${card?.direccionCorreo ? card?.direccionCorreo : ""}

END:VCARD`;

    try {
      const blob = new Blob([vCard], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "archivo.vcf");
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Cleanup the object URL after use
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading contact:", error);
      alert("Error downloading contact. Please try again.");
    }
  };

  return (
    <div>
      <button
        className="bg-gradient-to-b from-[#003458] to-[#0098ff] text-white rounded-md py-2 w-[450px] mt-2 mb-2 text-2xl"
        onClick={handleSaveContact}
      >
        {title}
      </button>
    </div>
  );
};

export default Mensaje;
