const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
      <p className="font-mono text-xs">
        Built with <span className="text-primary">♥</span> and React
      </p>
    </div>
  </footer>
);

export default Footer;
