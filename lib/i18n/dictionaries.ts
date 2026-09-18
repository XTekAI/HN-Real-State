export const dictionaries = {
  es: {
    nav: {
      propiedades: "Propiedades",
      proceso: "Proceso",
      nosotros: "Nosotros",
      contacto: "Contacto",
    },
    hero: {
      headline: "Tu terreno o casa en Honduras, sin salir de Estados Unidos",
      subheadline:
        "Te acompañamos en cada paso para comprar de forma segura y 100% remota.",
      ctaPrimary: "Ver Propiedades",
      ctaWhatsapp: "Escríbenos por WhatsApp",
    },
    trustBar: {
      items: [
        {
          title: "Asesoría legal",
          text: "Contratos y trámites revisados por abogados en Honduras.",
        },
        {
          title: "Proceso 100% remoto",
          text: "Comprá desde Estados Unidos sin tener que viajar.",
        },
        {
          title: "Pagos seguros",
          text: "Métodos de pago verificados y transparentes.",
        },
        {
          title: "Años de experiencia",
          text: "Ayudando a hondureños en el exterior a invertir en casa.",
        },
      ],
    },
    properties: {
      title: "Propiedades disponibles",
      filters: { all: "Todos", terreno: "Terrenos", casa: "Casas" },
      placeholderImage: "Foto disponible pronto",
      priceOnRequest: "Precio a consultar",
    },
    howItWorks: {
      title: "Cómo funciona",
      steps: [
        {
          title: "Contanos qué buscás",
          text: "Nos escribís por WhatsApp o el formulario con lo que necesitás.",
        },
        {
          title: "Tour virtual y documentos",
          text: "Te mostramos la propiedad por video llamada y enviamos toda la documentación.",
        },
        {
          title: "Asesoría legal y pago",
          text: "Revisamos el contrato juntos y coordinamos el pago de forma segura.",
        },
        {
          title: "Cierre",
          text: "Firmamos y la propiedad queda a tu nombre, sin que tengas que viajar.",
        },
      ],
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
      items: [
        {
          name: "Marta R.",
          location: "Houston, TX",
          quote: "Compré el terreno de mi mamá sin salir de USA. Todo el proceso fue clarísimo.",
        },
        {
          name: "José L.",
          location: "Miami, FL",
          quote: "Me ayudaron con toda la parte legal, algo que a distancia me daba miedo hacer solo.",
        },
        {
          name: "Karla M.",
          location: "Los Angeles, CA",
          quote: "El tour por video llamada me dio la confianza que necesitaba para comprar.",
        },
      ],
    },
    contact: {
      title: "Hablemos de tu próxima propiedad",
      subtitle: "Dejanos tus datos y te contactamos en menos de 24 horas.",
      fields: {
        name: "Nombre completo",
        phone: "Teléfono / WhatsApp",
        email: "Correo electrónico",
        interest: "Me interesa",
        message: "Mensaje",
      },
      interestOptions: { terreno: "Terreno", casa: "Casa", unsure: "Aún no estoy seguro" },
      submit: "Enviar mensaje",
      submitting: "Enviando...",
      success: "¡Gracias! Te contactaremos pronto.",
      error: "No pudimos enviar tu mensaje. Intentá de nuevo o escribinos por WhatsApp.",
      errors: { required: "Este campo es obligatorio", email: "Ingresá un correo válido" },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      contactTitle: "Contacto",
    },
    languageToggle: { label: "EN" },
  },
  en: {
    nav: {
      propiedades: "Properties",
      proceso: "Process",
      nosotros: "About",
      contacto: "Contact",
    },
    hero: {
      headline: "Your land or home in Honduras, without leaving the US",
      subheadline: "We guide you through every step to buy safely, 100% remotely.",
      ctaPrimary: "View Properties",
      ctaWhatsapp: "Message us on WhatsApp",
    },
    trustBar: {
      items: [
        {
          title: "Legal guidance",
          text: "Contracts and paperwork reviewed by attorneys in Honduras.",
        },
        {
          title: "100% remote process",
          text: "Buy from the US without having to travel.",
        },
        {
          title: "Secure payments",
          text: "Verified, transparent payment methods.",
        },
        {
          title: "Years of experience",
          text: "Helping Hondurans abroad invest back home.",
        },
      ],
    },
    properties: {
      title: "Available properties",
      filters: { all: "All", terreno: "Land", casa: "Houses" },
      placeholderImage: "Photo coming soon",
      priceOnRequest: "Price upon request",
    },
    howItWorks: {
      title: "How it works",
      steps: [
        {
          title: "Tell us what you're looking for",
          text: "Message us on WhatsApp or fill out the form with what you need.",
        },
        {
          title: "Virtual tour and documents",
          text: "We show you the property over video call and send all the documentation.",
        },
        {
          title: "Legal review and payment",
          text: "We go over the contract together and coordinate secure payment.",
        },
        {
          title: "Closing",
          text: "We sign and the property is in your name, no travel required.",
        },
      ],
    },
    testimonials: {
      title: "What our clients say",
      items: [
        {
          name: "Marta R.",
          location: "Houston, TX",
          quote: "I bought my mom's land without leaving the US. The whole process was crystal clear.",
        },
        {
          name: "Jose L.",
          location: "Miami, FL",
          quote: "They helped with all the legal side, which scared me to handle alone from afar.",
        },
        {
          name: "Karla M.",
          location: "Los Angeles, CA",
          quote: "The video call tour gave me the confidence I needed to buy.",
        },
      ],
    },
    contact: {
      title: "Let's talk about your next property",
      subtitle: "Leave your info and we'll reach out within 24 hours.",
      fields: {
        name: "Full name",
        phone: "Phone / WhatsApp",
        email: "Email",
        interest: "I'm interested in",
        message: "Message",
      },
      interestOptions: { terreno: "Land", casa: "House", unsure: "Not sure yet" },
      submit: "Send message",
      submitting: "Sending...",
      success: "Thanks! We'll be in touch soon.",
      error: "We couldn't send your message. Try again or message us on WhatsApp.",
      errors: { required: "This field is required", email: "Enter a valid email" },
    },
    footer: {
      rights: "All rights reserved.",
      contactTitle: "Contact",
    },
    languageToggle: { label: "ES" },
  },
} as const;

export type Locale = keyof typeof dictionaries;
export type Dictionary = (typeof dictionaries)["es"];
