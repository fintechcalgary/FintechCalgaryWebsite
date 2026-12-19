"use client";
import { GLASS_CARD_CLASS } from "@/lib/uiTokens";
import IconGlyph from "@/components/ui/IconGlyph";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import BackLink from "@/components/ui/BackLink";
import PublicPageShell from "@/components/layout/PublicPageShell";
import { PublicPageFrame } from "@/components/layout/PublicPageFrame";
import { PageTitle } from "@/components/ui/SectionHeading";

export default function RegistrationSuccess() {

  return (
    <PublicPageShell title="Registration Successful | FinTech Calgary">
      <PublicPageFrame>
        <div className="mx-auto w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <BackLink href="/" label="Back to Home" />

            <div className={`${GLASS_CARD_CLASS} p-8 shadow-2xl animate-fade-in`.trim()}>
              <div className="flex items-center justify-center mb-6">
                <IconGlyph icon={FiCheck} iconClassName="h-8 w-8" />
              </div>

              <PageTitle sizeClass="text-3xl mb-4" className="text-center">
                Registration Successful!
              </PageTitle>

              <p className="text-center">
                Thank you for registering.
              </p>
            </div>
          </motion.div>
        </div>
      </PublicPageFrame>
    </PublicPageShell>
  );
}
