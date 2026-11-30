import type { Metadata } from 'next'
import Image from 'next/image'
import { Header } from '@/components/site/Header'
import { Footer } from '@/components/site/Footer'
import { PageHero } from '@/components/site/PageHero'
import { Contato } from '@/components/site/Contato'
import { LogoWall } from '@/components/site/Logos'
import { Video } from '@/components/site/Video'
import { Reveal } from '@/components/site/Reveal'
import { Wpp } from '@/components/site/Wpp'
import { Icon, WhatsappIcon, type IconName } from '@/components/site/Icon'
import { Servicos } from '@/components/eletrica/Servicos'
import { ESCOPO, MARCOS, OFICINA_EX, SERVICOS, CERTIFICACOES, BASE_APOIO, NAV_ELETRICA } from '@/data/eletrica'
import { getSite, getVideos, getParceiros } from '@/sanity/content'
import { wa, mail } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Lifting Electric & Instrumentation — elétrica e instrumentação naval e industrial',
  description:
    'Há mais de 30 anos em soluções elétricas e instrumentação nos setores naval e industrial. Inspeção, manutenção e reparo de equipamentos “Ex” certificados nas normas IEC NBR 60079-17 e 60079-19, com ISO 9001, 14001 e 45001.',
}

const ICONES: IconName[] = ['wrench', 'search', 'plug', 'award']

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export default async function EletricaPage() {
  const [site, videos, parceiros] = await Promise.all([getSite(), getVideos(), getParceiros('parceiro')])
  const g = site.grupo
  const msg = 'Olá! Vim pelo site da Lifting Elétrica e gostaria de solicitar um atendimento.'

  return (
    <div className="page theme-eletrica">
      <Header
        marca={{
          tipo: 'logo',
          src: '/assets/logos/lifting-eletrica-logo.png',
          srcClaro: '/assets/logos/lifting-eletrica-logo-branco.png',
          alt: 'Lifting Elétrica',
          width: 734,
          height: 213,
        }}
        nav={NAV_ELETRICA}
        cta={{ label: 'Solicitar atendimento', href: wa(g.whatsapp, msg) }}
        voltarGrupo
        contato={[g.telefone, g.email]}
      />

      <main id="conteudo">
        <PageHero
          empresa="Lifting Elétrica"
          rotulo="Electric & Instrumentation · desde 1993"
          titulo="A energia por trás de quem opera no mar e na indústria."
          lead="Especialistas em soluções elétricas e instrumentação nos setores naval e industrial. Inspeção, manutenção e reparo de equipamentos “Ex” com rastreabilidade, segurança e eficiência."
          imagem={{ src: '/assets/eletrica/termografia-painel.jpg', alt: 'Técnico da Lifting em inspeção termográfica de painel elétrico', posicao: '62% 35%' }}
          acoes={
            <>
              <a className="btn btn--wpp" href={wa(g.whatsapp, msg)} target="_blank" rel="noopener">
                <WhatsappIcon /> Solicitar atendimento
              </a>
              <a className="btn btn--ghost-light" href="#servicos">
                Nossos serviços <Icon name="arrow-right" className="ico-arrow" />
              </a>
            </>
          }
          fatos={[
            { valor: '+30 anos', label: 'De história nos setores naval e industrial' },
            { valor: '+1.500 serviços', label: 'Realizados em terra e embarcado' },
            { valor: 'Certificada “Ex”', label: 'IEC NBR 60079-17 e 60079-19 · ISO 9001, 14001 e 45001' },
          ]}
        />

        <section id="sobre" className="section" aria-labelledby="sobre-titulo">
          <div className="container split">
            <div className="split__texto" data-reveal>
              <p className="label">Sobre nós</p>
              <h2 id="sobre-titulo" className="t-h2">Mais de 30 anos mantendo a operação viva.</h2>
              <p className="t-body">
                Somos especialistas em soluções elétricas e instrumentação no setor naval e industrial. Com
                certificações internacionais ISO 9001, 14001 e 45001 e acreditação nas normas IEC NBR 60079-17 e
                60079-19, entregamos inspeção, manutenção e reparo de equipamentos “Ex” com rastreabilidade,
                segurança e eficiência.
              </p>
              <ol className="marcos">
                {MARCOS.map(m => (
                  <li key={m.num}>
                    <strong>{m.num} · {m.titulo}</strong>
                    <span>{m.desc}</span>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="split__media split__media--retrato" data-reveal="media" style={d(100)}>
              <Image
                src="/assets/eletrica/reparo-motor.jpg"
                alt="Técnicos da Lifting em manutenção de motor elétrico"
                fill
                sizes="(max-width: 959px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </figure>
          </div>
        </section>

        <section id="servicos" className="section section--white" aria-labelledby="servicos-titulo">
          <div className="container">
            <div className="section-head section-head--split" data-reveal>
              <p className="label">Nosso escopo</p>
              <h2 id="servicos-titulo" className="t-h2">Do diagnóstico à entrega, com relatório técnico.</h2>
              <p className="t-lead">
                Quatro frentes de atuação e {SERVICOS.length} serviços com requisito legal e entregáveis definidos —
                em terra ou embarcado.
              </p>
            </div>
            <ul className="features">
              {ESCOPO.map((s, i) => (
                <li className="feature" key={s.titulo} data-reveal style={d(Math.min(i, 5) * 60)}>
                  <span className="feature__ico">
                    <Icon name={ICONES[i] ?? 'bolt'} />
                  </span>
                  <h3 className="t-h3">{s.titulo}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ul>

            <div className="section-head" data-reveal style={{ marginTop: 'clamp(56px, 7vw, 88px)' }}>
              <p className="label">Escopo de serviços</p>
              <h3 className="t-h2" style={{ fontSize: 'clamp(1.5rem, 1.15rem + 1.2vw, 2.1rem)' }}>
                Escolha o serviço e veja normas e entregáveis.
              </h3>
            </div>
            <Servicos servicos={SERVICOS} whatsapp={g.whatsapp} />
          </div>
        </section>

        <section id="oficina" className="section section--accent-dark" aria-labelledby="oficina-titulo">
          <div className="container split" style={{ alignItems: 'start' }}>
            <div className="split__texto on-dark" data-reveal>
              <p className="label">Oficina de reparos “Ex”</p>
              <h2 id="oficina-titulo" className="t-h2">Por que realizar a manutenção conosco?</h2>
              <p className="t-lead">
                Somos uma empresa de serviços “Ex” certificada: atendemos rigorosamente às normas ABNT NBR IEC
                60079-19 e 60079-17, garantindo que todo o processo de reparo preserve a integridade dos tipos de
                proteção “Ex” do equipamento.
              </p>
              <p className="t-body">
                Nossa equipe de engenheiros e técnicos certificados atua em reparos e inspeções com rastreabilidade
                total, conforme exigido pelos organismos certificadores. O compromisso é com a segurança, a
                confiabilidade e a conformidade total.
              </p>
            </div>
            <div className="split__texto on-dark" data-reveal style={d(100)}>
              <ul className="lista-tec">
                {OFICINA_EX.map((item, i) => (
                  <li key={item}>
                    <span>{item}</span>
                    <code>{String(i + 1).padStart(2, '0')}</code>
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <a className="btn btn--light" href={wa(g.whatsapp, 'Olá! Gostaria de um orçamento para manutenção ou reparo de equipamento “Ex”.')} target="_blank" rel="noopener">
                  Orçar reparo “Ex” <Icon name="arrow-right" className="ico-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="certificacoes" className="section" aria-labelledby="cert-titulo">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="label">Certificações</p>
              <h2 id="cert-titulo" className="t-h2">Qualidade comprovada por padrões internacionais.</h2>
            </div>
            <ul className="certs">
              {CERTIFICACOES.map((c, i) => (
                <li className="cert" key={c.titulo} data-reveal style={d(i * 70)}>
                  <h3 className="t-h3">{c.titulo}</h3>
                  <div className="tags">
                    {c.selos.map(selo => (
                      <span key={selo}>{selo}</span>
                    ))}
                  </div>
                  <p>{c.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="estrutura" className="section section--white" aria-labelledby="estrutura-titulo">
          <div className="container" style={{ display: 'grid', gap: 'clamp(28px, 4vw, 44px)' }}>
            <div className="section-head section-head--split" data-reveal style={{ marginBottom: 0 }}>
              <p className="label">Nossa estrutura</p>
              <h2 id="estrutura-titulo" className="t-h2">Base de apoio marítimo e offshore.</h2>
              <p className="t-lead">
                Localizada estrategicamente na Baía de Guanabara, nossa base operacional tem infraestrutura
                completa para atender às necessidades de cada operação.
              </p>
            </div>
            <figure className="banda" data-reveal="media">
              <Image
                src="/assets/eletrica/base-baia-guanabara.jpg"
                alt="Vista aérea da base da Lifting na Baía de Guanabara, com galpões, pátio e píer"
                fill
                sizes="(max-width: 1240px) 100vw, 1240px"
                style={{ objectFit: 'cover' }}
              />
              <span className="banda__shade" aria-hidden="true" />
              <dl>
                <div><dt>Localização</dt><dd>Baía de Guanabara</dd></div>
                <div><dt>Acesso</dt><dd>Terra e mar</dd></div>
                <div><dt>Desde</dt><dd>1993</dd></div>
              </dl>
            </figure>
            <ul className="checks checks--2" data-reveal>
              {BASE_APOIO.map(e => (
                <li key={e}>
                  <Icon name="check" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
            <p className="t-body" data-reveal>
              Precisa de espaço para equipamentos ou equipes? <a href="/logistica">Conheça a Lifting Logistic →</a>
            </p>
          </div>
        </section>

        {parceiros.length > 0 && (
          <section id="parceiros" className="section" aria-labelledby="parceiros-titulo">
            <div className="container">
              <div className="section-head" data-reveal>
                <p className="label">Parceiros</p>
                <h2 id="parceiros-titulo" className="t-h2">Quem confia na gente, opera com a gente.</h2>
              </div>
              <LogoWall logos={parceiros} />
            </div>
          </section>
        )}

        {videos.eletrica && (
          <section className="section section--dark" aria-labelledby="video-titulo">
            <div className="container" style={{ display: 'grid', gap: 36 }}>
              <div className="section-head on-dark" style={{ marginBottom: 0 }}>
                <p className="label">Apresentação</p>
                <h2 id="video-titulo" className="t-h2">Conheça de perto o nosso trabalho.</h2>
              </div>
              <Video src={videos.eletrica} titulo="Apresentação da Lifting Elétrica" />
            </div>
          </section>
        )}

        <section id="trabalhe" className="section" aria-labelledby="trabalhe-titulo">
          <div className="container">
            <div className="faixa" data-reveal>
              <div style={{ display: 'grid', gap: 12 }}>
                <p className="label">Trabalhe conosco</p>
                <h2 id="trabalhe-titulo" className="t-h2" style={{ fontSize: 'clamp(1.6rem, 1.2rem + 1.4vw, 2.3rem)' }}>
                  Venha fazer parte do time.
                </h2>
                <p className="t-body">
                  Procuramos técnicos e engenheiros que levam segurança e qualidade a sério. Envie seu
                  currículo e venha operar com a gente.
                </p>
              </div>
              <a className="btn" href={mail(g.email, 'Currículo — Lifting Elétrica')}>
                Enviar currículo <Icon name="arrow-right" className="ico-arrow" />
              </a>
            </div>
          </div>
        </section>

        <Contato
          rotulo="Contato"
          titulo="Precisa de atendimento técnico?"
          texto="Fale direto com a nossa equipe — ou com o grupo, que direciona para o braço certo."
          acoes={
            <>
              <a className="btn btn--wpp" href={wa(g.whatsapp, msg)} target="_blank" rel="noopener">
                <WhatsappIcon /> Falar no WhatsApp
              </a>
              <a className="btn btn--ghost-light" href={mail(g.email, 'Atendimento — Lifting Elétrica')}>
                Enviar e-mail <Icon name="arrow-right" className="ico-arrow" />
              </a>
            </>
          }
          canais={[
            { tipo: 'phone', rotulo: 'Telefone', valor: g.telefone, href: g.telefoneHref },
            { tipo: 'mail', rotulo: 'E-mail', valor: g.email, href: mail(g.email) },
            { tipo: 'pin', rotulo: 'Base de apoio', valor: g.endereco },
          ]}
        />
      </main>

      <Footer
        marca={{ tipo: 'logo', src: '/assets/logos/lifting-eletrica-logo-branco.png', alt: 'Lifting Elétrica', width: 734, height: 213 }}
        sobre="Soluções elétricas e instrumentação para os setores naval e industrial — inspeção, manutenção e reparo de equipamentos “Ex” desde 1993."
        canais={[
          { label: g.telefone, href: g.telefoneHref },
          { label: g.email, href: mail(g.email) },
          { label: 'WhatsApp', href: wa(g.whatsapp, msg), externo: true },
        ]}
        endereco={g.endereco}
        direita={g.isos}
      />

      <Wpp telefone={g.whatsapp} mensagem={msg} />
      <Reveal />
    </div>
  )
}
