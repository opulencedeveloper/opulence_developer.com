const handleWhatsAppClick = (message, phoneNumber) => {

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;

  window.open(whatsappUrl, "_blank");
};

export const sendMessageHandler = () => {
  handleWhatsAppClick(
    "Hello! 👋 I just visited your website and I'm truly inspired by your work. I'd love to connect and potentially discuss collaboration opportunities. Looking forward to chatting with you further! 🚀",
    "2349037865253"
  );
};

export default handleWhatsAppClick;
