import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView, useReducedMotion } from "framer-motion"

/**
 * User request implemented:
 * Replace the minimal Strinker with a complete, self-contained, production-quality French single-page website component
 * for Zakaria Security, with dark navy styling, responsive sections, contact actions, accessible inline SVG icons,
 * subtle animations, and practical Framer property controls.
 */

interface MyComponentProps {
    companyName: string
    phone: string
    whatsappNumber: string
    facebookUrl: string
    logoUrl: string
    style?: React.CSSProperties
}

const dvrImage = new URL("./public/dvr-nvr-xvr.jpg.png", import.meta.url).href
const presentationVideo = new URL("./public/presentation-security.mp4.mp4", import.meta.url).href
const logoImage = new URL("./public/zakaria-security-logo.png.png", import.meta.url).href

function Icon({
    children,
    label,
}: {
    children: React.ReactNode
    label: string
}) {
    return (
        <span className="zk-icon" role="img" aria-label={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                {children}
            </svg>
        </span>
    )
}

function WhatsAppIcon({
    label,
    className = "",
}: {
    label: string
    className?: string
}) {
    return (
        <span className={`zk-wa-icon ${className}`.trim()} role="img" aria-label={label}>
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16.03 4.1c-6.57 0-11.9 5.29-11.9 11.82 0 2.08.55 4.12 1.6 5.92L4 28l6.36-1.66a11.94 11.94 0 0 0 5.67 1.44h.01c6.57 0 11.9-5.29 11.9-11.82S22.6 4.1 16.03 4.1Zm0 21.69h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1-3.67-.24-.38a9.75 9.75 0 0 1-1.52-5.21c0-5.44 4.46-9.86 9.94-9.86 5.48 0 9.94 4.42 9.94 9.86s-4.46 9.86-9.94 9.86Zm5.45-7.4c-.3-.15-1.8-.88-2.07-.98-.28-.1-.48-.15-.68.15-.2.29-.78.98-.95 1.18-.17.2-.35.22-.65.08-.3-.15-1.27-.46-2.42-1.46-.9-.79-1.5-1.75-1.68-2.04-.18-.29-.02-.45.13-.59.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.68-1.63-.93-2.24-.24-.58-.49-.5-.68-.5h-.58c-.2 0-.52.07-.8.37-.27.29-1.04 1.01-1.04 2.46 0 1.45 1.07 2.86 1.22 3.06.15.2 2.1 3.35 5.22 4.56.74.3 1.32.47 1.78.6.75.2 1.43.17 1.97.1.6-.09 1.8-.73 2.06-1.44.25-.71.25-1.32.18-1.44-.07-.12-.27-.2-.57-.35Z" />
            </svg>
        </span>
    )
}

function FacebookIcon({
    label,
}: {
    label: string
}) {
    return (
        <span className="zk-fb-icon" role="img" aria-label={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.5 8H16V5h-1.8C11.8 5 10.5 6.4 10.5 8.7V11H9v3h1.5v5H14v-5h1.8l.3-3H14V9c0-.7.2-1 .5-1Z" />
            </svg>
        </span>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function Strinker(props: MyComponentProps) {
    const {
        companyName = "Zakaria Security",
        phone = "+212 630315029",
        whatsappNumber = "+212 630315029",
        facebookUrl = "https://web.facebook.com/profile.php?id=61593827332117",
        logoUrl = logoImage,
        style,
    } = props

    const heroRef = React.useRef<HTMLElement | null>(null)
    const servicesRef = React.useRef<HTMLElement | null>(null)
    const productsRef = React.useRef<HTMLElement | null>(null)
    const galleryRef = React.useRef<HTMLElement | null>(null)
    const aboutRef = React.useRef<HTMLElement | null>(null)
    const contactRef = React.useRef<HTMLElement | null>(null)

    const heroInView = useInView(heroRef, { amount: 0.2, once: false })
    const servicesInView = useInView(servicesRef, { amount: 0.2, once: false })
    const productsInView = useInView(productsRef, { amount: 0.2, once: false })
    const galleryInView = useInView(galleryRef, { amount: 0.2, once: false })
    const aboutInView = useInView(aboutRef, { amount: 0.2, once: false })
    const contactInView = useInView(contactRef, { amount: 0.2, once: false })

    const prefersReducedMotion = useReducedMotion()
    const canAnimate = !prefersReducedMotion

    const [submissionStatus, setSubmissionStatus] = React.useState<"idle" | "sending" | "success" | "error">("idle")
    const [isDarkMode, setIsDarkMode] = React.useState(true)

    const normalizedPhone = React.useMemo(
        () => phone.replace(/[^\d+]/g, ""),
        [phone]
    )
    const normalizedWhatsApp = React.useMemo(
        () => whatsappNumber.replace(/[^\d]/g, ""),
        [whatsappNumber]
    )
    const quoteMessage = React.useMemo(
        () =>
            encodeURIComponent(
                `Bonjour ${companyName}, je souhaite obtenir un devis pour une installation de vidéoprotection.`
            ),
        [companyName]
    )

    const phoneHref = React.useMemo(
        () => `tel:${normalizedPhone || "+212630315029"}`,
        [normalizedPhone]
    )
    const whatsappHref = React.useMemo(
        () => `https://wa.me/${normalizedWhatsApp || "212630315029"}?text=${quoteMessage}`,
        [normalizedWhatsApp, quoteMessage]
    )

    const onSubmit = React.useCallback(
        async (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            const form = event.currentTarget
            setSubmissionStatus("sending")

            try {
                const formData = new FormData(form)
                formData.set("_subject", `Demande de devis - ${formData.get("nom") || companyName}`)
                formData.set("_template", "table")
                formData.set("_captcha", "false")
                formData.set("_cc", "bellitirsalaheddine@gmail.com")
                formData.set("_replyto", String(formData.get("email") || ""))

                const response = await fetch("https://formsubmit.co/ajax/zakarof90@gmail.com", {
                    method: "POST",
                    body: formData,
                    headers: { Accept: "application/json" },
                })

                if (!response.ok) throw new Error("Form submission failed")
                React.startTransition(() => setSubmissionStatus("success"))
                form.reset()
            } catch {
                setSubmissionStatus("error")
            }
        },
        [companyName]
    )

    const services = React.useMemo(
        () => [
            {
                title: "Installation de caméras de surveillance",
                image: "https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=90&w=900",
                alt: "Caméra de surveillance professionnelle installée sur une façade",
            },
            {
                title: "DVR / NVR / XVR",
                image: dvrImage,
                alt: "Équipements DVR, NVR et XVR professionnels pour la vidéosurveillance",
            },
            {
                title: "Accès à distance sur téléphone",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=90",
                alt: "Téléphone professionnel utilisé pour la surveillance à distance",
            },
            {
                title: "Maintenance et dépannage",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=90",
                alt: "Technicien professionnel réalisant une intervention de maintenance",
            },
            {
                title: "Réseau IP et PoE",
                image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=90",
                alt: "Baie réseau professionnelle avec câblage structuré",
            },
            {
                title: "Audit de sécurité",
                image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=90",
                alt: "Documents professionnels de planification d'un audit de sécurité",
            },
        ],
        []
    )

    return (
        <main
            className={`zk-page ${isDarkMode ? "zk-theme-dark" : "zk-theme-light"}`}
            style={{ ...style, position: "relative", width: "100%" }}
        >
            <style>{`
                .zk-page { color: #eaf4ff; background: #071226; font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif; overflow: hidden; }
                .zk-page * { box-sizing: border-box; }
                .zk-bg-grid { position: absolute; inset: 0; background-image:
                    linear-gradient(rgba(54,95,143,0.18) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(54,95,143,0.18) 1px, transparent 1px);
                    background-size: 28px 28px; pointer-events: none; opacity: .3; }
                .zk-wrap { max-width: 1160px; margin: 0 auto; padding: 0 20px; position: relative; }
                .zk-header { position: sticky; top: 0; z-index: 50; backdrop-filter: blur(10px); background: rgba(7,18,38,.88); border-bottom: 1px solid #173055; }
                .zk-header-inner { display: flex; gap: 18px; align-items: center; justify-content: space-between; min-height: 72px; }
                .zk-theme-toggle { padding: 9px 12px; border: 1px solid #2c5f97; border-radius: 10px; background: transparent; color: #e8f4ff; cursor: pointer; font: inherit; font-size: .86rem; font-weight: 600; white-space: nowrap; }
                .zk-theme-toggle:hover { border-color: #7ee7ff; color: #7ee7ff; }
                .zk-brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
                .zk-logo { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; border: 1px solid #24508a; background: #0a1b37; }
                .zk-brand-name { margin: 0; font-size: 1.05rem; line-height: 1.1; color: #fff; }
                .zk-nav { display: flex; gap: 18px; align-items: center; }
                .zk-nav a { color: #cce3ff; text-decoration: none; font-size: .95rem; }
                .zk-nav a:hover { color: #7ee7ff; }
                .zk-cta, .zk-cta-secondary, .zk-submit { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border-radius: 10px; font-weight: 600; text-decoration: none; border: 1px solid transparent; transition: .2s ease; }
                .zk-cta { padding: 11px 16px; background: #0dc5df; color: #04222a; }
                .zk-cta:hover { background: #31d8ef; }
                .zk-cta-secondary { padding: 11px 16px; background: transparent; border-color: #2c5f97; color: #e8f4ff; }
                .zk-cta-secondary:hover { border-color: #7ee7ff; color: #7ee7ff; }
                .zk-hero { padding: 68px 0 48px; }
                .zk-hero-grid { display: grid; grid-template-columns: 1.05fr .95fr; gap: 28px; align-items: start; }
                .zk-eyebrow { color: #7ee7ff; letter-spacing: .09em; text-transform: uppercase; font-size: .75rem; font-weight: 700; margin: 0 0 14px; }
                h1 { margin: 0 0 14px; font-size: clamp(2rem, 5vw, 3.5rem); line-height: 1.05; letter-spacing: -.02em; color: #fff; max-width: 16ch; }
                .zk-lead { margin: 0 0 22px; color: #c8dcf3; line-height: 1.6; max-width: 56ch; }
                .zk-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
                .zk-trust { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 10px; margin-top: 8px; }
                .zk-pill { background: #0a1f3f; border: 1px solid #254f85; border-radius: 12px; padding: 10px; font-size: .86rem; color: #d9ecff; min-height: 62px; display: flex; align-items: center; }
                .zk-visual-card { background: #0b1f3c; border: 1px solid #1b3d69; border-radius: 18px; overflow: hidden; box-shadow: 0 20px 45px rgba(3,10,24,.42); }
                .zk-hero-img-wrap { position: relative; }
                .zk-hero-img { display: block; width: 100%; height: 360px; object-fit: cover; }
                .zk-overlay { position: absolute; right: 14px; bottom: 14px; background: rgba(5,17,35,.86); border: 1px solid #2969a4; border-radius: 12px; padding: 10px 12px; min-width: 210px; }
                .zk-overlay strong { display: block; color: #9af3ff; font-size: .85rem; margin-bottom: 4px; }
                .zk-overlay span { color: #d8ecff; font-size: .82rem; line-height: 1.45; }
                .zk-preview { margin-top: 10px; padding: 12px; border-top: 1px solid #1b3d69; }
                .zk-video-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; border: 1px solid #2a5d93; background: #071226; }
                .zk-video-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
                .zk-section { padding: 52px 0; }
                .zk-section h2 { margin: 0 0 10px; color: #fff; font-size: clamp(1.55rem, 3vw, 2.2rem); letter-spacing: -.02em; }
                .zk-section-intro { margin: 0 0 24px; color: #c0d6ef; max-width: 62ch; line-height: 1.6; }
                .zk-grid-3 { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 14px; }
                .zk-grid-2 { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px; }
                .zk-card { background: #0a1d37; border: 1px solid #1e3e66; border-radius: 14px; padding: 16px; }
                .zk-card h3 { margin: 0 0 8px; font-size: 1.05rem; color: #f0f8ff; }
                .zk-card p { margin: 0; color: #bed4ec; line-height: 1.55; font-size: .95rem; }
                .zk-service-image { display: block; width: 100%; height: 150px; object-fit: cover; border-radius: 10px; margin: -2px 0 14px; border: 1px solid #274d7b; }
                .zk-icon { width: 32px; height: 32px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 10px; background: #0e2b4c; border: 1px solid #2a5d93; }
                .zk-icon svg { width: 18px; height: 18px; fill: none; stroke: #7ee7ff; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
                .zk-wa-icon { width: 32px; height: 32px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 0; background: #16c76d; border: 1px solid #43e48f; flex-shrink: 0; }
                .zk-wa-icon svg { width: 19px; height: 19px; fill: #fff; }
                .zk-fb-icon { width: 32px; height: 32px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 0; background: #1877f2; border: 1px solid #66a3ff; flex-shrink: 0; }
                .zk-fb-icon svg { width: 18px; height: 18px; fill: #fff; }
                .zk-gallery img { width: 100%; height: 225px; object-fit: cover; border-radius: 12px; border: 1px solid #274d7b; }
                .zk-caption { margin: 8px 0 0; color: #bdd4ea; font-size: .9rem; }
                .zk-proof { margin: 16px 0 0; display: grid; gap: 8px; padding: 0; list-style: none; }
                .zk-proof li { background: #091b34; border: 1px solid #1b3f69; border-radius: 10px; padding: 11px 12px; color: #d4e8ff; }
                .zk-contact-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 16px; align-items: start; }
                .zk-form label { display: block; font-size: .86rem; color: #cee4fb; margin: 0 0 6px; }
                .zk-form .zk-field { margin-bottom: 12px; }
                .zk-form input, .zk-form textarea, .zk-form select {
                    width: 100%; border-radius: 10px; border: 1px solid #2c537f; background: #09192f; color: #e8f3ff; padding: 11px 12px; font: inherit;
                }
                .zk-form textarea { min-height: 120px; resize: vertical; }
                .zk-submit { padding: 11px 15px; background: #0dc5df; color: #08232c; cursor: pointer; width: 100%; }
                .zk-submit:hover { background: #31d8ef; }
                .zk-form .zk-note { margin: 10px 0 0; color: #92f4b4; font-size: .92rem; }
                .zk-form .zk-error { margin: 10px 0 0; color: #ff9d9d; font-size: .92rem; }
                .zk-links { display: grid; gap: 10px; }
                .zk-link-card { display: block; text-decoration: none; color: #e8f4ff; background: #0a1d37; border: 1px solid #1c466f; border-radius: 12px; padding: 12px; }
                .zk-link-card:hover { border-color: #7ee7ff; color: #7ee7ff; }
                .zk-link-card > .zk-icon, .zk-link-card > .zk-wa-icon, .zk-link-card > .zk-fb-icon { margin-right: 10px; vertical-align: middle; }
                .zk-dash-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
                .zk-dash-thumb { margin: 0; position: relative; border-radius: 8px; overflow: hidden; border: 1px solid #2f5f93; }
                .zk-dash-thumb img { width: 100%; height: 62px; object-fit: cover; display: block; }
                .zk-dash-overlay { position: absolute; inset: auto 6px 6px 6px; background: rgba(6, 18, 33, 0.72); border: 1px solid rgba(126, 231, 255, 0.35); border-radius: 6px; font-size: .66rem; color: #dff6ff; padding: 2px 6px; line-height: 1.2; }
                .zk-footer { padding: 26px 0 34px; border-top: 1px solid #173055; margin-top: 28px; color: #c6dbf1; }
                .zk-footer p { margin: 5px 0; font-size: .9rem; }
                .zk-theme-light { color: #17283d; background: #f4f8fc; }
                .zk-theme-light .zk-bg-grid { background-image: linear-gradient(rgba(83, 119, 151, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(83, 119, 151, 0.12) 1px, transparent 1px); }
                .zk-theme-light .zk-header { background: rgba(244, 248, 252, .92); border-bottom-color: #c7d7e6; }
                .zk-theme-light .zk-brand-name, .zk-theme-light h1, .zk-theme-light .zk-section h2, .zk-theme-light .zk-card h3 { color: #132238; }
                .zk-theme-light .zk-nav a, .zk-theme-light .zk-lead, .zk-theme-light .zk-section-intro, .zk-theme-light .zk-card p, .zk-theme-light .zk-caption, .zk-theme-light .zk-footer { color: #40566d; }
                .zk-theme-light .zk-cta-secondary { border-color: #8ca9c2; color: #183149; }
                .zk-theme-light .zk-pill, .zk-theme-light .zk-card, .zk-theme-light .zk-link-card { background: #fff; border-color: #c2d3e1; color: #1d334a; }
                .zk-theme-light .zk-pill, .zk-theme-light .zk-proof li { color: #40566d; }
                .zk-theme-light .zk-visual-card { background: #fff; border-color: #c2d3e1; box-shadow: 0 20px 45px rgba(39, 70, 96, .14); }
                .zk-theme-light .zk-preview { border-top-color: #d5e1eb; }
                .zk-theme-light .zk-proof li { background: #f4f8fc; border-color: #c2d3e1; }
                .zk-theme-light .zk-form input, .zk-theme-light .zk-form textarea, .zk-theme-light .zk-form select { background: #fff; color: #17283d; border-color: #9db5c9; }
                .zk-theme-light .zk-form label { color: #40566d; }
                .zk-theme-light .zk-theme-toggle { border-color: #8ca9c2; color: #183149; }
                .zk-theme-light .zk-footer { border-top-color: #c7d7e6; }
                .zk-theme-light .zk-video-wrap { background: #e8f0f6; border-color: #9db5c9; }
                .zk-float-wa { position: fixed; right: 18px; bottom: 18px; z-index: 60; border-radius: 999px; width: 58px; height: 58px; display: inline-flex; align-items: center; justify-content: center; background: #11d778; color: #fff; border: 2px solid #8cffbf; box-shadow: 0 12px 34px rgba(2,10,20,.4); }
                .zk-float-wa .zk-wa-icon { width: 34px; height: 34px; background: transparent; border: 0; }
                .zk-float-wa .zk-wa-icon svg { width: 30px; height: 30px; fill: currentColor; }
                a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
                    outline: 2px solid #7ee7ff; outline-offset: 2px;
                }
                @media (max-width: 980px) {
                    .zk-hero-grid, .zk-contact-grid, .zk-grid-3 { grid-template-columns: 1fr; }
                    .zk-grid-2 { grid-template-columns: 1fr; }
                    .zk-hero-img { height: 300px; }
                    .zk-nav { display: none; }
                }
                @media (max-width: 600px) {
                    .zk-header-inner { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; padding-top: 10px; padding-bottom: 10px; }
                    .zk-brand { min-width: 0; }
                    .zk-brand-name { min-width: 0; overflow-wrap: anywhere; }
                    .zk-theme-toggle { padding: 9px 10px; font-size: .78rem; }
                    .zk-header-inner > .zk-cta { grid-column: 1 / -1; width: 100%; }
                }
                @media (prefers-reduced-motion: reduce) {}
            `}</style>

            <div className="zk-bg-grid" aria-hidden="true" />

            <header className="zk-header">
                <div className="zk-wrap zk-header-inner">
                    <div className="zk-brand">
                        <img
                            src={logoUrl}
                            alt={`Logo ${companyName}`}
                            className="zk-logo"
                        />
                        <p className="zk-brand-name">{companyName}</p>
                    </div>
                    <nav className="zk-nav" aria-label="Navigation principale">
                        <a href="#services">Services</a>
                        <a href="#solutions">Solutions</a>
                        <a href="#realisations">Réalisations</a>
                        <a href="#apropos">À propos</a>
                        <a href="#contact">Contact</a>
                    </nav>
                    <button
                        className="zk-theme-toggle"
                        type="button"
                        onClick={() => setIsDarkMode((current) => !current)}
                        aria-label={isDarkMode ? "Activer le mode clair" : "Activer le mode sombre"}
                    >
                        {isDarkMode ? "☀ Mode clair" : "☾ Mode sombre"}
                    </button>
                    <a className="zk-cta" href={whatsappHref} target="_blank" rel="noreferrer">
                        <WhatsAppIcon label="WhatsApp" />
                        WhatsApp
                    </a>
                </div>
            </header>

            <section id="accueil" ref={heroRef} className="zk-hero">
                <div className="zk-wrap zk-hero-grid">
                    <motion.div
                        initial={canAnimate ? { opacity: 0, y: 16 } : false}
                        animate={
                            canAnimate && heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }
                        }
                        transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                        <p className="zk-eyebrow">Vidéoprotection professionnelle au Maroc</p>
                        <h1>Votre sécurité, visible à tout moment.</h1>
                        <p className="zk-lead">
                            {companyName} conçoit et installe des solutions de surveillance fiables
                            pour commerces, entreprises et résidences. Pilotage à distance,
                            installation propre et accompagnement local.
                        </p>
                        <div className="zk-actions">
                            <a className="zk-cta" href={whatsappHref} target="_blank" rel="noreferrer">
                                <WhatsAppIcon label="WhatsApp" />
                                Demander un devis sur WhatsApp
                            </a>
                            <a className="zk-cta-secondary" href={phoneHref}>
                                <Icon label="Téléphone">
                                    <path d="M5 4h4l2 5-2 2c1.3 2.4 2.6 3.7 5 5l2-2 5 2v4c0 1-1 2-2 2A16 16 0 0 1 4 7c0-1 1-3 1-3Z" />
                                </Icon>
                                Appeler {phone}
                            </a>
                            <a
                                className="zk-cta-secondary"
                                href={facebookUrl}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FacebookIcon label="Facebook" />
                                Voir notre page Facebook
                            </a>
                        </div>
                        <div className="zk-trust">
                            <div className="zk-pill">Intervention locale partout au Maroc</div>
                            <div className="zk-pill">Surveillance en direct sur mobile</div>
                            <div className="zk-pill">Solutions adaptées à chaque site</div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="zk-visual-card"
                        initial={canAnimate ? { opacity: 0, y: 20 } : false}
                        animate={
                            canAnimate && heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }
                        }
                        transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
                    >
                        <div className="zk-hero-img-wrap">
                            <img
                                className="zk-hero-img"
                                src="https://images.unsplash.com/photo-1621886943381-cb97cc18b17a?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600"
                                alt="Technicien installant une caméra de sécurité moderne"
                            />
                            <div className="zk-overlay" aria-label="Aperçu de surveillance en direct">
                                <strong>Surveillance en direct</strong>
                                <span>Flux sécurisé, vérification rapide, alertes utiles.</span>
                            </div>
                        </div>
                        <div className="zk-preview" aria-label="Présentation vidéo Zakaria Security">
                            <div className="zk-video-wrap">
                                <video
                                    className="zk-video-frame"
                                    src={presentationVideo}
                                    title="Présentation vidéo Zakaria Security"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    controls
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section id="services" ref={servicesRef} className="zk-section">
                <div className="zk-wrap">
                    <h2>Services de sécurité</h2>
                    <p className="zk-section-intro">
                        Une offre claire pour vous équiper rapidement avec des systèmes de
                        vidéoprotection performants, fiables et faciles à maintenir.
                    </p>
                    <div className="zk-grid-3">
                        {services.map((service, i) => (
                            <motion.article
                                key={service.title}
                                className="zk-card"
                                initial={canAnimate ? { opacity: 0, y: 14 } : false}
                                animate={
                                    canAnimate && servicesInView
                                        ? { opacity: 1, y: 0 }
                                        : { opacity: 1, y: 0 }
                                }
                                transition={{ duration: 0.35, delay: canAnimate ? i * 0.04 : 0 }}
                                whileHover={canAnimate ? { y: -3 } : undefined}
                            >
                                <img
                                    className="zk-service-image"
                                    src={service.image}
                                    alt={service.alt}
                                    loading="lazy"
                                />
                                <Icon
                                    label={
                                        i === 0
                                            ? "Caméra"
                                            : i === 1
                                              ? "Enregistreur"
                                              : i === 2
                                                ? "Accès distant"
                                                : i === 3
                                                  ? "Maintenance"
                                                  : i === 4
                                                    ? "Réseau"
                                                    : "Bouclier"
                                    }
                                >
                                    {i === 0 && <path d="M3 9h18v8H3zm5-4h8l2 4H6zM8 13h3m2 0h3" />}
                                    {i === 1 && <path d="M3 8h18v8H3zm3 4h.01M9 12h9M3 17h18" />}
                                    {i === 2 && (
                                        <>
                                            <path d="M4 12a8 8 0 0 1 16 0" />
                                            <path d="M8 12a4 4 0 0 1 8 0" />
                                            <circle cx="12" cy="16" r="1.2" />
                                        </>
                                    )}
                                    {i === 3 && <path d="m5 12 3 3 4-6 3 4 4-6" />}
                                    {i === 4 && <path d="M3 7h18M6 12h12M9 17h6" />}
                                    {i === 5 && <path d="M12 3 5 6v6c0 4 2.8 7.3 7 9 4.2-1.7 7-5 7-9V6z" />}
                                </Icon>
                                <h3>{service.title}</h3>
                                <p>
                                    Déploiement structuré, matériel adapté et accompagnement clair
                                    pour sécuriser durablement vos espaces.
                                </p>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="solutions" ref={productsRef} className="zk-section">
                <div className="zk-wrap">
                    <h2>Solutions et produits</h2>
                    <p className="zk-section-intro">
                        Des catégories essentielles pour bâtir une architecture de surveillance
                        robuste et évolutive.
                    </p>
                    <div className="zk-grid-2">
                        <div className="zk-grid-3">
                            <article className="zk-card">
                                <h3>Caméras intelligentes</h3>
                                <p>Vision de nuit, détection ciblée et image nette pour chaque zone critique.</p>
                            </article>
                            <article className="zk-card">
                                <h3>Enregistreurs sécurisés</h3>
                                <p>DVR / NVR / XVR configurés pour un stockage stable et un accès maîtrisé.</p>
                            </article>
                            <article className="zk-card">
                                <h3>Réseau professionnel</h3>
                                <p>Infrastructure IP et PoE optimisée pour une installation propre et durable.</p>
                            </article>
                        </div>
                        <motion.article
                            className="zk-card"
                            initial={canAnimate ? { opacity: 0, y: 12 } : false}
                            animate={
                                canAnimate && productsInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 1, y: 0 }
                            }
                            transition={{ duration: 0.45 }}
                        >
                            <h3>Vue du tableau de bord de sécurité</h3>
                            <p>
                                Pilotage simplifié depuis smartphone ou poste de contrôle, avec
                                visualisation en direct, alertes et vérifications rapides.
                            </p>
                            <div
                                style={{
                                    marginTop: 12,
                                    borderRadius: 12,
                                    border: "1px solid #28568a",
                                    padding: 12,
                                    background: "#091a30",
                                }}
                            >
                                <div className="zk-dash-grid">
                                    <figure className="zk-dash-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1621886943381-cb97cc18b17a?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600"
                                            alt="Vue caméra en direct d’une installation technique de sécurité"
                                        />
                                        <figcaption className="zk-dash-overlay">
                                            Caméra 01 • Vue en direct
                                        </figcaption>
                                    </figure>
                                    <figure className="zk-dash-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200"
                                            alt="Vue caméra extérieure d’un bâtiment sous surveillance"
                                        />
                                        <figcaption className="zk-dash-overlay">
                                            Caméra 02 • Zone extérieure
                                        </figcaption>
                                    </figure>
                                    <figure className="zk-dash-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1563920443079-783e5c786b83?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200"
                                            alt="Vue en direct de la salle de supervision multi-écrans"
                                        />
                                        <figcaption className="zk-dash-overlay">
                                            Caméra 03 • Salle de contrôle
                                        </figcaption>
                                    </figure>
                                    <figure className="zk-dash-thumb">
                                        <img
                                            src="https://images.unsplash.com/photo-1765121689322-6befc57dc8db?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600"
                                            alt="Vue caméra d’un équipement de sécurité en environnement professionnel"
                                        />
                                        <figcaption className="zk-dash-overlay">
                                            Caméra 04 • Site professionnel
                                        </figcaption>
                                    </figure>
                                </div>
                            </div>
                        </motion.article>
                    </div>
                </div>
            </section>

            <section id="realisations" ref={galleryRef} className="zk-section zk-gallery">
                <div className="zk-wrap">
                    <h2>Réalisations</h2>
                    <p className="zk-section-intro">
                        Exemples visuels d’environnements sécurisés, avec une installation propre
                        et une lecture claire sur le terrain.
                    </p>
                    <div className="zk-grid-3">
                        <motion.figure
                            style={{ margin: 0 }}
                            initial={canAnimate ? { opacity: 0, y: 12 } : false}
                            animate={
                                canAnimate && galleryInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 1, y: 0 }
                            }
                            transition={{ duration: 0.35 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200"
                                alt="Caméra extérieure fixée sur façade de bâtiment"
                            />
                            <figcaption className="zk-caption">
                                Surveillance extérieure avec angle large.
                            </figcaption>
                        </motion.figure>
                        <motion.figure
                            style={{ margin: 0 }}
                            initial={canAnimate ? { opacity: 0, y: 12 } : false}
                            animate={
                                canAnimate && galleryInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 1, y: 0 }
                            }
                            transition={{ duration: 0.35, delay: canAnimate ? 0.06 : 0 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1563920443079-783e5c786b83?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1200"
                                alt="Salle de contrôle avec écrans de vidéosurveillance"
                            />
                            <figcaption className="zk-caption">
                                Centre de supervision pour flux multi-caméras.
                            </figcaption>
                        </motion.figure>
                        <motion.figure
                            style={{ margin: 0 }}
                            initial={canAnimate ? { opacity: 0, y: 12 } : false}
                            animate={
                                canAnimate && galleryInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 1, y: 0 }
                            }
                            transition={{ duration: 0.35, delay: canAnimate ? 0.12 : 0 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1765121689322-6befc57dc8db?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600"
                                alt="Équipement de sécurité moderne en environnement professionnel"
                            />
                            <figcaption className="zk-caption">
                                Installation structurée pour site professionnel.
                            </figcaption>
                        </motion.figure>
                        <motion.figure
                            style={{ margin: 0 }}
                            initial={canAnimate ? { opacity: 0, y: 12 } : false}
                            animate={
                                canAnimate && galleryInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 1, y: 0 }
                            }
                            transition={{ duration: 0.35, delay: canAnimate ? 0.18 : 0 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1621886943381-cb97cc18b17a?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=90&w=1200"
                                alt="Technicien professionnel installant une caméra de sécurité"
                            />
                            <figcaption className="zk-caption">
                                Installation professionnelle et contrôle du matériel.
                            </figcaption>
                        </motion.figure>
                    </div>
                </div>
            </section>

            <section id="apropos" ref={aboutRef} className="zk-section">
                <div className="zk-wrap">
                    <h2>Pourquoi {companyName} ?</h2>
                    <p className="zk-section-intro">
                        Notre promesse locale : écoute du besoin, planification claire,
                        installation soignée et suivi après mise en service pour une sécurité
                        durable.
                    </p>
                    <motion.div
                        className="zk-grid-2"
                        initial={canAnimate ? { opacity: 0, y: 12 } : false}
                        animate={
                            canAnimate && aboutInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }
                        }
                        transition={{ duration: 0.4 }}
                    >
                        <article className="zk-card">
                            <h3>Accompagnement de proximité</h3>
                            <p>
                                Nous intervenons au Maroc avec une méthode simple : repérage, plan
                                d’installation, configuration, tests et explications d’usage.
                            </p>
                        </article>
                        <article className="zk-card">
                            <h3>Preuves de sérieux</h3>
                            <ul className="zk-proof">
                                <li>Diagnostic du site avant toute proposition.</li>
                                <li>Câblage propre et finition discrète.</li>
                                <li>Configuration d’accès à distance sécurisée.</li>
                                <li>Support après installation et ajustements utiles.</li>
                            </ul>
                        </article>
                    </motion.div>
                </div>
            </section>

            <section id="contact" ref={contactRef} className="zk-section">
                <div className="zk-wrap">
                    <h2>Contact et devis</h2>
                    <p className="zk-section-intro">
                        Décrivez votre besoin ; nous vous répondrons rapidement avec une solution
                        adaptée à votre espace.
                    </p>
                    <div className="zk-contact-grid">
                        <motion.form
                            className="zk-card zk-form"
                            onSubmit={onSubmit}
                            initial={canAnimate ? { opacity: 0, y: 12 } : false}
                            animate={
                                canAnimate && contactInView
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 1, y: 0 }
                            }
                            transition={{ duration: 0.4 }}
                        >
                            <div className="zk-field">
                                <label htmlFor="zk-nom">Nom</label>
                                <input id="zk-nom" name="nom" required />
                            </div>
                            <div className="zk-field">
                                <label htmlFor="zk-phone">Téléphone</label>
                                <input id="zk-phone" name="phone" type="tel" required />
                            </div>
                            <div className="zk-field">
                                <label htmlFor="zk-email">E-mail</label>
                                <input id="zk-email" name="email" type="email" required />
                            </div>
                            <div className="zk-field">
                                <label htmlFor="zk-type">Type de besoin</label>
                                <select id="zk-type" name="type" required>
                                    <option value="">Sélectionner...</option>
                                    <option>Commerce</option>
                                    <option>Entreprise</option>
                                    <option>Résidence</option>
                                    <option>Autre</option>
                                </select>
                            </div>
                            <div className="zk-field">
                                <label htmlFor="zk-message">Message</label>
                                <textarea id="zk-message" name="message" required />
                            </div>
                            <button className="zk-submit" type="submit">
                                {submissionStatus === "sending" ? "Envoi en cours..." : "Envoyer ma demande de devis"}
                            </button>
                            {submissionStatus === "success" && (
                                <p className="zk-note" role="status" aria-live="polite">
                                    Merci, votre demande a bien été envoyée. Nous vous recontacterons
                                    rapidement par e-mail ou par téléphone.
                                </p>
                            )}
                            {submissionStatus === "error" && (
                                <p className="zk-error" role="alert">
                                    L’envoi a échoué. Vérifiez votre connexion ou contactez-nous
                                    directement par WhatsApp.
                                </p>
                            )}
                        </motion.form>
                        <aside className="zk-links">
                            <a className="zk-link-card" href={phoneHref}>
                                <Icon label="Téléphone">
                                    <path d="M5 4h4l2 5-2 2c1.3 2.4 2.6 3.7 5 5l2-2 5 2v4c0 1-1 2-2 2A16 16 0 0 1 4 7c0-1 1-3 1-3Z" />
                                </Icon>
                                <strong>Appel immédiat</strong>
                                <p style={{ margin: "6px 0 0" }}>{phone}</p>
                            </a>
                            <a className="zk-link-card" href={whatsappHref} target="_blank" rel="noreferrer">
                                <WhatsAppIcon label="WhatsApp" />
                                <strong>WhatsApp</strong>
                                <p style={{ margin: "6px 0 0" }}>Obtenir un devis rapide</p>
                            </a>
                            <a className="zk-link-card" href={facebookUrl} target="_blank" rel="noreferrer">
                                <FacebookIcon label="Facebook" />
                                <strong>Facebook</strong>
                                <p style={{ margin: "6px 0 0" }}>Suivez nos actualités et réalisations</p>
                            </a>
                            <article className="zk-card">
                                <img
                                    src={logoUrl}
                                    alt={`Logo officiel ${companyName}`}
                                    style={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 12,
                                        border: "1px solid #24508a",
                                        objectFit: "cover",
                                    }}
                                />
                                <p style={{ margin: "10px 0 0", color: "#bed4ec" }}>
                                    {companyName} accompagne vos projets de sécurité avec un
                                    déploiement clair et un suivi de proximité.
                                </p>
                            </article>
                        </aside>
                    </div>
                </div>
            </section>

            <footer className="zk-footer">
                <div className="zk-wrap">
                    <p>
                        <strong>{companyName}</strong> — Solutions de vidéosurveillance au Maroc.
                    </p>
                    <p>
                        Téléphone: <a href={phoneHref}>{phone}</a> · Facebook:{" "}
                        <a href={facebookUrl} target="_blank" rel="noreferrer">
                            Page officielle
                        </a>
                    </p>
                    <p>© {new Date().getFullYear()} {companyName}. Tous droits réservés.</p>
                </div>
            </footer>

            <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="zk-float-wa"
                aria-label={`Contacter ${companyName} via WhatsApp`}
                title="Nous contacter sur WhatsApp"
            >
                <WhatsAppIcon label="WhatsApp" />
            </a>
        </main>
    )
}

addPropertyControls(Strinker, {
    companyName: {
        type: ControlType.String,
        title: "Société",
        defaultValue: "Zakaria Security",
    },
    phone: {
        type: ControlType.String,
        title: "Téléphone",
        defaultValue: "+212 630315029",
    },
    whatsappNumber: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "+212 630315029",
    },
    facebookUrl: {
        type: ControlType.Link,
        title: "Facebook",
        defaultValue: "https://web.facebook.com/profile.php?id=61593827332117",
    },
    logoUrl: {
        type: ControlType.String,
        title: "Logo URL",
        defaultValue: logoImage,
    },
})
