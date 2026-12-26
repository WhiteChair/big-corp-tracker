export const metadata = {
  title: 'Big Corp Tracker',
  description: 'Global stock rankings and revenue segment analysis for the Magnificent 9, GRANOLA 11, and Terrific 10',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://pl28704100.effectivegatecpm.com/f4/5a/e9/f45ae9959ee1605774b6b542a778ad10.js" async></script>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };',
          }}
        />
        <script defer src="/_vercel/insights/script.js" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
