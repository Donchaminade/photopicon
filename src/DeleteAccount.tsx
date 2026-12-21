import { motion } from "motion/react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  FileText,
  HelpCircle,
  Mail,
  ShieldAlert,
  Trash2,
  UserX,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

interface DeleteAccountProps {
  onBackToHome: () => void;
  key?: string;
}

type RequestType = "full" | "partial";

const CONTACT_EMAIL = "infos@photopicon.com";
const WHATSAPP_NUMBER = "22899144847";

const PARTIAL_DATA_OPTIONS = [
  { id: "profile", label: "Profil du compte (nom, identifiants)" },
  { id: "contact", label: "Coordonnées de contact (e-mail, téléphone)" },
  { id: "addresses", label: "Adresses de livraison enregistrées" },
  { id: "photos", label: "Photos téléversées et fichiers associés" },
  { id: "orders", label: "Historique de commandes (hors obligations légales)" },
] as const;

export default function DeleteAccount({ onBackToHome }: DeleteAccountProps) {
  const [fullName, setFullName] = useState("");
  const [accountId, setAccountId] = useState("");
  const [requestType, setRequestType] = useState<RequestType>("full");
  const [selectedData, setSelectedData] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState("");

  const selectedLabels = PARTIAL_DATA_OPTIONS.filter((option) =>
    selectedData.includes(option.id)
  ).map((option) => option.label);

  const emailSubject = useMemo(() => {
    return requestType === "full"
      ? "Demande de suppression de compte Picon (com.photopicon.app)"
      : "Demande de suppression partielle de données Picon (com.photopicon.app)";
  }, [requestType]);

  const emailBody = useMemo(() => {
    const requestLabel =
      requestType === "full"
        ? "Suppression complète du compte et des données associées"
        : "Suppression de données spécifiques sans suppression du compte";

    const lines = [
      "Bonjour PICTURE ONLINE / PICON — Laboratoire DIGITAL,",
      "",
      "Je souhaite exercer mon droit de suppression concernant l'application Picon (com.photopicon.app).",
      "",
      `Type de demande : ${requestLabel}`,
      `Nom : ${fullName.trim() || "(non renseigné)"}`,
      `E-mail ou téléphone du compte : ${accountId.trim() || "(à compléter)"}`,
    ];

    if (requestType === "partial") {
      lines.push(
        `Données à supprimer : ${
          selectedLabels.length > 0 ? selectedLabels.join(" ; ") : "(à préciser)"
        }`
      );
    }

    if (details.trim()) {
      lines.push(`Précisions : ${details.trim()}`);
    }

    lines.push(
      "",
      "Je confirme être le titulaire de ce compte Picon.",
      "",
      "Merci de traiter cette demande dans les meilleurs délais."
    );

    return lines.join("\n");
  }, [accountId, details, fullName, requestType, selectedLabels]);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const toggleData = (id: string) => {
    setSelectedData((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const validateForm = () => {
    if (!accountId.trim()) {
      setFormError("Indiquez l'e-mail ou le numéro de téléphone associé à votre compte Picon.");
      return false;
    }
    if (requestType === "partial" && selectedData.length === 0) {
      setFormError("Sélectionnez au moins un type de données à supprimer.");
      return false;
    }
    setFormError("");
    return true;
  };

  const handleCopy = async () => {
    if (!validateForm()) return;
    const message = `À : ${CONTACT_EMAIL}\nObjet : ${emailSubject}\n\n${emailBody}`;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError("La copie automatique a échoué. Sélectionnez le texte du message ci-dessous.");
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;
    window.location.href = mailtoHref;
  };

  const sections = [
    {
      id: "identity",
      icon: <FileText className="w-6 h-6 text-blue-500" />,
      title: "1. Application et éditeur concernés",
      content:
        "Cette page s'applique à l'application mobile Android Picon, identifiant de package com.photopicon.app, éditée par PICTURE ONLINE (PICON — Laboratoire DIGITAL), laboratoire digital établi à Lomé, Togo. Elle décrit comment demander la suppression de votre compte Picon et/ou de certaines données personnelles associées, conformément aux exigences Google Play relatives à la sécurité des données.",
    },
    {
      id: "full-deletion",
      icon: <UserX className="w-6 h-6 text-orange-500" />,
      title: "2. Suppression complète du compte et des données associées",
      content:
        "Vous pouvez demander la suppression définitive de votre compte Picon et de l'ensemble des données personnelles qui y sont liées. Après vérification de votre identité, nous fermons le compte, désactivons l'accès à l'application et supprimons le profil, les coordonnées, les adresses enregistrées et les photos encore présentes sur nos serveurs, sous réserve des données que la loi nous oblige à conserver temporairement (voir section 6).",
    },
    {
      id: "partial-deletion",
      icon: <Trash2 className="w-6 h-6 text-blue-500" />,
      title: "3. Suppression de données spécifiques sans supprimer le compte",
      content:
        "Vous pouvez également demander la suppression de certaines données tout en conservant votre compte Picon. Par exemple : effacer des photos téléversées, supprimer une adresse de livraison, retirer un numéro de téléphone ou corriger puis supprimer des informations de contact devenues inutiles. Le compte reste actif ; seules les données visées par votre demande sont effacées, dans la mesure où elles ne sont plus nécessaires à une commande en cours ou à une obligation légale.",
    },
    {
      id: "steps",
      icon: <CheckCircle2 className="w-6 h-6 text-orange-500" />,
      title: "4. Comment initier une demande",
      content:
        "Utilisez le formulaire ci-dessous : indiquez l'e-mail ou le téléphone de votre compte, choisissez « suppression complète du compte » ou « suppression partielle de données », puis ouvrez l'e-mail prérempli vers infos@photopicon.com ou copiez le message pour l'envoyer depuis votre messagerie. Vous pouvez aussi écrire directement à infos@photopicon.com ou contacter le délégué à la protection des données via WhatsApp. Aucune connexion à l'application n'est requise pour déposer la demande depuis cette page.",
    },
    {
      id: "deleted-data",
      icon: <Database className="w-6 h-6 text-blue-500" />,
      title: "5. Données supprimées",
      content:
        "Lors d'une suppression complète, nous effaçons notamment : le profil du compte, les informations de contact (nom, e-mail, numéro de téléphone), les adresses de livraison enregistrées, les photos et fichiers image téléversés, ainsi que les données d'utilisation associées au compte lorsqu'elles ne sont plus nécessaires. Lors d'une suppression partielle, seules les catégories que vous désignez sont concernées. PICON n'a jamais accès à vos numéros de cartes bancaires ni à vos codes de paiement mobile : ces informations sont traitées par les passerelles de paiement partenaires.",
    },
    {
      id: "retention",
      icon: <ShieldAlert className="w-6 h-6 text-orange-500" />,
      title: "6. Données éventuellement conservées et durées",
      content:
        "Les fichiers photo sont stockés temporairement uniquement le temps du traitement et de l'impression. Une fois la commande expédiée et livrée, ils sont définitivement supprimés de nos serveurs sous un délai de 30 jours, sauf demande contraire de votre part. Certaines pièces de facturation, de paiement ou de comptabilité peuvent être conservées plus longtemps lorsque la réglementation applicable l'exige (obligations légales et comptables), puis détruites à l'expiration du délai légal. Les journaux techniques strictement nécessaires à la sécurité peuvent être conservés de façon limitée, puis purgés.",
    },
    {
      id: "timeline",
      icon: <Clock className="w-6 h-6 text-blue-500" />,
      title: "7. Délai de traitement",
      content:
        "Nous accusons réception et traitons les demandes de suppression sous 48 heures ouvrées, comme indiqué dans notre politique de confidentialité. La suppression effective du compte et des données associées est réalisée dans ce même délai, sauf vérification d'identité complémentaire. Les photos encore liées à une commande déjà livrée suivent le délai maximal de 30 jours après expédition/livraison. Les archives légales éventuellement conservées sont isolées et ne sont plus utilisées pour le fonctionnement du compte.",
    },
    {
      id: "contact",
      icon: <HelpCircle className="w-6 h-6 text-orange-500" />,
      title: "8. Contact",
      content:
        "Éditeur : PICTURE ONLINE — PICON, Laboratoire DIGITAL, Lomé, Togo (Quartier Kodjoviopé). E-mail officiel : infos@photopicon.com. Pour toute question relative à vos données, vous pouvez également joindre le délégué à la protection des données. Cette page constitue l'URL publique de suppression de compte et de suppression de données de l'application Picon (com.photopicon.app).",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-32 pb-24 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
    >
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute top-80 left-1/4 w-[400px] h-[400px] bg-orange-500/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <motion.button
          onClick={onBackToHome}
          whileHover={{ x: -4 }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 mb-8 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
        </motion.button>

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 dark:text-white leading-none">
              Suppression de <br />
              <span className="text-orange-500 dark:text-orange-400 font-serif italic font-medium">
                compte & données
              </span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">
              Demandez la suppression de votre compte Picon (com.photopicon.app) ou de données
              spécifiques, sans obligation de conserver l'application.
            </p>
            <div className="mt-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
              PICTURE ONLINE · PICON — Laboratoire DIGITAL · Lomé, Togo
            </div>
          </motion.div>
        </div>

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

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-12 bg-white dark:bg-slate-900 border-2 border-blue-100 dark:border-blue-900/20 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-none"
        >
          <div className="mb-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 text-xs font-black mb-4 uppercase tracking-widest">
              Formulaire de demande
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-blue-950 dark:text-white mb-3">
              Initier une suppression
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Le formulaire prépare un e-mail vers {CONTACT_EMAIL}. Si aucune application de
              messagerie n'est configurée, copiez le message et envoyez-le manuellement.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                Nom complet (facultatif)
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex: Ama Koffi"
                className="w-full px-6 py-4 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-blue-950 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                E-mail ou téléphone du compte
              </label>
              <input
                type="text"
                required
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                placeholder="compte@email.com ou +228 ..."
                className="w-full px-6 py-4 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-blue-950 dark:text-white font-bold"
              />
            </div>

            <fieldset>
              <legend className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                Type de demande
              </legend>
              <div className="grid md:grid-cols-2 gap-4">
                <label
                  className={`cursor-pointer p-5 rounded-[1.5rem] border-2 transition-all ${
                    requestType === "full"
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                      : "border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="requestType"
                    className="sr-only"
                    checked={requestType === "full"}
                    onChange={() => setRequestType("full")}
                  />
                  <p className="font-black text-blue-950 dark:text-white mb-1">
                    Suppression complète du compte
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Ferme le compte Picon et supprime les données associées.
                  </p>
                </label>
                <label
                  className={`cursor-pointer p-5 rounded-[1.5rem] border-2 transition-all ${
                    requestType === "partial"
                      ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                      : "border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="requestType"
                    className="sr-only"
                    checked={requestType === "partial"}
                    onChange={() => setRequestType("partial")}
                  />
                  <p className="font-black text-blue-950 dark:text-white mb-1">
                    Suppression partielle de données
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Efface certaines données sans supprimer le compte.
                  </p>
                </label>
              </div>
            </fieldset>

            {requestType === "partial" && (
              <div>
                <p className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                  Données à supprimer
                </p>
                <div className="space-y-3">
                  {PARTIAL_DATA_OPTIONS.map((option) => (
                    <label
                      key={option.id}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedData.includes(option.id)}
                        onChange={() => toggleData(option.id)}
                        className="mt-1 h-4 w-4 accent-blue-600"
                      />
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">
                Précisions (facultatif)
              </label>
              <textarea
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Indiquez toute information utile pour identifier le compte ou les données concernées."
                className="w-full px-6 py-4 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-900 transition-all outline-none text-blue-950 dark:text-white font-bold resize-none"
              />
            </div>

            {formError && (
              <p className="text-sm font-bold text-orange-600 dark:text-orange-400">{formError}</p>
            )}

            <div className="rounded-[1.5rem] bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 p-5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">
                Aperçu du message
              </p>
              <pre className="whitespace-pre-wrap text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                {`À : ${CONTACT_EMAIL}\nObjet : ${emailSubject}\n\n${emailBody}`}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black transition-all active:scale-95 shadow-xl flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Ouvrir l'e-mail prérempli
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 bg-white dark:bg-slate-800 border-2 border-blue-100 dark:border-slate-700 text-blue-950 dark:text-white py-4 rounded-2xl font-black transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Copy className="w-5 h-5" />
                {copied ? "Message copié" : "Copier le message"}
              </button>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-[3rem] text-white shadow-2xl relative overflow-hidden text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <h3 className="text-2xl md:text-3xl font-black mb-4">Besoin d'aide pour votre demande ?</h3>
          <p className="text-orange-50 font-medium opacity-90 max-w-xl mx-auto mb-8 text-sm md:text-base">
            Écrivez à {CONTACT_EMAIL} ou contactez le délégué à la protection des données. Nous
            traitons les demandes sous 48 heures ouvrées.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Écrire à {CONTACT_EMAIL}
            </a>
            <button
              onClick={() => {
                const text =
                  "Bonjour PICON Labs ! Je souhaite demander la suppression de mon compte ou de certaines données Picon (com.photopicon.app).";
                window.open(
                  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
                  "_blank"
                );
              }}
              className="bg-orange-950/20 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl font-black hover:scale-105 active:scale-95 transition-all shadow-xl cursor-pointer"
            >
              Contacter le délégué RGPD sur WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
