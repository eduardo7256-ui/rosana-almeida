/* =====================================================================
   Rosana Almeida — Servidor Node.js + Express
   Compatível com Hostinger Node.js (Phusion Passenger), VPS, Render e local.
   Entry point: index.js
   ===================================================================== */

'use strict';

var express = require('express');
var path = require('path');
var fs = require('fs');

var app = express();
var ROOT = __dirname;
var DATA_DIR = path.join(ROOT, 'data');
var BOOKINGS_FILE = path.join(DATA_DIR, 'agendamentos.json');
var WA_NUMBER = '553388308711';

var SERVICES = [
  {
    id: 'social',
    title: 'Maquiagem e Penteados para Eventos',
    meta: 'Formaturas, festas, eventos e ensaios · Pele iluminada, resistente e penteados',
    tag: 'Mais procurado',
    duration: '1h a 1h20 · Estúdio Esplanadinha, Governador Valadares/MG',
    note: 'Pele preparada com alta durabilidade, acabamento natural sofisticado e cílios inclusos.'
  },
  {
    id: 'penteados',
    title: 'Penteados para Eventos',
    meta: 'Presos elegantes, semipresos, ondas polidas e produções sob medida',
    tag: 'Eventos & Festas',
    duration: '1h · Estúdio Esplanadinha, Governador Valadares/MG',
    note: 'Penteados modernos com alta fixação e acabamento leve para durar toda a celebração.'
  },
  {
    id: 'combo-make-penteado',
    title: 'Combo Maquiagem + Penteado',
    meta: 'Produção completa de maquiagem e penteado para o seu evento',
    tag: 'Produção completa',
    duration: '2h · Estúdio Esplanadinha, Governador Valadares/MG',
    note: 'Harmonia total entre pele, olhar e cabelo para você chegar pronta ao evento.'
  },
  {
    id: 'sobrancelhas',
    title: 'Design de Sobrancelhas Personalizado (Visagismo)',
    meta: 'Mapeamento facial sob medida, limpeza e alinhamento natural',
    tag: 'Estúdio · GV/MG',
    duration: '40 a 50 min · Av. Prof. Sinval Silva, 214/102',
    note: 'Desenho respeitando a arquitetura do seu rosto e o crescimento natural dos fios.'
  },
  {
    id: 'henna',
    title: 'Design de Sobrancelhas com Henna ou Tintura Natural',
    meta: 'Visagismo + preenchimento suave com efeito degradê natural',
    tag: 'Efeito definido',
    duration: '50 min a 1h · Estúdio Esplanadinha',
    note: 'Tom personalizado para harmonizar com pele e cabelos, sem aspecto marcado.'
  },
  {
    id: 'combo',
    title: 'Combo Maquiagem Social + Design de Sobrancelhas',
    meta: 'Preparação completa do olhar e da pele para o seu evento',
    tag: 'Experiência completa',
    duration: '1h45 · Estúdio Esplanadinha',
    note: 'Harmonia total entre o desenho das sobrancelhas e a maquiagem do evento.'
  },
  {
    id: 'cursos',
    title: 'Aula de Automaquiagem VIP',
    meta: 'Atendimento individual prático com curadoria da sua nécessaire',
    tag: 'Individual · VIP',
    duration: '2h30 a 3h · Estúdio Esplanadinha',
    note: 'Aprenda a valorizar seus próprios traços com técnicas reais para o dia a dia e festas.'
  }
];

app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '256kb' }));

// Cabeçalhos básicos de segurança e SEO
app.use(function (req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

function getBaseUrl(req) {
  var proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  var host = req.headers['x-forwarded-host'] || req.get('host') || 'localhost:3000';
  return String(proto).split(',')[0].trim() + '://' + String(host).split(',')[0].trim();
}

function findService(id) {
  for (var i = 0; i < SERVICES.length; i++) {
    if (SERVICES[i].id === id) return SERVICES[i];
  }
  return SERVICES[0];
}

function saveBooking(record) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    var list = [];
    if (fs.existsSync(BOOKINGS_FILE)) {
      try {
        list = JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf8'));
        if (!Array.isArray(list)) list = [];
      } catch (e) {
        list = [];
      }
    }
    list.push(record);
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (err) {
    console.warn('[agendamento] Nao foi possivel salvar log local:', err.message);
  }
}

// ── API Endpoints Node.js ────────────────────────────────────────────────
app.get('/api/health', function (req, res) {
  res.json({
    status: 'ok',
    service: 'rosana-almeida-site',
    runtime: 'node.js',
    node: process.version,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/servicos', function (req, res) {
  res.json({
    ok: true,
    studio: {
      nome: 'Rosana Almeida · Maquiadora e Designer de Sobrancelhas',
      endereco: 'Av. Professor Sinval Silva, 214/102 — Esplanadinha, Governador Valadares/MG',
      whatsapp: '(33) 8830-8711',
      whatsapp_url: 'https://wa.me/' + WA_NUMBER,
      instagram: 'https://www.instagram.com/rosanalmeidapb/'
    },
    servicos: SERVICES
  });
});

app.post('/api/agendamento', function (req, res) {
  var body = req.body || {};
  var nome = String(body.nome || '').trim();
  var whatsapp = String(body.whatsapp || '').trim();
  var serviceId = String(body.service || 'social').trim();
  var dataRaw = String(body.data || '').trim();
  var periodo = String(body.periodo || 'A combinar').trim();
  var local = String(body.local || 'No estúdio — Av. Prof. Sinval Silva, 214/102 (Esplanadinha)').trim();
  var obs = String(body.obs || '').trim();

  if (!nome || !whatsapp) {
    return res.status(400).json({
      ok: false,
      error: 'Informe seu nome e WhatsApp para solicitar o agendamento.'
    });
  }

  var sv = findService(serviceId);
  var dataFmt = /^\d{4}-\d{2}-\d{2}$/.test(dataRaw)
    ? dataRaw.split('-').reverse().join('/')
    : (dataRaw || 'A combinar');

  var linhas = [
    'Olá, Rosana! Gostaria de agendar um atendimento:',
    '• *Serviço:* ' + sv.title,
    '• *Nome:* ' + nome,
    '• *WhatsApp:* ' + whatsapp,
    '• *Data desejada:* ' + dataFmt,
    '• *Período:* ' + periodo,
    '• *Local:* ' + local
  ];
  if (obs) {
    linhas.push('• *Observações:* ' + obs);
  }
  var mensagem = linhas.join('\n');
  var whatsappUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(mensagem);

  var registro = {
    id: 'ag_' + Date.now(),
    criado_em: new Date().toISOString(),
    servico_id: sv.id,
    servico_titulo: sv.title,
    nome: nome,
    whatsapp: whatsapp,
    data: dataFmt,
    periodo: periodo,
    local: local,
    obs: obs
  };
  saveBooking(registro);

  return res.json({
    ok: true,
    id: registro.id,
    resumo: sv.title + ' · Data: ' + dataFmt + ' (' + periodo + ') · ' + local,
    mensagem: mensagem,
    whatsapp_url: whatsappUrl
  });
});

// ── SEO Dinâmico (robots.txt e sitemap.xml adaptados ao domínio real) ────
app.get('/robots.txt', function (req, res) {
  var baseUrl = getBaseUrl(req);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.type('text/plain').send(
    'User-agent: *\nAllow: /\n\nSitemap: ' + baseUrl + '/sitemap.xml\n'
  );
});

app.get('/sitemap.xml', function (req, res) {
  var baseUrl = getBaseUrl(req);
  var today = new Date().toISOString().slice(0, 10);
  var urls = [
    { loc: baseUrl + '/', freq: 'weekly', prio: '1.0' },
    { loc: baseUrl + '/agendamento', freq: 'weekly', prio: '0.95' },
    { loc: baseUrl + '/servicos', freq: 'monthly', prio: '0.90' },
    { loc: baseUrl + '/sobre', freq: 'monthly', prio: '0.80' }
  ];
  var xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map(function (u) {
      return '  <url>\n'
        + '    <loc>' + u.loc + '</loc>\n'
        + '    <lastmod>' + today + '</lastmod>\n'
        + '    <changefreq>' + u.freq + '</changefreq>\n'
        + '    <priority>' + u.prio + '</priority>\n'
        + '  </url>';
    }).join('\n')
    + '\n</urlset>\n';
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.type('application/xml').send(xml);
});

// ── Assets Estáticos ─────────────────────────────────────────────────────
app.use('/assets', express.static(path.join(ROOT, 'assets'), {
  maxAge: '7d',
  etag: true
}));

['/favicon.svg', '/favicon.ico', '/favicon-32x32.png', '/apple-touch-icon.png'].forEach(function (favRoute) {
  app.get(favRoute, function (req, res) {
    res.setHeader('Cache-Control', 'public, max-age=604800');
    res.sendFile(path.join(ROOT, favRoute.slice(1)));
  });
});

// ── Rotas Limpas + Compatibilidade .html ─────────────────────────────────
function sendPage(fileName) {
  return function (req, res) {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(ROOT, fileName));
  };
}

app.get(['/', '/index.html'], sendPage('index.html'));
app.get(['/agendamento', '/agendamento.html'], sendPage('agendamento.html'));
app.get(['/servicos', '/servicos.html'], sendPage('servicos.html'));
app.get(['/noivas', '/noivas.html'], function (req, res) {
  res.redirect(301, '/servicos');
});
app.get(['/sobre', '/sobre.html'], sendPage('sobre.html'));

// Fallback 404 amigável
app.use(function (req, res) {
  res.status(404).sendFile(path.join(ROOT, 'index.html'));
});

var PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', function () {
  console.log('Rosana Almeida (Node.js) rodando na porta ' + PORT);
});

