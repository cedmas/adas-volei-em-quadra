import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import {
  Flag, Award, Heart, Trophy, Users, UserPlus, Smartphone, Check, X, ArrowDown, ExternalLink,
  Compass, Clapperboard, Camera, LineChart, MapPin, Clock, CalendarDays,
} from "lucide-react";
import heroImg from "@/assets/hero_ataque_volei.jpg.asset.json";
import equipeImg from "@/assets/equipe_unida.jpg.asset.json";
import bastidoresImg from "@/assets/bastidores_gravacao.jpg.asset.json";
import treinoImg from "@/assets/manchete_treino.jpg.asset.json";
import quadraImg from "@/assets/quadra_rede_final.jpg.asset.json";
import logoImg from "@/assets/logo_adas_nova.png.asset.json";
import sarahImg from "@/assets/sarah_eleuterio.jpg.asset.json";

const SITE_ORIGIN = "https://adas.saraheleuterio.com.br";
const SHARE_IMAGE = `${SITE_ORIGIN}${logoImg.url}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vôlei ADAS | Proposta de marketing e comunicação" },
      { name: "description", content: "Proposta de marketing e comunicação para o Vôlei ADAS – Associação Desportiva Arena Sports." },
      { property: "og:title", content: "Vôlei ADAS | Proposta de marketing e comunicação" },
      { property: "og:description", content: "Domine a arena, conquiste a vida. Uma comunicação à altura do trabalho da ADAS." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/` },
      { property: "og:image", content: SHARE_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
  }),
  component: Index,
});

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && el.classList.add("is-visible"), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Kicker({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 ${center ? "justify-center" : ""} text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-deep-foreground/80" : "text-brand-orange"}`}>
      <span className="h-px w-8 bg-brand-orange" />
      {children}
    </p>
  );
}

function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-4xl font-bold uppercase italic leading-[0.95] tracking-tight md:text-6xl ${className}`}>{children}</h2>;
}

function Logo({ className = "h-14" }: { className?: string }) {
  return (
    <span className="inline-flex items-center rounded-xl bg-card px-3 py-2 shadow-soft">
      <img src={logoImg.url} alt="ADAS – Associação Desportiva Arena Sports" className={`${className} w-auto`} />
    </span>
  );
}

const objetivos = [
  { icon: Flag, t: "Posicionamento e identidade", d: "Fortalecer o posicionamento e a identidade da marca ADAS." },
  { icon: Award, t: "Metodologia e equipe", d: "Valorizar a metodologia, a equipe técnica e os diferenciais da instituição." },
  { icon: Heart, t: "Pertencimento", d: "Gerar identificação e sentimento de pertencimento entre as atletas." },
  { icon: Trophy, t: "Conquistas", d: "Ampliar a visibilidade das conquistas individuais e coletivas." },
  { icon: Users, t: "Famílias", d: "Fortalecer o relacionamento com as famílias." },
  { icon: UserPlus, t: "Novas atletas", d: "Despertar o interesse de novas atletas." },
  { icon: Smartphone, t: "Presença digital", d: "Consolidar a presença digital da instituição." },
];

const servicos = [
  {
    icon: Compass, n: "01", t: "Planejamento estratégico",
    itens: [
      "Definição de estratégias de comunicação e posicionamento.",
      "Planejamento mensal de conteúdos para o Instagram.",
      "Identificação de oportunidades de fortalecimento da marca e captação de novas atletas.",
    ],
  },
  {
    icon: Clapperboard, n: "02", t: "Produção de conteúdo",
    itens: [
      "Criação de roteiros para vídeos.",
      "Produção e edição de vídeos para as redes sociais.",
      "Criação de peças gráficas e demais conteúdos para o Instagram.",
      "Elaboração de legendas e textos estratégicos.",
    ],
  },
  {
    icon: LineChart, n: "03", t: "Acompanhamento estratégico",
    itens: [
      "Monitoramento do desempenho dos conteúdos.",
      "Avaliação de resultados e ajustes nas estratégias de comunicação.",
    ],
  },
];

const inclui = [
  "Planejamento estratégico",
  "Criação de conteúdos",
  "Captação presencial",
  "Produção e edição de vídeos",
];

function Index() {
  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-deep">
        <img
          src={heroImg.url}
          alt="Atleta de vôlei saltando para o ataque em ginásio"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <header className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
          <Logo />
          <span className="shrink-0 text-[10px] uppercase tracking-[0.15em] text-deep-foreground/80 sm:text-xs sm:tracking-[0.25em]">
            Proposta de marketing
          </span>
        </header>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-40 text-deep-foreground">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-brand-orange">Marketing e comunicação</p>
          <h1 className="font-display text-7xl font-bold uppercase italic leading-[0.85] md:text-[9rem]">
            Vôlei<br />ADAS
          </h1>
          <p className="mt-6 max-w-2xl font-display text-2xl font-semibold uppercase italic tracking-wide md:text-3xl">
            Domine a arena, conquiste a vida.
          </p>
          <p className="mt-6 max-w-xl text-deep-foreground/80">
            Uma comunicação à altura do trabalho desenvolvido dentro de quadra: para valorizar as atletas, aproximar as famílias e
            atrair novas integrantes.
          </p>
          <a
            href="#objetivo"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand-orange px-8 py-4 text-sm font-semibold uppercase tracking-wider text-brand-orange-foreground transition hover:scale-105"
          >
            Conheça o projeto <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* OBJETIVO */}
      <section id="objetivo" className="mx-auto max-w-6xl px-6 py-28">
        <Reveal className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <Kicker>01 · Objetivo</Kicker>
            <Title>Uma marca que já joga em alto nível</Title>
            <p className="mt-8 text-muted-foreground">
              A Associação Desportiva Arena Sports é referência em esporte social, participativo e de rendimento, promovendo a formação
              de cidadãos críticos e conscientes por meio do esporte, no Centro Esportivo Arena Sports, em Jaboatão dos Guararapes.
            </p>
            <p className="mt-6 text-muted-foreground">
              Esta proposta busca desenvolver um trabalho estratégico de marketing e comunicação para fortalecer a marca ADAS, ampliar
              sua visibilidade, consolidar sua imagem institucional e potencializar o relacionamento com atletas, familiares e
              comunidade esportiva.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-soft">
            <img
              src={equipeImg.url}
              alt="Equipe feminina de vôlei unida em círculo, mãos sobrepostas"
              loading="lazy"
              width={1152}
              height={1440}
              className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </Reveal>
        <Reveal className="mt-20 rounded-3xl bg-deep px-8 py-16 text-center text-deep-foreground md:px-20">
          <p className="font-display text-3xl font-semibold uppercase italic leading-tight md:text-5xl">
            Transformar a comunicação digital em uma ferramenta de valorização do trabalho da ADAS,
            <span className="text-brand-orange"> fidelizando as atuais atletas e atraindo novas integrantes.</span>
          </p>
        </Reveal>
      </section>

      {/* QUEM APRESENTA */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <Reveal>
          <div className="grid gap-8 rounded-3xl border bg-card p-10 shadow-soft md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-14">
            <a
              href="https://www.saraheleuterio.com.br"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Site de Sarah Eleutério"
              className="group block w-fit shrink-0"
            >
              <img
                src={sarahImg.url}
                alt="Sarah Eleutério"
                loading="lazy"
                width={640}
                height={800}
                className="h-40 w-32 rounded-2xl border object-cover object-top shadow-soft transition duration-500 group-hover:scale-[1.04]"
              />
            </a>
            <div>
              <Kicker>Quem apresenta esta proposta</Kicker>
              <h2 className="font-display text-4xl font-bold uppercase italic md:text-5xl">Sarah Eleutério</h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Consultoria de marca, comunicação e marketing estratégico: o olhar que orienta esta proposta.
              </p>
              <a
                href="https://www.saraheleuterio.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                www.saraheleuterio.com.br <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* OBJETIVOS ESTRATÉGICOS */}
      <section className="bg-muted py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-3xl">
            <Kicker>02 · Objetivos estratégicos</Kicker>
            <Title>Sete jogadas para fortalecer a marca</Title>
            <p className="mt-6 text-muted-foreground">
              Cada conteúdo terá um propósito: valorizar quem faz a ADAS acontecer e mostrar, para quem ainda não conhece, por que
              vale a pena fazer parte.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {objetivos.map((o, i) => (
              <Reveal key={o.t}>
                <div className="flex h-full flex-col rounded-2xl border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="flex items-start justify-between">
                    <o.icon className="h-6 w-6 text-primary" />
                    <span className="font-display text-3xl font-bold italic text-border">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase italic leading-none">{o.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{o.d}</p>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="flex h-full flex-col justify-end rounded-2xl bg-primary p-7 text-primary-foreground">
                <p className="font-display text-3xl font-bold uppercase italic leading-none">Domine a arena,<br />conquiste a vida.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <Kicker>03 · Serviços contemplados</Kicker>
            <Title>Da estratégia à quadra, do roteiro à postagem</Title>
          </div>
          <p className="text-muted-foreground">
            Um trabalho completo de comunicação, que começa no planejamento, passa pela produção de conteúdo e termina na análise
            dos resultados, com ajustes constantes de rota.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {servicos.map((s) => (
            <Reveal key={s.t}>
              <div className="flex h-full flex-col rounded-3xl border bg-card p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-4xl font-bold italic text-border">{s.n}</span>
                </div>
                <h3 className="mt-6 font-display text-3xl font-bold uppercase italic leading-none">{s.t}</h3>
                <ul className="mt-6 space-y-3">
                  {s.itens.map((i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CAPTAÇÃO */}
      <section className="relative overflow-hidden bg-deep py-28 text-deep-foreground">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:items-center">
          <Reveal>
            <Kicker light>04 · Captação presencial</Kicker>
            <Title>Os bastidores viram conteúdo</Title>
            <p className="mt-8 text-deep-foreground/75">
              Duas captações presenciais por mês, previamente alinhadas com a equipe técnica, para registrar treinos, campeonatos,
              depoimentos, bastidores e outros momentos relevantes, conforme o planejamento estratégico.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Camera, v: "2 por mês", d: "captações presenciais" },
                { icon: Clock, v: "Até 4h", d: "de duração cada" },
                { icon: MapPin, v: "Recife e RMR", d: "área de cobertura" },
              ].map((x) => (
                <div key={x.v} className="rounded-2xl border border-deep-foreground/15 p-5">
                  <x.icon className="h-5 w-5 text-brand-orange" />
                  <p className="mt-4 font-display text-2xl font-bold uppercase italic leading-none">{x.v}</p>
                  <p className="mt-1 text-xs text-deep-foreground/70">{x.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-deep-foreground/60">
              Captações adicionais poderão ser realizadas pontualmente, mediante alinhamento prévio de disponibilidade e valores.
            </p>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-3xl">
              <img
                src={bastidoresImg.url}
                alt="Cinegrafista gravando o treino de vôlei feminino"
                loading="lazy"
                width={1792}
                height={1008}
                className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* RITMO */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal className="grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div className="overflow-hidden rounded-3xl shadow-soft">
            <img
              src={treinoImg.url}
              alt="Atleta de vôlei fazendo manchete durante o treino"
              loading="lazy"
              width={1152}
              height={1440}
              className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
          <div>
            <Kicker>05 · Frequência de postagens</Kicker>
            <Title>Constância antes de volume</Title>
            <p className="mt-6 text-muted-foreground">
              O ritmo de publicações no Instagram cresce à medida que a estratégia se consolida.
            </p>
            <div className="mt-10 space-y-4">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-6 rounded-2xl border bg-card p-6">
                <CalendarDays className="h-6 w-6 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Meses 1 e 2</p>
                  <p className="font-display text-3xl font-bold uppercase italic">1 postagem por semana</p>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-6 rounded-2xl bg-primary p-6 text-primary-foreground">
                <CalendarDays className="h-6 w-6 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest opacity-75">A partir do 3º mês</p>
                  <p className="font-display text-3xl font-bold uppercase italic">2 postagens por semana</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* INVESTIMENTO */}
      <section className="bg-muted py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <Kicker center>06 · Investimento</Kicker>
            <Title>Um time de comunicação ao lado da ADAS</Title>
          </Reveal>
          <Reveal className="mx-auto mt-16 max-w-3xl">
            <div className="overflow-hidden rounded-3xl bg-card shadow-soft">
              <div className="bg-primary p-10 text-primary-foreground md:p-12">
                <p className="text-xs uppercase tracking-widest opacity-75">Valor mensal</p>
                <p className="mt-2 font-display text-6xl font-bold italic md:text-7xl">R$ 2.800,00</p>
                <p className="mt-4 max-w-xl text-sm opacity-80">
                  O investimento contempla os serviços de planejamento estratégico, criação de conteúdos, captação presencial,
                  produção e edição de vídeos, conforme as condições desta proposta.
                </p>
              </div>
              <div className="grid gap-10 p-10 md:grid-cols-2 md:p-12">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Está incluído</p>
                  <ul className="mt-5 space-y-3">
                    {inclui.map((i) => (
                      <li key={i} className="flex gap-3 text-sm"><Check className="h-4 w-4 shrink-0 text-primary" />{i}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Não está incluído</p>
                  <ul className="mt-5 space-y-3">
                    <li className="flex gap-3 text-sm text-muted-foreground"><X className="h-4 w-4 shrink-0 text-brand-orange" />Investimento em tráfego pago, que poderá ser contratado separadamente</li>
                    <li className="flex gap-3 text-sm text-muted-foreground"><X className="h-4 w-4 shrink-0 text-brand-orange" />Captações presenciais fora do Recife e da Região Metropolitana</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONSIDERAÇÕES FINAIS */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-deep">
        <img
          src={quadraImg.url}
          alt="Quadra de vôlei vazia com bola perto da rede, sob luz do fim de tarde"
          loading="lazy"
          width={1792}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-fade-overlay" />
        <Reveal className="relative z-10 mx-auto w-full max-w-6xl px-6 py-28 text-deep-foreground">
          <Kicker light>07 · Considerações finais</Kicker>
          <p className="max-w-4xl font-display text-3xl font-semibold uppercase italic leading-tight md:text-5xl">
            Mais do que produzir conteúdo: construir uma comunicação consistente, capaz de traduzir a qualidade do trabalho da ADAS.
          </p>
          <p className="mt-8 max-w-2xl text-deep-foreground/80">
            Valorizar as atletas, fortalecer o sentimento de pertencimento e contribuir para o crescimento sustentável da
            instituição.
          </p>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="bg-background py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
          <img src={logoImg.url} alt="ADAS – Associação Desportiva Arena Sports" loading="lazy" className="h-28 w-auto" />
          <p className="max-w-md text-sm text-muted-foreground">
            Vôlei ADAS · Associação Desportiva Arena Sports · Proposta de marketing e comunicação
          </p>
        </div>
      </footer>
    </main>
  );
}
