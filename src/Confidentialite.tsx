import { motion } from "motion/react";
import { ShieldAlert, Database, EyeOff, Lock, UserCheck, RefreshCw, HelpCircle, ArrowLeft } from "lucide-react";

interface ConfidentialiteProps {
  onBackToHome: () => void;
  key?: string;
}

export default function Confidentialite({ onBackToHome }: ConfidentialiteProps) {
  const sections = [
    {
      id: "intro",
      icon: <Lock className="w-6 h-6 text-blue-500" />,
      title: "1. Engagement de Confidentialité",
      content: "Chez PICON, nous accordons une importance primordiale à la protection de votre vie privée et de vos données personnelles. La présente politique de confidentialité a pour objectif de vous informer de manière claire, transparente et exhaustive sur la façon dont nous collectons, utilisons, stockons et protégeons vos données lorsque vous utilisez notre application mobile et nos services de laboratoire digital."
    },
    {
      id: "data-collected",
      icon: <Database className="w-6 h-6 text-orange-500" />,
      title: "2. Données Personnelles Collectées",
      content: "Pour exécuter nos services d'impression et de livraison, nous sommes amenés à recueillir uniquement les informations strictement nécessaires : vos photos chargées dans l'application, vos coordonnées de livraison (nom complet, numéro de téléphone, adresse exacte de livraison au Togo) et vos informations de contact (e-mail). Nous ne collectons aucune donnée superflue."
    },
    {
      id: "data-usage",
      icon: <UserCheck className="w-6 h-6 text-blue-500" />,
      title: "3. Utilisation de vos Données",
      content: "Vos données personnelles sont traitées exclusivement pour les finalités suivantes : (a) le traitement et la production physique de vos tirages photo par nos techniciens de laboratoire ; (b) la logistique de livraison à votre domicile ou point relais ; (c) l'envoi de notifications relatives au suivi de votre commande ; et (d) la gestion de notre support client pour répondre à toutes vos demandes d'assistance."
    },
    {
      id: "photo-privacy",
      icon: <EyeOff className="w-6 h-6 text-orange-500" />,
      title: "4. Confidentialité Absolue des Photos",
      content: "Vos clichés photographiques vous appartiennent exclusivement. PICON n'exerce aucun droit de regard commercial ou publicitaire sur vos images. Les fichiers photo que vous transmettez sont chiffrés et stockés temporairement sur nos serveurs sécurisés uniquement pendant la durée nécessaire à leur traitement et à leur impression physique. Une fois votre commande expédiée et livrée avec succès, vos fichiers photos sont définitivement supprimés de nos serveurs sous un délai de 30 jours, sauf demande explicite de votre part."
    },
    {
      id: "security",
      icon: <ShieldAlert className="w-6 h-6 text-blue-500" />,
      title: "5. Sécurité des Données & Paiement",
      content: "Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles rigoureuses pour prémunir vos données contre tout accès non autorisé, altération, divulgation ou destruction. Tous les flux de paiement (Mixx by Yas, Flooz, Cartes bancaires) sont cryptés via le protocole SSL standard de l'industrie et traités directement par des passerelles de paiement partenaires sécurisées et certifiées. PICON n'a jamais accès à vos numéros de cartes bancaires ni à vos codes confidentiels de paiement mobile."
    },
    {
      id: "rights",
      icon: <RefreshCw className="w-6 h-6 text-orange-500" />,
      title: "6. Vos Droits & Contrôle",
      content: "Conformément aux réglementations relatives à la protection des données personnelles, vous disposez d'un droit permanent d'accès, de rectification, de limitation et de suppression complète des données vous concernant. Vous pouvez à tout moment exercer ces droits en contactant notre délégué à la protection des données par e-mail ou via notre service client. Pour demander la suppression de votre compte Picon (com.photopicon.app) ou de certaines données sans fermer le compte, utilisez la page dédiée https://www.photopicon.com/deleteaccount. Nous nous engageons à traiter vos requêtes sous 48 heures ouvrées."
    },
    {
      id: "contact",
      icon: <HelpCircle className="w-6 h-6 text-blue-500" />,
      title: "7. Modifications de la Politique & Contact",
      content: "Nous pouvons être amenés à réviser la présente politique de confidentialité afin de refléter les évolutions légales ou l'ajout de nouvelles fonctionnalités au sein de PICON. Les modifications entrent en vigueur dès leur publication. Pour toute question ou demande de renseignements complémentaires, vous pouvez nous écrire à l'e-mail officiel : infos@photopicon.com."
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
        <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute top-80 left-1/4 w-[400px] h-[400px] bg-orange-500/5 blur-[100px] rounded-full"></div>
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
              Politique de <br />
              <span className="text-orange-500 dark:text-orange-400 font-serif italic font-medium">Confidentialité</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">
              Découvrez notre charte de protection et de respect de la vie privée de vos clichés et de vos données personnelles.
            </p>
            <div className="mt-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Dernière mise à jour : 20 mai 2026
            </div>
          </motion.div>
        </div>

        {/* Content Section List */}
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

        {/* Footer Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-[3rem] text-white shadow-2xl relative overflow-hidden text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <h3 className="text-2xl md:text-3xl font-black mb-4">Vos photos restent votre secret !</h3>
          <p className="text-orange-50 font-medium opacity-90 max-w-xl mx-auto mb-8 text-sm md:text-base">
            PICON supprime automatiquement tous vos clichés de ses serveurs de tirage sous 30 jours pour une tranquillité d'esprit totale.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => {
                const text = "Bonjour PICON Labs ! Je souhaite contacter le délégué RGPD concernant mes données personnelles.";
                window.open(`https://wa.me/22899144847?text=${encodeURIComponent(text)}`, "_blank");
              }}
              className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl cursor-pointer"
            >
              Contacter le délégué RGPD sur WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
