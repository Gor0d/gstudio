import type { NextConfig } from "next";

// "standalone" é usado só na imagem Docker; na Vercel quebra o trace de arquivos.
const nextConfig: NextConfig = {
  // Preços deixaram de ser publicados: todos os projetos são orçados sob medida.
  async redirects() {
    return [{ source: "/precos", destination: "/solucoes", permanent: false }];
  },
  ...(process.env.NEXT_OUTPUT === "standalone" ? { output: "standalone" as const } : {}),
};

export default nextConfig;
