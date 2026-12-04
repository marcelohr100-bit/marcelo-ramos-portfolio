import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root=process.cwd(); const read=f=>fs.readFileSync(path.join(root,f),'utf8'); const exists=f=>fs.existsSync(path.join(root,f));
const checks=[]; function check(name,cond){checks.push({name,ok:Boolean(cond)});if(!cond) throw new Error(`Falha: ${name}`)}
const index=read('index.html'), app=read('app.js'), projects=read('projetos/index.html'), about=read('sobre/index.html'), expertise=read('expertise/index.html'), contact=read('contato/index.html'), dataSource=read('data.js'), robots=read('robots.txt'), sitemap=read('sitemap.xml');
const sandbox={window:{}};vm.createContext(sandbox);vm.runInContext(dataSource,sandbox);const data=sandbox.window.PORTFOLIO_DATA;
check('Branding antigo ausente da Home',!index.includes('Product & Project Studio'));
const hero=index.match(/<section[^>]*aria-labelledby="home-title"[^>]*>.*?<\/section>/s)?.[0]??'';
check('Hero aberto a diferentes funções',hero.includes(`>${data.site.role}</h1>`)&&!hero.includes(`>${data.site.owner}<`)&&!index.includes('"jobTitle"'));
check('Mensagem de liderança preservada',hero.includes('Lidero, mentoro e capacito gerentes de projetos, além de transformar prioridades do portfólio em entregas previsíveis, com melhoria contínua e resultados mensuráveis.'));
check('Título editorial de projetos estático na Home',index.includes('Projetos em destaque'));
check('Home renderizada com Material UI',index.includes('MuiAppBar-root')&&index.includes('MuiButton-root')&&index.includes('/assets/home.css')&&exists('assets/home.css'));
check('Home serve o retrato original',index.includes('src="/marcelo-ramos-portfolio/assets/profile.png"'));
check('URL pública da Home preservada',index.includes('rel="canonical" href="https://marcelohr100-bit.github.io/marcelo-ramos-portfolio/"'));
check('Título editorial antigo ausente da Home',!index.includes('Prova profissional vem antes da vitrine de produtos.'));
check('Sem workaround de título no app.js',!app.includes('Prova profissional vem antes da vitrine de produtos.')&&!app.includes('Projetos que conectam governança, negócio e tecnologia.'));
check('Liderança atual contextualizada',index.includes('Atualmente lidero a célula de CRM, acompanhando outros gerentes de projeto e a governança do portfólio'));
check('Título editorial da página Projetos',projects.includes('Capacidade demonstrada em diferentes contextos de delivery.'));
check('Projetos sem linguagem interna',!/(placeholders|estrutura está preparada|conteúdo verificável|implementação futura|conteúdo fictício|validação interna)/i.test(projects));
for(const name of ['CapacityOne','Cronos Obsidian','Integração ERP–CRM','FluentWay English']) check(`Destaque na Home: ${name}`,index.includes(name));
for(const name of ['CapacityOne','Cronos Obsidian','Integração ERP–CRM','FluentWay English','Work Intelligence Hub']) check(`Case na página Projetos: ${name}`,projects.includes(name));
check('SmartMenu removido da Home',!index.includes('SmartMenu'));
check('SmartMenu removido da página Projetos',!projects.includes('SmartMenu'));
check('SmartMenu removido dos dados',!data.projects.some(x=>x.slug==='smartmenu-ai'));
check('SmartMenu removido do sitemap',!sitemap.includes('/projetos/smartmenu-ai/'));
check('SmartMenu sem página pública',!exists('projetos/smartmenu-ai/index.html'));
check('Título editorial da página Sobre',about.includes('Gestão, governança e delivery como eixo central.'));
check('Nota pública de PMP ausente',!about.includes('Nenhuma certificação PMP'));
check('Nota pública de EC-Council ausente',!about.includes('EC-Council'));
check('Ethical Hacking mantém Udemy visível',about.includes('Certified Ethical Hacking</strong><span>Udemy · ago. 2017'));
check('CTA projetos antes da seção Innovation Lab',index.includes('>Ver cases</a>')&&index.includes('id="innovation-lab"')&&index.indexOf('>Ver cases</a>')<index.indexOf('id="innovation-lab"'));
check('Três destaques profissionais',data.professionalHighlights.length===3);
check('Governança CRM é o primeiro destaque',data.professionalHighlights[0]?.id==='governanca-implantacao-crm');
for(const item of data.professionalHighlights) {
  check(`Destaque profissional: ${item.title}`,index.includes(`href="/marcelo-ramos-portfolio/projetos/#${item.id}"`)&&projects.includes(`id="${item.id}"`));
}
for(const item of ['Project Management','PMO & Portfolio','Project Governance','Agile & Scrum','PMBOK & Hybrid Delivery','Stakeholder Management','Risk, Scope & Budget','Team Leadership','Digital Transformation']) check(`Core expertise: ${item}`,data.coreExpertise.some(x=>x.title===item));
for(const item of ['PMO, portfólio e governança','Especialista em metodologias ágeis','Metodologias híbridas e Waterfall','Transformação de metodologia','Microsoft Dynamics 365 CRM','Jira e gestão de entregas']) check(`Área de atuação: ${item}`,index.includes(item)&&expertise.includes(item));
const authored=data.projects.filter(item=>item.authored);
check('Três produtos autorais no destaque',authored.map(item=>item.slug).join('|')==='capacityone|cronos-obsidian|fluentway'&&index.includes('id="projetos-autorais"')&&projects.includes('id="projetos-autorais"'));
for(const item of authored) {
  const casePage=read(`projetos/${item.slug}/index.html`);
  check(`Autoria e descrição: ${item.name}`,casePage.includes(item.role)&&casePage.includes(item.summary)&&index.includes(item.summary)&&projects.includes(item.summary));
  const preview=`assets/portfolio/${item.slug}.jpg`;
  check(`Prévia autoral: ${item.name}`,exists(preview)&&[index,projects,casePage].every(page=>page.includes(`${preview}" alt="`)&&page.includes('<figcaption>')));
}
for(const f of ['projetos/index.html','projetos/capacityone/index.html','projetos/cronos-obsidian/index.html','projetos/integracao-erp-crm/index.html','projetos/fluentway/index.html','projetos/work-intelligence-hub/index.html','expertise/index.html','sobre/index.html','innovation-lab/index.html','contato/index.html','sitemap.xml','robots.txt','assets/og-cover.png']) check(`Arquivo: ${f}`,exists(f));
const strategic=['index.html','projetos/index.html','expertise/index.html','sobre/index.html','innovation-lab/index.html','projetos/capacityone/index.html','projetos/cronos-obsidian/index.html','projetos/integracao-erp-crm/index.html','projetos/fluentway/index.html','projetos/work-intelligence-hub/index.html'];
for(const f of strategic){const h=read(f);check(`${f}: sem hash routing`,!h.includes('href="#/'));check(`${f}: title`,/<title>[^<]+<\/title>/.test(h));check(`${f}: description`,h.includes('name="description"'));check(`${f}: canonical`,h.includes('rel="canonical"'));check(`${f}: Open Graph`,h.includes('property="og:title"')&&h.includes('property="og:image"'));check(`${f}: Twitter`,h.includes('name="twitter:card"'));check(`${f}: JSON-LD`,h.includes('application/ld+json'));}
check('Seis produtos preservados',data.products.length===6);check('90 Second Shield fora do destaque',data.products.find(x=>x.slug==='90-second-shield')?.homeFeatured===false);
for(const p of data.products){check(`${p.name}: página`,exists(`innovation-lab/${p.slug}/index.html`));check(`${p.name}: Gumroad`,p.purchaseLinks.some(x=>x.platform==='Gumroad'&&x.url.startsWith('https://marceloramos3.gumroad.com/')));check(`${p.name}: Payhip`,p.purchaseLinks.some(x=>x.platform==='Payhip'&&x.url.startsWith('https://payhip.com/b/')))}
check('Cinco cases publicados',data.projects.filter(x=>x.published).length===5);for(const p of data.projects)check(`${p.name}: case`,exists(`projetos/${p.slug}/index.html`));
check('Ordem dos cases',data.projects.map(x=>x.slug).join('|')==='capacityone|cronos-obsidian|integracao-erp-crm|fluentway|work-intelligence-hub');
check('Repositórios privados não expostos',!/(github\.com\/marcelohr100-bit\/(fluentway|Work-Inteligence-Hub|capacityone|cronos-obsidian))/i.test([index,projects,dataSource,...data.projects.map(p=>read(`projetos/${p.slug}/index.html`))].join('\n')));
check('Estrutura de 4–6 categorias de case',data.caseFramework.length===6);
check('16 credenciais alinhadas ao LinkedIn',data.profile.certifications.length===16&&about.includes('16 credenciais listadas no LinkedIn'));
const pmiNames=['Project Management Professional (PMP)® — fundamentos','M.O.R.E. Essentials course','Cognitive Project Management in AI (CPMAI)™','PMI® Essentials: Seven AI Project Patterns','PMI KICKOFF — Predictive','Fundamentos do Gerenciamento de Projetos Predictive'];
for(const name of pmiNames){const credential=data.profile.certifications.find(x=>x.name===name);check(`PMI: ${name}`,credential?.issuer==='Project Management Institute'&&Boolean(credential?.issued)&&Boolean(credential?.kind));check(`PMI público: ${name}`,about.includes(name));}
check('Títulos limpos e cursos introdutórios identificados',!about.includes('Free Introduction')&&pmiNames.filter(x=>/PMP|CPMAI/.test(x)).every(name=>data.profile.certifications.find(x=>x.name===name)?.kind.startsWith('Curso introdutório')));
check('Curso adicional em formação complementar',data.profile.supplementalCourses.some(x=>x.name==='Practical Application of Generative AI for Project Managers')&&about.includes('Formação complementar'));
check('Resumo de 16 credenciais na Home',index.includes('Ver 16 credenciais profissionais'));
check('Curso introdutório não atribui certificação PMP',!/(PMP certified|certificado PMP|certificação PMP|PMP credential)/i.test([index,about].join('\n')));
check('Ethical Hacking com Udemy',data.profile.certifications.some(x=>x.name==='Certified Ethical Hacking'&&x.issuer==='Udemy'));
check('6 recomendações registradas',data.profile.recommendationCount===6&&about.includes('6 recomendações recebidas')&&index.includes('Ver 6 recomendações no LinkedIn'));check('Sínteses preservadas',data.profile.recommendations.length===3&&data.profile.recommendations.every(x=>about.includes(x.author)));
check('LinkedIn presente',index.includes(data.site.linkedin));
check('Contato direto via WhatsApp',/^https:\/\/wa\.me\/55\d{11}$/.test(data.site.whatsapp)&&[index,contact].every(page=>page.includes(`href="${data.site.whatsapp}"`)));
check('Formulário com três campos obrigatórios',index.includes('/contato/#fale-comigo')&&contact.includes('id="fale-comigo"')&&['name','email','message'].every(field=>new RegExp(`<(?:input|textarea)(?=[^>]*name="${field}")(?=[^>]*required="")[^>]*>`).test(contact)));
check('Formulário ativado somente com destino válido',data.site.contactForm
  ? /^https:\/\/formsubmit\.co\/[\da-f]+$/i.test(data.site.contactForm)&&contact.includes(`action="${data.site.contactForm}"`)&&!contact.includes('<fieldset disabled=""')
  : contact.includes('<fieldset disabled=""')&&!contact.includes('action="https://formsubmit.co/'));
check('Calibri como fonte preferencial',/^@import.*type\.css/m.test(read('styles.css'))&&read('styles.css').includes('font-family: Calibri, Carlito')&&read('assets/home.css').includes('Calibri,Carlito')&&exists('assets/carlito-latin-400-normal.woff2'));
check('Sitemap sem QA',!sitemap.match(/QA_|qa\./i));check('Sitemap inclui cases atuais',['/projetos/capacityone/','/projetos/cronos-obsidian/','/projetos/integracao-erp-crm/','/projetos/fluentway/','/projetos/work-intelligence-hub/'].every(x=>sitemap.includes(x)));check('Sitemap inclui páginas estratégicas',['/projetos/','/sobre/','/expertise/','/innovation-lab/'].every(x=>sitemap.includes(x)));check('Robots aponta sitemap',robots.includes('Sitemap:'));
check('Foto preservada',exists('assets/profile.png'));check('OG 1200x630 existe',fs.statSync('assets/og-cover.png').size>10000);
check('Contato autorizado somente no link do WhatsApp',![index,about,contact,dataSource].join('\n').replaceAll(data.site.whatsapp,'').includes(data.site.whatsapp.split('/').at(-1)));
check('Sem dados pessoais sensíveis fora do WhatsApp',!/(99236-4334|pmo\.marcelo\.ramos@gmail\.com|Maria de Jesus)/i.test([index,about,contact,dataSource].join('\n')));
check('Viewport permite zoom',index.includes('viewport-fit=cover')&&!index.includes('user-scalable=no')&&!index.includes('maximum-scale=1'));
check('Skip link',index.includes('id="skip-link"'));check('Main focável',index.includes('id="main" tabindex="-1"'));
console.log(`QA aprovado: ${checks.length} verificações; 0 falhas.`);
