import "./globals.css";
import { NotFound, notFoundMetadata } from "@/components/NotFound";
import { THEME_SCRIPT } from "@/lib/theme";

export const metadata = notFoundMetadata;

/** O adresă care nu se potrivește cu nicio pagină. */
export default function GlobalNotFound() {
  return (
    <html lang="ro" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-page">
        <NotFound />
      </body>
    </html>
  );
}
