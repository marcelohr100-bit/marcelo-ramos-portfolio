import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import {
  AppBar, Box, Button, Card, CardContent, Container, CssBaseline, Divider,
  GlobalStyles, Grid, Link, Stack, Toolbar, Typography,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ArrowForward from '@mui/icons-material/ArrowForward';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import Menu from '@mui/icons-material/Menu';
import WhatsApp from '@mui/icons-material/WhatsApp';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import AutorenewOutlined from '@mui/icons-material/AutorenewOutlined';
import ChecklistOutlined from '@mui/icons-material/ChecklistOutlined';
import ForumOutlined from '@mui/icons-material/ForumOutlined';
import HubOutlined from '@mui/icons-material/HubOutlined';
import InsightsOutlined from '@mui/icons-material/InsightsOutlined';
import TimelineOutlined from '@mui/icons-material/TimelineOutlined';
import WorkspacePremiumOutlined from '@mui/icons-material/WorkspacePremiumOutlined';

const file = name => new URL(`../${name}`, import.meta.url);
const sandbox = { window: {} };
runInNewContext(readFileSync(file('data.js'), 'utf8'), sandbox);
const { site, practiceAreas, projects, professionalHighlights, method, products, profile } = sandbox.window.PORTFOLIO_DATA;
const path = route => `${site.basePath.replace(/\/$/, '')}/${route}`;
const projectsPage = path('projetos/');
const trajectory = path('sobre/');
const innovationLab = path('innovation-lab/');
const contactPage = path('contato/#fale-comigo');
const external = { target: '_blank', rel: 'noopener noreferrer' };

const charcoal = '#191b1e';
const paper = '#fafafa';
const ink = '#202226';
const mutedSurface = '#f0f1f2';
const accents = ['#f25022', '#7fba00', '#00a4ef', '#ffb900'];
const projectViews = {
  capacityone: { alt: 'Painel demonstrativo da capacidade da equipe no CapacityOne', caption: 'Demonstração de planejamento de capacidade' },
  'cronos-obsidian': { alt: 'Protótipo do Perfil Profissional Vivo com competências, metas e planos de desenvolvimento', caption: 'Protótipo do Perfil Profissional Vivo' },
  fluentway: { alt: 'Protótipo de uma aula de inglês com vídeo, vocabulário e prática no FluentWay', caption: 'Protótipo da experiência de aula' },
};
const practiceIcons = [AccountTreeOutlined, AutorenewOutlined, TimelineOutlined, InsightsOutlined, HubOutlined, ChecklistOutlined];
const theme = createTheme({
  palette: {
    primary: { main: '#303236' },
    background: { default: paper, paper: '#ffffff' },
    text: { primary: ink, secondary: '#54575e' },
    divider: '#d2d4d8',
  },
  typography: {
    fontFamily: 'Calibri, Carlito, "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 700, lineHeight: 1, letterSpacing: '-0.036em' },
    h2: { fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.025em' },
    h3: { fontWeight: 700, lineHeight: 1.16, letterSpacing: '-0.018em' },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, disableRipple: true } },
  },
});

function Frame({ children, sx }) {
  return (
    <Container disableGutters maxWidth={false} sx={{ maxWidth: 1600, px: 'clamp(16px, 4.45vw, 72px)', ...sx }}>
      {children}
    </Container>
  );
}

function Section({ children, id, tone = paper, sx }) {
  return (
    <Box component="section" id={id} sx={{ bgcolor: tone, py: { xs: 5, md: 8 }, ...sx }}>
      <Frame>{children}</Frame>
    </Box>
  );
}

function Heading({ children, action }) {
  return (
    <Stack direction="row" sx={{ alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Typography component="h2" variant="h2" sx={{ fontSize: 'clamp(1.8rem, 2.55vw, 2.6rem)' }}>
        {children}
      </Typography>
      {action}
    </Stack>
  );
}

function EditorialImage({ scene, sx }) {
  return <Box component="img" src={path(`assets/portfolio/${scene}.jpg`)} alt="" loading="lazy" className="editorial-image" sx={sx} />;
}

function ProjectPreview({ project }) {
  const view = projectViews[project.slug];
  if (!view) return null;
  return (
    <figure className="project-preview">
      <img src={path(`assets/portfolio/${project.slug}.jpg`)} alt={view.alt} loading="lazy" />
      <figcaption>{view.caption}</figcaption>
    </figure>
  );
}

function TextLink({ children, href, label, sx }) {
  return (
    <Link href={href} aria-label={label} underline="hover"
      sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, gap: 0.75, fontWeight: 700, textUnderlineOffset: 4, ...sx }}>
      {children}<ArrowForward fontSize="small" aria-hidden="true" />
    </Link>
  );
}

const headerLinks = [
  ['Projetos', projectsPage],
  ['Expertise', path('expertise/')],
  ['Trajetória', trajectory],
  ['Innovation Lab', innovationLab],
];

function Navigation({ mobile = false }) {
  return (
    <Stack component="nav" aria-label="Navegação principal" direction={mobile ? 'column' : 'row'}
      spacing={mobile ? 0.5 : 1.5} sx={{ alignItems: mobile ? 'stretch' : 'center' }}>
      {headerLinks.map(([label, href]) => (
        <Button key={href} href={href} color="inherit"
          sx={{ justifyContent: 'flex-start', px: 1.5, minHeight: 44, whiteSpace: 'nowrap', fontSize: { xs: '1rem', lg: '1.15rem' } }}>
          {label}
        </Button>
      ))}
      <Button variant="outlined" href={site.linkedin} {...external} endIcon={<ArrowOutward aria-hidden="true" />}
        sx={{ minHeight: 44, fontSize: { xs: '1rem', lg: '1.15rem' }, ml: { md: 1 } }}>
        LinkedIn
      </Button>
    </Stack>
  );
}

function Header() {
  return (
    <>
      <Button id="skip-link" variant="contained"
        sx={{ position: 'fixed', top: 12, left: 12, zIndex: 1200, transform: 'translateY(-200%)', '&:focus': { transform: 'none' } }}>
        Pular para o conteúdo
      </Button>
      <AppBar position="sticky" color="transparent" elevation={0}
        sx={{ bgcolor: 'background.default', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}>
        <Frame>
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76, lg: 80 }, justifyContent: 'space-between', gap: 2 }}>
            <Link href={path('')} color="inherit" underline="none" aria-label={`${site.owner} — página inicial`}
              sx={{ fontSize: 'clamp(1.25rem, 2vw, 1.95rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              {site.owner}
            </Link>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}><Navigation /></Box>
            <Box component="details" id="home-menu" sx={{ position: 'relative', display: { xs: 'block', md: 'none' } }}>
              <Box component="summary" role="button" aria-label="Menu" aria-controls="home-mobile-links" sx={{
                display: 'grid', placeItems: 'center', width: 44, height: 44, cursor: 'pointer',
                border: 1, borderColor: 'divider', borderRadius: 1, listStyle: 'none',
                '&::-webkit-details-marker': { display: 'none' },
                '&:hover': { bgcolor: '#e9eef5' },
              }}>
                <Menu aria-hidden="true" />
              </Box>
              <Box id="home-mobile-links" sx={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)', zIndex: 1, width: 'min(260px, calc(100vw - 32px))',
                p: 1, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 1, boxShadow: 2,
              }}>
                <Navigation mobile />
              </Box>
            </Box>
          </Toolbar>
        </Frame>
      </AppBar>
    </>
  );
}

function Hero() {
  return (
    <Box component="section" aria-labelledby="home-title" sx={{ color: '#fff', bgcolor: charcoal }}>
      <Frame sx={{
        display: 'grid', gridTemplateColumns: { md: 'minmax(0, 1.22fr) minmax(0, 1fr)' },
        alignItems: 'center', gap: { xs: 3.5, sm: 4, lg: 6 }, py: { xs: 4, md: 5.5 },
      }}>
        <Box sx={{ minWidth: 0, py: { md: 2 } }}>
          <Box aria-hidden="true" sx={{ display: 'flex', gap: 0.5, mb: { xs: 2, md: 3 } }}>
            {accents.map(color => <Box key={color} sx={{ width: 14, height: 3, bgcolor: color, borderRadius: 1 }} />)}
          </Box>
          <Typography id="home-title" component="h1" variant="h1"
            sx={{ maxWidth: '22ch', textWrap: 'balance', fontSize: { xs: 'clamp(2.25rem, 8.8vw, 3.3rem)', md: 'clamp(2.8rem, 4.85vw, 4.7rem)' } }}>
            {site.role}
          </Typography>
          <Typography sx={{ mt: { xs: 2, lg: 3 }, color: '#e1e2e5', maxWidth: '49ch', fontSize: 'clamp(1.12rem, 1.65vw, 1.45rem)', lineHeight: 1.46 }}>
            Lidero, mentoro e capacito gerentes de projetos, além de transformar prioridades do portfólio em entregas previsíveis, com melhoria contínua e resultados mensuráveis.
          </Typography>
          <Stack direction="row" sx={{
            alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1, sm: 2.5, lg: 4 }, mt: { xs: 2.5, lg: 4 },
          }}>
            <Button href={projectsPage} variant="contained" size="large"
              sx={{
                bgcolor: '#f3f4f5', color: charcoal, '&:hover': { bgcolor: '#dfe1e5' }, px: { xs: 2, md: 3 },
                minHeight: 48, fontSize: '1.1rem',
              }}>
              Ver cases
            </Button>
            <Button href={contactPage} variant="outlined" color="inherit"
              sx={{ px: { xs: 1.5, lg: 2.25 }, minHeight: 48, borderColor: '#8a8d93', fontSize: '1.1rem', '&:hover': { bgcolor: '#ffffff12' } }}>
              Fale comigo
            </Button>
          </Stack>
        </Box>
        <Box component="img" src={path('assets/profile.png')} alt="Marcelo Henrique Ramos em ambiente profissional"
          fetchPriority="high" sx={{
            width: '100%', maxWidth: { sm: 480 }, justifySelf: { sm: 'center', md: 'end' },
            aspectRatio: { xs: '4 / 3', md: '1' }, display: 'block',
            objectFit: 'cover', objectPosition: '50% 14%', borderRadius: 1.5,
          }} />
      </Frame>
    </Box>
  );
}

function Highlights() {
  const [primary, ...secondary] = professionalHighlights;
  const caseLink = item => `${projectsPage}#${item.id}`;
  return (
    <Section id="projetos-em-destaque" sx={{ pt: { xs: 3.5, md: 4.25 }, pb: { xs: 4.5, md: 6 } }}>
      <Heading action={<TextLink href={projectsPage} sx={{ fontSize: { lg: '1.2rem' } }}>Todos os cases</TextLink>}>Projetos em destaque</Heading>
      <Divider sx={{ mt: { xs: 1, md: 2 } }} />
      <Box sx={{
        display: 'grid', gridTemplateColumns: { md: 'minmax(0, 1.17fr) minmax(0, 1fr)' },
        gap: { xs: 1, md: 4, lg: 5 }, mt: { xs: 2.5, md: 4 },
      }}>
        <Box component="article" sx={{ pr: { md: 4 }, borderRight: { md: 1 }, borderColor: 'divider' }}>
          <Typography component="h3" variant="h3" sx={{ fontSize: 'clamp(1.58rem, 2.8vw, 2.65rem)' }}>{primary.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: 'clamp(1rem, 1.55vw, 1.5rem)' }}>{primary.summary}</Typography>
          <Box sx={{ mt: { xs: 0.5, md: 1.5 } }}>
            <TextLink href={caseLink(primary)} sx={{ fontSize: { lg: '1.2rem' } }}>Ver case de governança</TextLink>
          </Box>
        </Box>
        <Stack spacing={1}>
          <EditorialImage scene="governanca" sx={{ aspectRatio: '3 / 1' }} />
          <Stack divider={<Divider />}>
            {secondary.map(item => (
              <Link key={item.id} href={caseLink(item)} color="text.primary" underline="hover"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, minHeight: 54, py: 1, textUnderlineOffset: 4 }}>
                <Typography component="h3" variant="h3" sx={{ fontSize: 'clamp(1.15rem, 1.9vw, 1.65rem)' }}>{item.title}</Typography>
                <ArrowForward aria-hidden="true" sx={{ flexShrink: 0 }} />
              </Link>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Section>
  );
}

function PortfolioCard({ title, text, href, label, cover, icon: Icon }) {
  return (
    <Card component="article" variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {cover && <Box component="img" src={path(cover.image)} alt={cover.imageAlt} loading="lazy" sx={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }} />}
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flex: 1, alignItems: 'flex-start', p: { xs: 2, md: 3 } }}>
        {Icon && <Icon aria-hidden="true" sx={{ mb: 1.5, fontSize: 25 }} />}
        <Typography component="h3" variant="h3" sx={{ fontSize: '1.22rem' }}>{title}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: href ? 1 : 0, flex: 1 }}>{text}</Typography>
        {href && <TextLink href={href} label={label}>{label}</TextLink>}
      </CardContent>
    </Card>
  );
}

function SupportingSections() {
  return (
    <>
      <Section id="projetos-autorais" sx={{ borderTop: 1, borderColor: 'divider' }}>
        <Heading action={<TextLink href={`${projectsPage}#projetos-autorais`}>Explorar projetos autorais</TextLink>}>Projetos autorais</Heading>
        <Typography color="text.secondary" sx={{ mt: 1 }}>Produtos que idealizei e desenvolvi.</Typography>
        <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mt: 3 }}>
          {projects.filter(item => item.authored).map((item, index) => (
            <Grid key={item.slug} size={{ xs: 12, md: 4 }}>
              <Card component="article" variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderTop: `3px solid ${accents[index + 1]}` }}>
                <ProjectPreview project={item} />
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography component="h3" variant="h3" sx={{ fontSize: '1.55rem' }}>{item.name}</Typography>
                  <Typography color="text.secondary" sx={{ my: 1, fontSize: '1.07rem', flex: 1 }}>{item.summary}</Typography>
                  <TextLink href={path(`projetos/${item.slug}/`)}>Conhecer {item.name}</TextLink>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Section>
      <Section id="expertise" tone={mutedSurface}>
        <Heading action={<TextLink href={path('expertise/')}>Ver expertise</TextLink>}>Expertise</Heading>
        <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mt: 3 }}>
          {practiceAreas.map((item, index) => {
            const Icon = practiceIcons[index % practiceIcons.length];
            return (
              <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }} sx={{ borderTop: 1, borderColor: 'divider', pt: 2 }}>
                <Typography component="h3" variant="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.35rem' }}>
                  <Icon fontSize="small" aria-hidden="true" />{item.title}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>{item.text}</Typography>
              </Grid>
            );
          })}
        </Grid>
      </Section>
      <Section>
        <Heading action={<TextLink href={projectsPage}>Explorar projetos</TextLink>}>Outros projetos selecionados</Heading>
        <Grid container spacing={2} sx={{ mt: 3 }}>
          {projects.filter(item => item.published && !item.authored).map(item => (
            <Grid key={item.slug} size={{ xs: 12, sm: 6 }}>
              <PortfolioCard title={item.name} text={item.summary} href={path(`projetos/${item.slug}/`)} label={`Ver case: ${item.name}`}
                icon={item.slug === 'integracao-erp-crm' ? HubOutlined : InsightsOutlined} />
            </Grid>
          ))}
        </Grid>
      </Section>
      <Section tone={mutedSurface}>
        <Heading>Como conduzo projetos</Heading>
        <Box className="editorial-split" sx={{ mt: 3 }}>
          <EditorialImage scene="metodo" />
          <Stack spacing={1} divider={<Divider />}>
            {method.map(item => (
              <Box key={item.title} component="article" sx={{ py: 1 }}>
                <Typography component="h3" variant="h3" sx={{ fontSize: '1.3rem' }}>{item.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>{item.text}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Section>
      <Section>
        <Heading>Trajetória profissional</Heading>
        <Typography color="text.secondary" sx={{ mt: 2, maxWidth: '68ch' }}>
          Atualmente lidero a célula de CRM, acompanhando outros gerentes de projeto e a governança do portfólio,
          com foco em prioridades, riscos e previsibilidade das entregas.
        </Typography>
        <Stack direction="row" sx={{ flexWrap: 'wrap', mt: 1, columnGap: 2 }}>
          <TextLink href={trajectory}>Conhecer trajetória</TextLink>
          <TextLink href={path('sobre/#credenciais')}><WorkspacePremiumOutlined aria-hidden="true" fontSize="small" />Ver {profile.certifications.length} credenciais profissionais</TextLink>
          <TextLink href={path('sobre/#recomendacoes')}><ForumOutlined aria-hidden="true" fontSize="small" />Ver {profile.recommendationCount} recomendações no LinkedIn</TextLink>
        </Stack>
        <Divider sx={{ my: 3 }} />
        <Typography component="h3" variant="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '1.35rem' }}>
          <AccountTreeOutlined aria-hidden="true" fontSize="small" />Microsoft Dynamics 365, Azure e Power Platform
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, maxWidth: '68ch' }}>
          Ecossistema de atuação em projetos corporativos de ERP, CRM, automação e integrações, com foco em liderança e governança de entregas.
        </Typography>
        <TextLink href={path('expertise/')}>Ver ecossistemas e ferramentas</TextLink>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Microsoft, Dynamics 365, Azure e Power Platform são marcas da Microsoft Corporation. Este portfólio é independente.
        </Typography>
      </Section>
      <Section id="innovation-lab" tone={mutedSurface}>
        <Heading action={<TextLink href={innovationLab}>Abrir Innovation Lab</TextLink>}>Innovation Lab</Heading>
        <Typography color="text.secondary" sx={{ mt: 1 }}>Produtos digitais criados a partir de problemas reais.</Typography>
        <Grid container spacing={2} sx={{ mt: 3 }}>
          {products.filter(item => item.homeFeatured).map(item => (
            <Grid key={item.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <PortfolioCard title={item.name} text={item.summary} cover={item} href={path(`innovation-lab/${item.slug}/`)} label={`Ver solução: ${item.name}`} />
            </Grid>
          ))}
        </Grid>
      </Section>
      <Section>
        <Box className="editorial-split">
          <Box>
            <Heading>Fale comigo</Heading>
            <Typography color="text.secondary" sx={{ mt: 1, maxWidth: '45ch' }}>Quer conversar sobre um projeto ou trocar ideias sobre gestão de portfólio?</Typography>
            <TextLink href={contactPage}>Ir para o formulário</TextLink>
          </Box>
          <EditorialImage scene="contato" sx={{ aspectRatio: '2 / 1' }} />
        </Box>
      </Section>
    </>
  );
}

function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: charcoal, color: '#fff' }}>
      <Frame sx={{ py: { xs: 4, md: 5 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', gap: 2, alignItems: { sm: 'center' } }}>
          <Box>
            <Typography sx={{ fontSize: '1.3rem', fontWeight: 750 }}>{site.owner}</Typography>
            <Typography sx={{ color: '#d0d2d6' }}><span id="year" /> · {site.location}</Typography>
          </Box>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            <Button href={path('contato/')} color="inherit" sx={{ minHeight: 44 }}>Contato</Button>
            <Button href={site.whatsapp} color="inherit" startIcon={<WhatsApp aria-hidden="true" />} sx={{ minHeight: 44 }}>WhatsApp</Button>
            <Button href={site.linkedin} {...external} color="inherit" endIcon={<ArrowOutward aria-hidden="true" />} sx={{ minHeight: 44 }}>LinkedIn</Button>
          </Stack>
        </Stack>
      </Frame>
    </Box>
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
  return (
    <section className="section container contact-section" id="fale-comigo" aria-labelledby="contact-title">
      <div className="contact-layout">
        <div>
          <h2 id="contact-title">Fale comigo</h2>
          <p>Conte um pouco sobre o que você tem em mente.</p>
          <form className="contact-form" method="post" action={site.contactForm || undefined}>
            <fieldset disabled={!site.contactForm} aria-label="Dados da mensagem">
              <label htmlFor="contact-name">Nome</label>
              <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
              <label htmlFor="contact-email">E-mail</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
              <label htmlFor="contact-message">Mensagem</label>
              <textarea id="contact-message" name="message" rows={6} required maxLength={4000} />
              <input type="hidden" name="_subject" value="Novo contato pelo portfólio" />
              <div hidden><input name="_honey" tabIndex={-1} autoComplete="off" aria-label="Deixe este campo vazio" /></div>
              <button className="button button-primary" type="submit">Enviar mensagem</button>
            </fieldset>
            <p className="contact-note">{site.contactForm
              ? 'Seu nome, e-mail e mensagem serão encaminhados pelo FormSubmit para que eu possa responder.'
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
const styles = {
  'a:focus-visible, button:focus-visible, summary:focus-visible': { outline: '3px solid #5e98ff', outlineOffset: 4 },
  '#main:focus': { outline: 'none' },
};
const metadata = readFileSync(file('scripts/home-head.html'), 'utf8').trim().replaceAll('\r\n', '\n');
const markup = renderToStaticMarkup(
  <CacheProvider value={cache}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={styles} />
      <Header />
      <main id="main" tabIndex={-1}><Hero /><Highlights /><SupportingSections /></main>
      <Footer />
      <script src={path('app.js')} defer />
    </ThemeProvider>
  </CacheProvider>
);
const { html, css } = extractCritical(markup);
const document = name => readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n');
const render = component => renderToStaticMarkup(component).replaceAll('</article>', '</article>\n').replaceAll('</section>', '</section>\n');
function updateBlock(page, key, component) {
  const start = `<!-- ${key}:start -->`;
  const end = `<!-- ${key}:end -->`;
  const from = page.indexOf(start);
  const until = page.indexOf(end);
  if (from < 0 || until < from) throw new Error(`Marcadores ausentes ou inválidos: ${key}`);
  return page.slice(0, from + start.length) + '\n' + render(component) + page.slice(until);
}
const projectsDocument = updateBlock(document('projetos/index.html'), 'professional-highlights', <ProfessionalCases />);
const outputs = new Map([
  ['index.html', `<!doctype html>\n<html lang="pt-BR">\n<head>\n${metadata}\n</head>\n<body>\n${html.replace(/(<\/(?:header|section|main|footer)>)/g, '$1\n')}\n</body>\n</html>\n`],
  ['projetos/index.html', updateBlock(projectsDocument, 'project-catalog', <ProjectsCatalog />)],
  ['sobre/index.html', updateBlock(document('sobre/index.html'), 'about-proof', <AboutProof />)],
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
for (const [name, content] of outputs) {
  const target = file(name);
  if (process.argv.includes('--check')) {
    const found = Buffer.isBuffer(content) ? readFileSync(target) : readFileSync(target, 'utf8').replaceAll('\r\n', '\n');
    if (Buffer.isBuffer(content) ? !content.equals(found) : content !== found) {
      throw new Error(`${name} desatualizado. Execute npm run build.`);
    }
  } else {
    writeFileSync(target, content);
  }
}
