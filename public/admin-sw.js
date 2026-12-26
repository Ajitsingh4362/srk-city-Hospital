// Service worker of the admin panel. It only shows the "new appointment" and
// day summary notifications (sent by whatsapp-notifier/push.js), also while the panel is
// closed. It stores nothing and doesn't touch the panel's own requests.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

const panels = async () => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
  .filter((c) => new URL(c.url).pathname.startsWith('/admin'))

// Asks an open panel to play the hospital's own tune. True if it is playing.
function ring(client, data) {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel()
    port1.onmessage = (e) => resolve(e.data === true)
    setTimeout(() => resolve(false), 1200)
    client.postMessage({ type: 'alert', data }, [port2])
  })
}

self.addEventListener('push', (e) => {
  let data = {}
  try { data = e.data.json() } catch { /* shown as a general notice below */ }
  e.waitUntil((async () => {
    if (data.type === 'summary') {
      return self.registration.showNotification('Today at the hospital', {
        body: data.text, icon: '/images/alert-icon.png', badge: '/images/alert-badge.png', tag: data.id, renotify: true,
        timestamp: Date.parse(data.at), data: { url: '/admin/analytics?p=today' },
      })
    }
    const open = await panels()
    const rang = await Promise.all(open.map((c) => ring(c, data)))
    // The phone's own sound is left out only when the tune is playing on the screen in use
    const silent = open.some((c, i) => rang[i] && c.visibilityState === 'visible')

    const test = data.type === 'test'
    const day = data.date && new Date(`${data.date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    await self.registration.showNotification(test ? 'Test alert' : 'New appointment', {
      body: test ? 'Appointment alerts are working on this device.'
        : [data.name, data.service, [day, data.time].filter(Boolean).join(', ')].filter(Boolean).join('\n') || 'Open the admin panel to see it.',
      icon: '/images/alert-icon.png',
      badge: '/images/alert-badge.png',
      tag: `alert-${data.id || 'new'}`,
      timestamp: data.at ? Date.parse(data.at) : Date.now(),
      requireInteraction: !test,
      data: { url: test ? '/admin/alerts' : '/admin/appointments' },
      ...(silent ? { silent: true } : { renotify: true, vibrate: [400, 150, 400, 150, 800] }),
    })
  })())
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const url = e.notification.data?.url || '/admin/appointments'
  e.waitUntil((async () => {
    const [open] = await panels()
    if (!open) return self.clients.openWindow(url)
    await open.focus().catch(() => {})
    open.postMessage({ type: 'open', url })
  })())
})
