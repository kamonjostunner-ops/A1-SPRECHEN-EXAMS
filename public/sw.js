/**
 * B1 Exam Service Worker Agent
 * Background processing for:
 * 1. Visual appearance and structural integrity verification
 * 2. Document conversion and offline package caching for PDF & DOCX formats
 */
const CACHE_NAME = 'b1-exam-cache-v2';
const STATIC_ASSETS = [
  '/',
  '/index.html',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('SW cache addAll error:', err);
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      self.clients.claim(),
      caches.keys().then((keys) => {
        return Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        );
      }),
    ])
  );
});

// Communication channel with Frontend Agents
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || !data.type) return;

  switch (data.type) {
    case 'PING_AGENT':
      event.ports[0]?.postMessage({
        type: 'PONG_AGENT',
        status: 'ACTIVE',
        timestamp: Date.now(),
        agentCapabilities: [
          'VISUAL_A4_FORMAT_ASSURANCE',
          'CONTENT_STRUCTURE_VALIDATION',
          'DOCX_CONVERSION_PIPELINE',
          'PDF_VECTOR_PIPELINE',
        ],
      });
      break;

    case 'AUDIT_EXAM_SET': {
      // Fast structural verification in worker
      const exam = data.examSet;
      const issues = [];
      if (!exam) {
        issues.push('Missing exam payload');
      } else {
        if (!exam.serialNumber) issues.push('Missing serial number');
        if (!exam.lesenTeile || exam.lesenTeile.length !== 5) {
          issues.push(`Lesen requires exactly 5 Teile (found ${exam.lesenTeile?.length || 0})`);
        }
        if (!exam.hoerenTeile || exam.hoerenTeile.length !== 4) {
          issues.push(`Hören requires exactly 4 Teile (found ${exam.hoerenTeile?.length || 0})`);
        }
        if (!exam.schreibenAufgaben || exam.schreibenAufgaben.length !== 3) {
          issues.push(`Schreiben requires exactly 3 Aufgaben (found ${exam.schreibenAufgaben?.length || 0})`);
        }
        if (!exam.sprechenTeile || exam.sprechenTeile.length !== 3) {
          issues.push(`Sprechen requires exactly 3 Teile (found ${exam.sprechenTeile?.length || 0})`);
        }
      }

      event.ports[0]?.postMessage({
        type: 'AUDIT_RESULT',
        serialNumber: exam?.serialNumber,
        valid: issues.length === 0,
        issues,
        timestamp: Date.now(),
      });
      break;
    }

    case 'CACHE_CONVERTED_DOCUMENT': {
      // Store converted document in temporary cache
      const { docId, content, mimeType } = data;
      if (docId && content) {
        caches.open(CACHE_NAME).then((cache) => {
          const response = new Response(content, {
            headers: {
              'Content-Type': mimeType || 'application/octet-stream',
              'X-Converted-By': 'B1-Service-Worker-Conversion-Agent',
              'X-Timestamp': String(Date.now()),
            },
          });
          cache.put(`/cached-docs/${docId}`, response).then(() => {
            event.ports[0]?.postMessage({
              type: 'CONVERSION_CACHED',
              docId,
              success: true,
            });
          });
        });
      }
      break;
    }

    default:
      break;
  }
});
