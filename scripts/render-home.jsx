import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createHash } from 'node:crypto';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import { AppBar, Button, Card, Chip, CssBaseline } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ArrowBack from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import Menu from '@mui/icons-material/Menu';
import WhatsApp from '@mui/icons-material/WhatsApp';

const file = name => new URL('../' + name, import.meta.url);
const sandbox = { window: {} };
runInNewContext(readFileSync(file('data.js'), 'utf8'), sandbox);
const { site, practiceAreas, projects, professionalHighlights, method, products, profile } = sandbox.window.PORTFOLIO_DATA;
const { goLives, managementYears, trainingYears, transformationYears } = profile.experience;
const path = route => site.basePath + route;
const projectsPage = path('projetos/');
const trajectory = path('sobre/');
const innovationLab = path('innovation-lab/');
const contactPage = path('contato/#fale-comigo');
const brandIcon = 'assets/cronos-icone.png';
const caseOrder = ['capacityone', 'integracao-erp-crm', 'cronos-obsidian', 'work-intelligence-hub', 'fluentway'];
const orderedProjects = caseOrder.map(slug => projects.find(project => project.slug === slug));
const external = { target: '_blank', rel: 'noopener noreferrer' };
const disclaimer = 'Microsoft, Dynamics 365, Azure e Power Platform são marcas da Microsoft Corporation. Portfólio independente, sem afiliação ou endosso da Microsoft.';
const ecosystem = ['Dynamics 365', 'Azure', 'Power Platform', 'Azure DevOps', 'Power BI', 'Microsoft Project', 'Jira', 'Figma'];
const education = [
  ['MBA em Gestão de Projetos com Metodologias Ágeis', 'MBA'],
  ['Pós-graduação em Gestão de Projetos de Cloud Computing', 'Pós-graduação'],
  ['Bacharelado em Ciência da Computação', 'Graduação'],
];
const credentialHighlights = [
  ['Project Management Professional (PMP)® — fundamentos', 'PMP® — fundamentos'],
  ['Cognitive Project Management in AI (CPMAI)™', 'CPMAI™ — IA em projetos'],
  ['Google Project Management Professional Certificate', 'Google Project Management'],
  ['Agile Scrum Master', 'Agile Scrum Master'],
  ['Certificação em Liderança', 'Certificação em Liderança'],
];
const featuredLabCards = {
  'airclaim-vault': ['AirClaim Vault', 'Travel Operations', 'Registro da interrupção do voo, evidências, despesas e comunicações em um único lugar.'],
  'battery-passport-intake-desk': ['Battery Passport Intake Desk', 'Supply Chain & Compliance', 'Workbook para coletar dados de fornecedores, registrar evidências e identificar lacunas.'],
  'sbom-drift-desk': ['SBOM Drift Desk', 'Software Supply Chain', 'Compara SBOMs CycloneDX e SPDX, identifica alterações e exporta evidências sem servidor.'],
};
const projectViews = {
  capacityone: { alt: 'Painel demonstrativo da capacidade da equipe no CapacityOne', caption: 'Demonstração de planejamento de capacidade' },
  'cronos-obsidian': { alt: 'Protótipo do Perfil Profissional Vivo com competências, metas e planos de desenvolvimento', caption: 'Protótipo do Perfil Profissional Vivo' },
  fluentway: { alt: 'Protótipo de uma aula de inglês com vídeo, vocabulário e prática no FluentWay', caption: 'Protótipo da experiência de aula' },
};
const theme = createTheme({
  palette: { mode: 'dark', primary: { main: '#0078d4' }, background: { default: '#1b1b1e', paper: '#26262b' } },
  typography: { fontFamily: 'var(--font-body)' },
  components: { MuiButton: { defaultProps: { disableElevation: true, disableRipple: true } } },
});

function EditorialImage({ scene }) {
  return <img src={path('assets/portfolio/' + scene + '.jpg')} alt="" loading="lazy" className="editorial-image" />;
}

function ProjectPreview({ project }) {
  const view = projectViews[project.slug];
  const image = path('assets/portfolio/' + project.slug + '.jpg');
  return (
    <figure className="project-preview">
      <a className="project-preview-open" href={image} aria-label={'Ver prévia ampliada de ' + project.name} {...external}>
        <img src={image} alt={view.alt} loading="lazy" />
      </a>
      <figcaption>{view.caption}</figcaption>
    </figure>
  );
}

function Action({ href, children, primary = false, wa = false, newTab = false, arrow = false }) {
  return (
    <Button className={'site-button ' + (primary ? 'site-button-primary' : 'site-button-secondary')} href={href}
      {...(newTab ? external : {})} startIcon={wa ? <WhatsApp aria-hidden="true" /> : undefined}
      endIcon={arrow ? <ArrowForward aria-hidden="true" /> : newTab ? <ArrowOutward aria-hidden="true" /> : undefined}>
      {children}
    </Button>
  );
}

function TextLink({ href, children, newTab = false }) {
  return (
    <a className="site-text-link" href={href} {...(newTab ? external : {})}>
      {children}{newTab ? <ArrowOutward aria-hidden="true" /> : <ArrowForward aria-hidden="true" />}
    </a>
  );
}

function BrandMark() {
  return <img className="site-mark" src={path(brandIcon)} alt="" width="32" height="36" />;
}

function Header({ home = false, current = path('') }) {
  const links = [
    ['Início', path('')],
    ['Cases', home ? '#cases' : projectsPage],
    ['Método', home ? '#metodo' : path('#metodo')],
    ['Expertise', path('expertise/')],
    ['Trajetória', home ? '#trajetoria' : trajectory],
    ['Innovation Lab', home ? '#innovation-lab' : innovationLab],
  ];
  const renderLinks = () => links.map(([label, href]) => (
    <a key={label} href={href} aria-current={current === href ? 'page' : undefined}>{label}</a>
  ));
  const HeaderElement = home ? AppBar : 'header';
  return (
    <>
      <a className="site-skip" id="skip-link" href="#main">Pular para o conteúdo</a>
      <HeaderElement className="site-header" {...(home ? { position: 'sticky', color: 'transparent', elevation: 0 } : {})}>
        <div className="site-wrap site-header-inner">
          <a className="site-brand" href={path('')} aria-label={site.owner + ' — página inicial'}><BrandMark />{site.owner}</a>
          <nav className="site-nav" aria-label="Navegação principal">
            {renderLinks()}
            <a className="site-button site-button-primary" href={contactPage}>Fale comigo</a>
          </nav>
          <details className="site-menu" id="site-menu">
            <summary role="button" aria-label="Abrir menu" aria-controls="menu-movel" aria-expanded="false"><Menu aria-hidden="true" /></summary>
            <nav id="menu-movel" aria-label="Navegação principal">
              {renderLinks()}
              <a className="site-button site-button-primary" href={contactPage}>Fale comigo</a>
            </nav>
          </details>
        </div>
      </HeaderElement>
    </>
  );
}

function Footer() {
  const links = [['Início', path('')], ['Projetos', projectsPage], ['Expertise', path('expertise/')], ['Sobre', trajectory], ['Innovation Lab', innovationLab], ['Contato', contactPage]];
  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <div className="site-footer-main">
          <p>© <span id="year">2026</span> {site.owner} · Ribeirão Preto/SP</p>
          <nav aria-label="Navegação do rodapé">
            {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            <a href={site.linkedin} {...external}>LinkedIn</a>
          </nav>
        </div>
        <p className="site-disclaimer">{disclaimer}</p>
      </div>
    </footer>
  );
}

function PageReturn({ href, label }) {
  return (
    <nav className="site-page-back" aria-label="Voltar">
      <div className="site-wrap">
        <a className="site-button site-button-secondary" href={href}><ArrowBack aria-hidden="true" />{label}</a>
      </div>
    </nav>
  );
}

function PageBrowse({ area, items, position }) {
  const neighbours = [
    { item: items[position - 1], label: 'Anterior', Icon: ArrowBack, rel: 'prev' },
    { item: items[position + 1], label: 'Próximo', Icon: ArrowForward, rel: 'next' },
  ];
  return (
    <nav className="site-page-browse site-wrap" aria-label="Navegação entre páginas">
      {neighbours.map(({ item, label, Icon, rel }) => item && (
        <a className="site-neighbour" key={rel} href={path(area + '/' + item.slug + '/')} rel={rel}>
          <Icon aria-hidden="true" /><span><small>{label}</small><strong>{item.name}</strong></span>
        </a>
      ))}
    </nav>
  );
}

function Hero() {
  const results = [
    [goLives, 'go-lives concluídos com sucesso', '#cases'],
    [managementYears, 'anos em gestão de projetos e PMO', '#trajetoria'],
    [trainingYears, 'anos capacitando gerentes de projetos', trajectory],
    [transformationYears, 'anos transformando metodologias de gestão', '#expertise'],
  ];
  return (
    <section className="site-hero" aria-labelledby="home-title">
      <div className="site-wrap">
        <div className="site-hero-grid">
          <div className="site-hero-copy">
            <p className="site-eyebrow site-hero-eyebrow">PMO · Portfólio · Governança</p>
            <h1 id="home-title">{site.role}</h1>
            <p className="site-hero-lead">Lidero, mentoro e capacito gerentes de projetos, além de transformar prioridades do portfólio em entregas previsíveis, com melhoria contínua e resultados mensuráveis.</p>
            <div className="site-actions">
              <Action href="#cases" primary arrow>Ver cases</Action>
              <Action href={site.whatsapp} wa>Conversar no WhatsApp</Action>
            </div>
          </div>
          <div className="site-portrait-stage" data-portrait-stage>
            <div className="site-portrait-card" data-portrait-card>
              <div className="site-portrait-frame">
                <img src={path('assets/portfolio/retrato.webp')} alt={site.owner + ' em ambiente profissional'} width="636" height="641" fetchPriority="high" />
              </div>
              <div className="site-portrait-badge">
                <strong>Governança de portfólio</strong>
                <span>CRM · Dynamics 365</span>
              </div>
            </div>
          </div>
        </div>
        <ul className="site-proof" aria-label="Experiência em números">
          {results.map(([count, text, href]) => (
            <Card key={text} component="li" variant="outlined" className="site-card">
              <a href={href}><strong>{count}+</strong><span>{text}</span></a>
            </Card>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <div className="site-ecosystem">
      <div className="site-wrap">
        <a className="site-eyebrow" href={path('expertise/')}>Ecossistema</a>
        {ecosystem.map(name => <Chip key={name} label={name} className="site-chip" variant="outlined" />)}
      </div>
    </div>
  );
}

function Heading({ marker, children, action, id }) {
  return (
    <div className="site-heading">
      <div><p className="site-eyebrow site-section-marker">{marker}</p><h2 id={id}>{children}</h2></div>
      {action}
    </div>
  );
}

function Cases() {
  const primary = professionalHighlights[0];
  const authored = orderedProjects.filter(project => project.authored);
  return (
    <section className="site-section site-section-cases" id="cases" aria-labelledby="cases-title">
      <div className="site-wrap">
        <Heading id="cases-title" marker="01 — Cases profissionais" action={<Action href={projectsPage} arrow>Todos os cases</Action>}>
          Governança que vira entrega.
        </Heading>
        <Card component="article" className="site-card site-feature" variant="outlined">
          <div>
            <div className="site-feature-tags"><span>Dynamics 365 Sales</span><span>Case em destaque</span></div>
            <h3>{primary.title}</h3>
            <p>Mentoria de gerentes de projeto, testes contínuos e critérios de aceite por sprint para tornar a implantação previsível.</p>
            <dl className="site-feature-facts">
              <div><dt>Papel</dt><dd>Líder da célula</dd></div>
              <div><dt>Método</dt><dd>Ágil + aceite</dd></div>
              <div><dt>Evidência</dt><dd>Rastreabilidade de testes e aceites</dd></div>
            </dl>
            <TextLink href={projectsPage + '#' + primary.id}>Ler o case</TextLink>
          </div>
          <img className="site-case-scene" src={path('assets/portfolio/pilha-de-governanca.webp')} alt="" width="686" height="562" loading="lazy" />
        </Card>
        <section className="site-author-preview" id="projetos-autorais" aria-labelledby="author-previews-title">
          <h3 id="author-previews-title">Projetos autorais</h3>
          <div className="site-areas">
            {authored.map(project => (
              <Card key={project.slug} component="article" variant="outlined" className="site-card site-author-card">
                <h4>{project.name}</h4>
                <ProjectPreview project={project} />
                <TextLink href={path('projetos/' + project.slug + '/')}>Conhecer {project.name}</TextLink>
              </Card>
            ))}
          </div>
        </section>
        <ol className="site-case-list site-card" start="2">
          {orderedProjects.map((project, index) => (
              <li key={project.slug}>
                <a className="site-case-row" href={path('projetos/' + project.slug + '/')}>
                  <span className="site-case-number" aria-hidden="true">0{index + 2}</span>
                  <div className="site-case-name"><h3>{project.name}</h3><p>{project.category}{project.authored && ' · Projeto autoral'}</p></div>
                  <p className="site-case-summary">{project.summary}</p>
                  <ArrowForward className="site-case-arrow" aria-hidden="true" />
                </a>
              </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Method() {
  const stepTitles = ['Alinhar', 'Planejar & governar', 'Entregar & validar', 'Encerrar & evoluir'];
  return (
    <section className="site-section site-section-method site-section-alt" id="metodo" aria-labelledby="method-title">
      <div className="site-wrap">
        <Heading id="method-title" marker="02 — Como conduzo projetos">Preditivo, ágil ou híbrido — conforme o risco de cada projeto.</Heading>
        <ol className="site-steps">
          {method.map((item, index) => (
            <Card key={item.title} component="li" variant="outlined" className="site-card site-step">
              <span aria-hidden="true" className="site-step-number">{index + 1}</span>
              <h3>{stepTitles[index]}</h3><p>{item.text}</p>
            </Card>
          ))}
        </ol>
        <div className="site-areas-heading" id="expertise">
          <h3>Áreas de atuação</h3><TextLink href={path('expertise/')}>Ver expertise</TextLink>
        </div>
        <div className="site-areas">
          {practiceAreas.map(item => (
            <Card key={item.title} component="article" variant="outlined" className={'site-card site-area ' + (item.title === 'Microsoft Dynamics 365 CRM' ? 'site-area-crm' : '')}>
              <h4>{item.title}</h4><p>{item.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const credentials = credentialHighlights.map(([sourceName, title]) => ({ ...profile.certifications.find(item => item.name === sourceName), title }));
  return (
    <section className="site-section site-section-journey" id="trajetoria" aria-labelledby="journey-title">
      <div className="site-wrap site-journey-grid">
        <div>
          <Heading id="journey-title" marker="03 — Trajetória">Da Ciência da Computação à liderança do portfólio de CRM.</Heading>
          <p className="site-journey-lead">Minha trajetória inclui projetos de pequeno, médio e grande porte, iniciativas multinacionais e trabalho com clientes que operam em vários países. Atualmente lidero a célula de CRM, acompanhando outros gerentes de projeto e a governança do portfólio, com foco em prioridades, riscos e previsibilidade das entregas.</p>
          <ol className="site-timeline" id="formacao">
            {education.map(([title, label]) => <li key={title}><strong>{title}</strong><span>{label}</span></li>)}
          </ol>
          <div className="site-journey-links">
            <TextLink href={trajectory}>Conhecer trajetória</TextLink>
            <TextLink href={site.linkedin} newTab>Trajetória completa no LinkedIn</TextLink>
          </div>
        </div>
        <div>
          <div className="site-credentials">
            <h3>Credenciais em destaque</h3>
            <ul>
              {credentials.map(item => (
                <Card key={item.title} component="li" className="site-card" variant="outlined">
                  <strong>{item.title}</strong>
                  <p>{item.issuer} · {item.issued.slice(-4)}{item.kind?.startsWith('Curso introdutório') && ' · Curso introdutório'}</p>
                </Card>
              ))}
              <Card component="li" className="site-card site-credentials-more" variant="outlined">
                <a href={trajectory + '#credenciais'}>
                  <span><strong>{profile.certifications.length} credenciais</strong><small>Ver lista completa</small></span>
                  <ArrowForward aria-hidden="true" />
                </a>
              </Card>
            </ul>
          </div>
          <div className="site-recommendations">
            <h3>O que dizem as recomendações</h3>
            {profile.recommendations.map(item => (
              <Card key={item.author} component="figure" variant="outlined" className="site-card">
                <blockquote>{item.summary}</blockquote>
                <figcaption>Síntese da recomendação de {item.author}</figcaption>
              </Card>
            ))}
            <TextLink href={trajectory + '#recomendacoes'}>Ler as {profile.recommendationCount} recomendações</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Innovation() {
  return (
    <section className="site-section site-section-lab site-section-alt" id="innovation-lab" aria-labelledby="lab-title">
      <div className="site-wrap">
        <Heading id="lab-title" marker="04 — Innovation Lab" action={<Action href={innovationLab} arrow>Abrir o Innovation Lab</Action>}>
          Produtos criados a partir de problemas reais.
        </Heading>
        <div className="site-areas">
          {products.filter(item => item.homeFeatured).map(item => {
            const [name, category, summary] = featuredLabCards[item.slug];
            return (
              <Card key={item.slug} component="article" variant="outlined" className="site-card site-lab-card">
                <p className="site-eyebrow">{category}</p>
                <h3>{name}</h3><p>{summary}</p>
                <TextLink href={path('innovation-lab/' + item.slug + '/')}>Ver solução</TextLink>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactCallout() {
  return (
    <section className="site-section site-section-contact" id="contato" aria-labelledby="contact-callout-title">
      <div className="site-wrap">
        <Card className="site-card site-contact-panel" variant="outlined">
          <div>
            <Heading id="contact-callout-title" marker="05 — Contato">Vamos conversar sobre o seu portfólio de projetos?</Heading>
            <p>PMO, governança de portfólio e projetos de CRM em Dynamics 365.</p>
            <div className="site-actions">
              <Action href={site.whatsapp} primary wa>Conversar no WhatsApp</Action>
              <Action href={site.linkedin} newTab>Conectar no LinkedIn</Action>
            </div>
            <TextLink href={contactPage}>Enviar uma mensagem pelo formulário</TextLink>
          </div>
          <img className="site-contact-mark" src={path('assets/portfolio/cronos-marca-branca.webp')} alt="Cronos" width="960" height="300" loading="lazy" />
        </Card>
      </div>
    </section>
  );
}
function ProfessionalCases() {
  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-head">
          <div><h2>Projetos profissionais em destaque</h2><p className="section-lead">Experiências anonimizadas em CRM, delivery e governança.</p></div>
        </div>
        <div className="case-grid">
          {professionalHighlights.map(item => (
            <article key={item.id} className="case-card" id={item.id} tabIndex={-1} style={{ scrollMarginTop: 96 }}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <p>{item.description}</p>
              <div className="case-role"><span>Entregas e práticas</span><strong>{item.evidence}</strong></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsCatalog() {
  return (
    <>
      <section className="section container" id="projetos-autorais">
        <h2>Projetos autorais</h2>
        <p className="section-lead">Produtos que idealizei e desenvolvi.</p>
        <div className="editorial-grid">
          {projects.filter(project => project.authored).map(project => (
            <article key={project.slug}>
              <ProjectPreview project={project} />
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <a className="text-link" href={path(`projetos/${project.slug}/`)}>Conhecer {project.name} →</a>
            </article>
          ))}
        </div>
      </section>
      <section className="section container">
        <h2>Capacidade demonstrada em diferentes contextos de delivery.</h2>
        <div className="editorial-grid">
          {projects.filter(project => project.published && !project.authored).map(project => (
            <article key={project.slug}>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <a className="text-link" href={path(`projetos/${project.slug}/`)}>Conhecer {project.name} →</a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function AuthoredCase({ project }) {
  return (
    <>
      <section className="page-hero">
        <div className="container page-context">
          <nav className="breadcrumb" aria-label="Caminho de navegação">
            <a href={path('')}>Início</a><span aria-hidden="true">/</span>
            <a href={`${projectsPage}#projetos-autorais`}>Projetos autorais</a><span aria-hidden="true">/</span><span>{project.name}</span>
          </nav>
          <h1>{project.name}</h1><p>{project.summary}</p>
        </div>
      </section>
      <section className="section container">
        <div className="case-detail-grid">
          <div className="case-detail-main">
            <div className="role-label"><span>Autoria</span><strong>{project.role}</strong></div>
            <ProjectPreview project={project} />
            {[
              ['Por que criei', project.context],
              ['O problema', project.challenge],
              ['Como funciona', project.governance],
              ['Para quem', project.stakeholders],
            ].map(([title, paragraph]) => (
              <article className="case-block" key={title}><h2>{title}</h2><p>{paragraph}</p></article>
            ))}
            <article className="case-block">
              <h2>Principais frentes</h2><ul className="bullet-list">{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          </div>
          <aside className="case-aside">
            <h2>{project.category}</h2>
            <p>{project.outcome}</p>
            <h3>Ecossistema técnico</h3>
            <div className="chip-cloud">{project.technologyEcosystem.map(item => <span key={item}>{item}</span>)}</div>
          </aside>
        </div>
      </section>
    </>
  );
}

function CredentialList({ items }) {
  return (
    <ul className="editorial-credentials">
      {items.map(item => (
        <li key={item.name}>
          <strong>{item.name}</strong>
          <span>{[item.issuer, item.issued, item.kind].filter(Boolean).join(' · ')}</span>
        </li>
      ))}
    </ul>
  );
}

function AboutExperience() {
  return (
    <>
      <p>Atuo há mais de {managementYears} anos em gestão de projetos e PMO, com mais de {goLives} entradas em produção (go-lives) concluídas com sucesso. Tenho experiência em projetos de pequeno, médio e grande porte, incluindo iniciativas multinacionais e entregas para clientes multinacionais.</p>
      <p>Sou formado em Ciência da Computação, com pós-graduação em Gestão de Projetos de Cloud Computing e MBA em Gestão de Projetos com Metodologias Ágeis. Sou especialista em metodologias ágeis e uso o Guia PMBOK como referência para combinar práticas ágeis, modelos híbridos e abordagens preditivas como a cascata conforme o contexto de cada projeto.</p>
      <p>Há mais de {transformationYears} anos, conduzo mudanças nas metodologias de gestão das empresas para fortalecer a colaboração, a adaptação e a entrega contínua de valor. Aplico minha formação em gestão de projetos, Scrum Master e liderança para desenvolver equipes e melhorar a experiência do cliente.</p>
      <p>Há mais de {trainingYears} anos, capacito gerentes de projetos. Hoje, à frente dos projetos de CRM no Dynamics 365, lidero e mentoro esses profissionais com critérios claros de entrega, compartilhamento de boas práticas e acompanhamento dos resultados para orientar melhorias.</p>
    </>
  );
}

function AboutProof() {
  const groups = [...new Set(profile.certifications.map(item => item.group))];
  return (
    <>
      <section className="section container" id="credenciais">
        <h2>Credenciais profissionais</h2>
        <p className="section-lead">{profile.certifications.length} credenciais listadas no LinkedIn, incluindo certificações, certificados de conclusão e badges.</p>
        {groups.map(group => (
          <section className="credential-group" key={group}>
            <h3>{group.startsWith('PMI') ? 'Project Management Institute' : group}</h3>
            <CredentialList items={profile.certifications.filter(item => item.group === group)} />
          </section>
        ))}
        <section className="credential-group">
          <h3>Formação complementar</h3>
          <CredentialList items={profile.supplementalCourses} />
        </section>
      </section>
      <section className="section section-soft" id="recomendacoes">
        <div className="container">
          <h2>Recomendações</h2>
          <p className="section-lead">{profile.recommendationCount} recomendações recebidas no LinkedIn. A seguir, {profile.recommendations.length} sínteses editoriais.</p>
          <div className="editorial-grid">
            {profile.recommendations.map(item => (
              <article key={item.author}><h3>{item.author}</h3><p>{item.summary}</p></article>
            ))}
          </div>
          <a className="text-link" href={`${site.linkedin}/details/recommendations/`} {...external}>Ler recomendações no LinkedIn ↗</a>
        </div>
      </section>
    </>
  );
}

function ExpertiseAreas() {
  return (
    <section className="section container">
      <div className="editorial-split expertise-intro">
        <h2>Áreas de atuação</h2>
        <EditorialImage scene="metodo" />
      </div>
      <div className="editorial-grid">
        {practiceAreas.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
    </section>
  );
}

function ContactOptions() {
  const enabled = Boolean(site.contactForm);
  return (
    <section className="section container contact-section" id="fale-comigo" aria-labelledby="contact-title">
      <div className="contact-layout">
        <div className="contact-form-panel">
          <h2 id="contact-title">Fale comigo</h2>
          <p>Conte um pouco sobre o que você tem em mente.</p>
          <form className="contact-form" method="post" action={site.contactForm || undefined} aria-describedby="contact-privacy">
            <fieldset disabled={!enabled} aria-label="Dados da mensagem">
              <label htmlFor="contact-name">Nome</label>
              <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
              <label htmlFor="contact-email">E-mail</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
              <label htmlFor="contact-message">Mensagem</label>
              <textarea id="contact-message" name="message" rows={6} required maxLength={4000} />
              <input type="hidden" name="_subject" value="Novo contato pelo portfólio" />
              <input type="hidden" name="_next" value={site.baseUrl + '/contato/?envio=recebido#fale-comigo'} />
              <input type="hidden" name="_captcha" value="false" />
              <div className="contact-trap" aria-hidden="true"><input name="_honey" tabIndex={-1} autoComplete="off" /></div>
              <button className="button button-primary" type="submit">Enviar mensagem</button>
            </fieldset>
            <p className="contact-status" role="status" aria-live="polite" aria-atomic="true" />
            <p className="contact-note" id="contact-privacy">{enabled
              ? 'O FormSubmit encaminha seu nome, e-mail e mensagem para que eu possa responder.'
              : 'O envio por e-mail está temporariamente indisponível. Para falar comigo, use o WhatsApp ou o LinkedIn.'}</p>
          </form>
        </div>
        <div className="contact-other">
          <EditorialImage scene="contato" />
          <h3>Outros canais</h3>
          <div className="contact-links">
            <a className="button button-secondary" href={site.whatsapp}>Conversar no WhatsApp</a>
            <a className="button button-secondary" href={site.linkedin} {...external}>Conectar no LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

const cache = createCache({ key: 'portfolio' });
const { extractCritical } = createEmotionServer(cache);
const metadata = readFileSync(file('scripts/home-head.html'), 'utf8').trim().replaceAll('\r\n', '\n');
const markup = renderToStaticMarkup(
  <CacheProvider value={cache}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header home />
      <main id="main" tabIndex={-1}><Hero /><Ecosystem /><Cases /><Method /><Journey /><Innovation /><ContactCallout /></main>
      <Footer />
      <script src={path('app.js')} defer />
    </ThemeProvider>
  </CacheProvider>
);
const { html, css } = extractCritical(markup);
const document = name => readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n');
const render = component => renderToStaticMarkup(component).replaceAll('</article>', '</article>\n').replaceAll('</section>', '</section>\n');
function updatePageChrome(page, name) {
  const chrome = /(<body\b[^>]*>)[\s\S]*?(?=<main\b)/;
  const footer = /<footer\b[\s\S]*?<\/footer>/;
  if (!chrome.test(page) || !footer.test(page)) throw new Error(`Estrutura de navegação ausente: ${name}`);
  const current = path(name.replace(/index\.html$/, ''));
  const [area, slug] = name.split('/');
  const items = area === 'projetos' ? orderedProjects : products;
  const position = items.findIndex(item => item.slug === slug);
  const detail = position >= 0;
  const parentPage = path(area + '/');
  const backHref = detail ? parentPage + (items[position].authored ? '#projetos-autorais' : '') : path('');
  const backLabel = detail ? (area === 'projetos' ? 'Voltar para Projetos' : 'Voltar para o Innovation Lab') : 'Voltar ao início';
  const back = render(<PageReturn href={backHref} label={backLabel} />);
  const browse = detail ? render(<PageBrowse area={area} items={items} position={position} />) : '';
  let rendered = page
    .replace(/<!-- page-(?:back|browse):start -->[\s\S]*?<!-- page-(?:back|browse):end -->/g, '')
    .replace(/(<meta name="theme-color" content=")[^"]+/, (_, prefix) => prefix + '#1b1b1e')
    .replace(/<link\b(?=[^>]*\brel="icon")[^>]*>/, `<link rel="icon" type="image/png" href="${path(brandIcon)}">`)
    .replace(chrome, (_, body) => {
      const opening = body.includes('class="portfolio-inner"') ? body : body.replace('<body', '<body class="portfolio-inner"');
      return opening + render(<Header current={current} />);
    })
    .replace(/<main\b[^>]*>/, match => match + '<!-- page-back:start -->' + back + '<!-- page-back:end -->')
    .replace('</main>', () => (browse ? '<!-- page-browse:start -->' + browse + '<!-- page-browse:end -->' : '') + '</main>')
    .replace(footer, () => render(<Footer />));
  if (area === 'contato' && !rendered.includes('rel="preconnect" href="https://formsubmit.co"')) {
    rendered = rendered.replace('</head>', '<link rel="preconnect" href="https://formsubmit.co" crossorigin></head>');
  }
  if (rendered.includes('/assets/portfolio-inner.css')) return rendered;
  const styles = ['portfolio.css', 'portfolio-inner.css'].map(name => `<link rel="stylesheet" href="${path('assets/' + name)}">`).join('');
  return rendered
    .replace('<link rel="stylesheet"', `<link rel="stylesheet" href="${path('assets/tokens.css')}"><link rel="stylesheet"`)
    .replace('</head>', styles + '</head>');
}
function updateBlock(page, key, component) {
  const start = `<!-- ${key}:start -->`;
  const end = `<!-- ${key}:end -->`;
  const from = page.indexOf(start);
  const until = page.indexOf(end);
  if (from < 0 || until < from) throw new Error(`Marcadores ausentes ou inválidos: ${key}`);
  return page.slice(0, from + start.length) + '\n' + render(component) + page.slice(until);
}
const projectsDocument = updateBlock(document('projetos/index.html'), 'professional-highlights', <ProfessionalCases />);
const aboutDocument = updateBlock(document('sobre/index.html'), 'about-experience', <AboutExperience />);
const outputs = new Map([
  ['index.html', `<!doctype html>\n<html lang="pt-BR">\n<head>\n${metadata}\n</head>\n<body class="portfolio-home">\n${html.replace(/(<\/(?:header|section|main|footer)>)/g, '$1\n')}\n</body>\n</html>\n`],
  ['projetos/index.html', updateBlock(projectsDocument, 'project-catalog', <ProjectsCatalog />)],
  ['sobre/index.html', updateBlock(aboutDocument, 'about-proof', <AboutProof />)],
  ['expertise/index.html', updateBlock(document('expertise/index.html'), 'expertise-areas', <ExpertiseAreas />)],
  ['contato/index.html', updateBlock(document('contato/index.html'), 'contact-options', <ContactOptions />)],
  ['assets/home.css', `${css}\n`],
  ['assets/carlito-latin-400-normal.woff2', readFileSync(file('node_modules/@fontsource/carlito/files/carlito-latin-400-normal.woff2'))],
  ['assets/carlito-latin-700-normal.woff2', readFileSync(file('node_modules/@fontsource/carlito/files/carlito-latin-700-normal.woff2'))],
  ['assets/carlito-OFL.txt', readFileSync(file('node_modules/@fontsource/carlito/LICENSE'), 'utf8').replaceAll('\r\n', '\n')],
]);
for (const project of projects.filter(item => item.authored)) {
  const name = `projetos/${project.slug}/index.html`;
  const description = project.summary.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const page = document(name)
    .replace(/((?:name="(?:description|twitter:description)"|property="og:description") content=")[^"]*(")/g, (_, prefix, suffix) => prefix + description + suffix)
    .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, body, close) => {
      const schema = JSON.parse(body);
      schema.description = project.summary;
      return open + JSON.stringify(schema) + close;
    });
  outputs.set(name, updateBlock(page, 'authored-case', <AuthoredCase project={project} />));
}
const innerPages = [
  'projetos/index.html', 'sobre/index.html', 'expertise/index.html', 'innovation-lab/index.html', 'contato/index.html',
  ...projects.filter(item => item.published).map(item => `projetos/${item.slug}/index.html`),
  ...products.map(item => `innovation-lab/${item.slug}/index.html`),
];
for (const name of innerPages) outputs.set(name, updatePageChrome(outputs.get(name) ?? document(name), name));
for (const name of ['inter', 'inter-tight']) {
  const dependencies = `node_modules/@fontsource-variable/${name}/`;
  outputs.set(`assets/${name}-latin.woff2`, readFileSync(file(`${dependencies}files/${name}-latin-wght-normal.woff2`)));
  outputs.set(`assets/${name}-OFL.txt`, readFileSync(file(dependencies + 'LICENSE'), 'utf8').replaceAll('\r\n', '\n'));
}
const versionedAssets = ['app.js', brandIcon, 'assets/home.css', 'assets/tokens.css', 'assets/editorial.css', 'assets/portfolio.css', 'assets/portfolio-inner.css'];
const version = createHash('sha256');
for (const name of versionedAssets) {
  const content = outputs.get(name) ?? readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n');
  version.update(content);
}
const revision = version.digest('hex').slice(0, 12);
const publicAsset = /(href|src)="([^"?#]*(?:\/app\.js|\/assets\/(?:cronos-icone\.png|(?:home|tokens|editorial|portfolio|portfolio-inner)\.css)))(?:\?v=[a-f\d]+)?"/g;
for (const [name, content] of outputs) {
  const target = file(name);
  const emitted = name.endsWith('.html')
    ? content.replace(publicAsset, (_, attribute, url) => `${attribute}="${url}?v=${revision}"`)
    : content;
  if (process.argv.includes('--check')) {
    const found = Buffer.isBuffer(emitted) ? readFileSync(target) : readFileSync(target, 'utf8').replaceAll('\r\n', '\n');
    if (Buffer.isBuffer(emitted) ? !emitted.equals(found) : emitted !== found) {
      throw new Error(`${name} desatualizado. Execute npm run build.`);
    }
  } else {
    writeFileSync(target, emitted);
  }
}
