import { Link } from "react-router-dom";
import {
  UtensilsCrossed,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

// Custom SVG icons since brand icons are removed from newer Lucide React versions
const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const TwitterIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <GithubIcon size={16} />,
      href: "#",
    },
    {
      icon: <TwitterIcon size={16} />,
      href: "#",
    },
    {
      icon: <InstagramIcon size={16} />,
      href: "#",
    },
  ];

  const contactInfo = [
    {
      icon: <MapPin size={14} />,
      text: "Hyderabad, Telangana",
    },
    {
      icon: <Phone size={14} />,
      text: "+91 98765 43210",
    },
    {
      icon: <Mail size={14} />,
      text: "hello@savour.app",
    },
  ];

  return (
    <footer
      style={{
        background: "var(--color-bg-card)",
        borderTop: "1px solid var(--color-border)",
        marginTop: "auto",
      }}
    >
      {/* Main Footer */}
      <div
        className="container"
        style={{
          padding: "var(--space-3xl) var(--space-lg)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "var(--space-2xl)",
        }}
      >
        {/* Brand Section */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "var(--space-md)",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                background: "var(--color-primary)",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <UtensilsCrossed size={20} color="#0F0F0F" />
            </div>

            <span
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "var(--color-text-primary)",
              }}
            >
              Savour
            </span>
          </div>

          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.8",
              color: "var(--color-text-secondary)",
              marginBottom: "var(--space-lg)",
              maxWidth: "300px",
            }}
          >
            Premium food delivery from the finest restaurants.
            Fresh ingredients, exceptional taste, and fast delivery
            right to your doorstep.
          </p>

          {/* Contact Information */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {contactInfo.map(({ icon, text }) => (
              <div
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "13px",
                  color: "var(--color-text-muted)",
                }}
              >
                <span style={{ color: "var(--color-primary)" }}>
                  {icon}
                </span>

                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Footer Columns */}
        <FooterColumn
          title="Quick Links"
          links={[
            { label: "Home", to: "/" },
            { label: "Restaurants", to: "/restaurants" },
            { label: "My Orders", to: "/orders" },
            { label: "Cart", to: "/cart" },
          ]}
        />

        <FooterColumn
          title="Cuisines"
          links={[
            {
              label: "Indian",
              to: "/restaurants?cuisine=Indian",
            },
            {
              label: "Italian",
              to: "/restaurants?cuisine=Italian",
            },
            {
              label: "Chinese",
              to: "/restaurants?cuisine=Chinese",
            },
            {
              label: "Mexican",
              to: "/restaurants?cuisine=Mexican",
            },
          ]}
        />

        <FooterColumn
          title="Account"
          links={[
            { label: "Login", to: "/login" },
            { label: "Register", to: "/register" },
            { label: "Orders", to: "/orders" },
          ]}
        />
      </div>

      {/* Bottom Footer */}
      <div
        style={{
          borderTop: "1px solid var(--color-border)",
          padding: "var(--space-md) var(--space-lg)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "var(--space-md)",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              color: "var(--color-text-muted)",
            }}
          >
            © {currentYear} Savour. All rights reserved.
          </p>

          {/* Social Icons */}
          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >
            {socialLinks.map(({ icon, href }, index) => (
              <a
                key={index}
                href={href}
                style={{
                  width: "34px",
                  height: "34px",
                  background: "var(--color-bg-elevated)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-text-muted)",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color =
                    "var(--color-primary)";
                  e.currentTarget.style.borderColor =
                    "var(--color-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color =
                    "var(--color-text-muted)";
                  e.currentTarget.style.borderColor =
                    "var(--color-border)";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Footer Column Component */
function FooterColumn({ title, links }) {
  return (
    <div>
      <h4
        style={{
          fontSize: "13px",
          fontWeight: "600",
          textTransform: "uppercase",
          letterSpacing: "1px",
          marginBottom: "var(--space-md)",
          color: "var(--color-text-primary)",
        }}
      >
        {title}
      </h4>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {links.map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            style={{
              fontSize: "14px",
              color: "var(--color-text-secondary)",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color =
                "var(--color-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color =
                "var(--color-text-secondary)";
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

