import { motion } from "motion/react";
import { ShieldCheck, Scale, FileText, CheckCircle2, ChevronRight, FileCheck, HelpCircle, ArrowLeft } from "lucide-react";

interface CGUCGVProps {
  onBackToHome: () => void;
  key?: string;
}

export default function CGUCGV({ onBackToHome }: CGUCGVProps) {
  const sections = [
    {
      id: "intro",
      icon: <FileText className="w-6 h-6 text-blue-500" />,
      title: "1. Objet & Acceptation",
      content: "Les présentes Conditions Générales d'Utilisation (CGU) et Conditions Générales de Vente (CGV) régissent l'accès et l'utilisation de l'application mobile et du site web PICON, exploités par PICON Labs Togo. En téléchargeant l'application ou en utilisant nos services de tirage et de livraison de photos, vous acceptez sans réserve l'intégralité des présentes conditions. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services."
    },
    {
      id: "services",
      icon: <CheckCircle2 className="w-6 h-6 text-orange-500" />,
      title: "2. Description des Services",
      content: "PICON propose un laboratoire digital mobile permettant à l'utilisateur de charger des fichiers photo depuis sa galerie mobile, de configurer les dimensions et formats souhaités pour les tirages physiques, de finaliser le paiement via nos solutions locales, et de recevoir les tirages imprimés directement à son domicile ou adresse spécifiée au Togo."
    },
    {
      id: "prices-payment",
      icon: <Scale className="w-6 h-6 text-blue-500" />,
      title: "3. Tarification & Modalités de Paiement",
      content: "Les tarifs des tirages photo sont indiqués en Francs CFA (XOF) toutes taxes comprises, hors frais éventuels de livraison qui sont spécifiés avant la validation de la commande. Les règlements s'effectuent directement en ligne de manière sécurisée via nos partenaires de paiement locaux agréés : Mixx by Yas (T-Money), Flooz (Moov Money) ou par carte bancaire. Les travaux d'impression ne débutent qu'après validation et réception effective du paiement intégral."
    },
    {
      id: "upload-rights",
      icon: <ShieldCheck className="w-6 h-6 text-orange-500" />,
      title: "4. Propriété Intellectuelle & Contenu Chargé",
      content: "L'utilisateur garantit être le titulaire exclusif des droits d'auteur ou disposer de toutes les autorisations requises pour les photographies qu'il charge dans l'application PICON. PHOTO PICON décline toute responsabilité en cas de litige relatif aux droits d'auteur des images fournies. De plus, il est strictement interdit de charger des fichiers au contenu à caractère illégal, diffamatoire, violent, pornographique ou portant atteinte à l'ordre public. PHOTO PICON se réserve le droit de refuser l'impression de tout fichier jugé non conforme à cette charte déontologique."
    },
    {
      id: "delivery",
      icon: <ChevronRight className="w-6 h-6 text-blue-500" />,
      title: "5. Impression, Délais & Livraison",
      content: "PICON apporte le plus grand soin à la sélection de ses supports d'impression. Toutefois, en raison des variations de réglages d'écran, de légères différences de teintes ou de recadrage peuvent survenir et ne peuvent constituer un motif de réclamation. La livraison est effectuée à l'adresse fournie par l'utilisateur au Togo dans les délais indicatifs communiqués lors de la commande (généralement sous 24 à 48 heures ouvrées à Lomé). PHOTO PICON ne saurait être tenu responsable des retards imputables aux services de livraison tiers ou à l'absence de l'utilisateur lors du passage du livreur."
    },
    {
      id: "returns",
      icon: <FileCheck className="w-6 h-6 text-orange-500" />,
      title: "6. Droit de Rétractation & Remboursements",
      content: "Conformément à la législation applicable aux biens confectionnés nettement personnalisés selon les spécifications du consommateur, le droit de rétractation ne peut être exercé une fois la production des tirages photo lancée. En cas de défaut majeur avéré de fabrication (ex: pliure excessive du papier imputable au labo), l'utilisateur dispose de 48 heures après réception pour contacter notre service client et demander une réimpression gratuite de sa commande ou un remboursement après examen photographique des anomalies."
    },
    {
      id: "contact",
      icon: <HelpCircle className="w-6 h-6 text-blue-500" />,
      title: "7. Modifications & Contact",
      content: "PICON se réserve le droit de modifier les présentes CGU/CGV à tout moment. Les conditions applicables sont celles en vigueur au jour de la validation de la commande. Pour toute question ou réclamation, vous pouvez contacter notre support client par e-mail à l'adresse infos@photopicon.com ou via notre ligne officielle d'assistance WhatsApp au +228 90 00 00 00."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-32 pb-24 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
    >
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute top-80 right-1/4 w-[400px] h-[400px] bg-orange-500/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        {/* Header Breadcrumbs / Action Button */}
        <motion.button
          onClick={onBackToHome}
          whileHover={{ x: -4 }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 mb-8 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
        </motion.button>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 dark:text-white leading-none">
              Conditions Générales <br />
              <span className="text-blue-600 dark:text-blue-400 font-serif italic font-medium">d'Utilisation & de Vente</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">
              Veuillez lire attentivement nos CGU & CGV régissant les services de tirage et de livraison de PICON au Togo.
            </p>
            <div className="mt-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Dernière mise à jour : 20 mai 2026
            </div>
          </motion.div>
        </div>

        {/* Content & Side Index Layout */}
        <div className="grid gap-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="p-8 md:p-10 bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900/20 rounded-[2.5rem] shadow-xl shadow-blue-100/5 dark:shadow-none transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-100 dark:border-slate-700">
                  {section.icon}
                </div>
                <h2 className="text-xl md:text-2xl font-black tracking-tight text-blue-950 dark:text-white">
                  {section.title}
                </h2>
              </div>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed text-left">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footer Support Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-12 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-950 rounded-[3rem] text-white shadow-2xl relative overflow-hidden text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <h3 className="text-2xl md:text-3xl font-black mb-4">Une question sur nos conditions ?</h3>
          <p className="text-blue-100 font-medium opacity-90 max-w-xl mx-auto mb-8 text-sm md:text-base">
            Notre équipe d'assistance est à votre disposition pour clarifier tout point concernant nos services de tirage d'exception.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:infos@photopicon.com"
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Nous écrire par email
            </a>
            <button
              onClick={() => {
                const text = "Bonjour PICON Labs! J'ai une question concernant les CGU / CGV.";
                window.open(`https://wa.me/+22899144847?text=${encodeURIComponent(text)}`, "_blank");
              }}
              className="bg-blue-950/20 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Contacter sur WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
