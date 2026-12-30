/* ===========================================================================
   Goodstuff-Work launch site — behaviors (vanilla JS, no dependencies)
   Nav state · mobile menu · scroll-spy · reveals · screenshot gallery ·
   swipe + lightbox · workspace hotspots · FAQ accordion · platform detection
=========================================================================== */
(() => {
  'use strict'

  const $ = (sel, ctx = document) => ctx.querySelector(sel)
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel))
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const pad = (n) => String(n).padStart(2, '0')

  /* ---------------------------------------------------------- nav state */
  const nav = $('.nav')
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  /* ------------------------------------------------------- mobile menu */
  const menuToggle = $('[data-menu-toggle]')
  const menuPanel = $('#nav-mobile')

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open)
    menuPanel.hidden = !open
    menuToggle.setAttribute('aria-expanded', String(open))
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  }

  menuToggle.addEventListener('click', () => setMenu(menuPanel.hidden))
  $$('[data-menu-link]').forEach((link) => link.addEventListener('click', () => setMenu(false)))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menuPanel.hidden) setMenu(false)
  })

  /* ---------------------------------------------- app documentation */
  const docsSheet = $('#docs')
  const docsFrame = $('[data-docs-frame]')
  const docsLinks = $$('[data-docs-open]')
  let docsOpener = null

  const setDocs = (open) => {
    if (!docsSheet) return
    const wasOpen = !docsSheet.hidden
    docsSheet.hidden = !open
    document.body.classList.toggle('docs-open', open)
    docsLinks.forEach((link) => {
      if (open) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
    })
    if (open) {
      $$('[data-spy][aria-current]').forEach((link) => link.removeAttribute('aria-current'))
      if (!docsFrame.getAttribute('src')) docsFrame.src = '/docs/app.html'
      const closeBtn = $('.docs-sheet__close', docsSheet)
      if (closeBtn && document.activeElement !== closeBtn) closeBtn.focus()
    } else if (wasOpen && docsOpener) {
      docsOpener.focus()
      docsOpener = null
    }
  }

  const closeDocs = () => {
    setDocs(false)
    if (location.hash === '#docs') {
      history.replaceState(null, '', location.pathname + location.search)
    }
  }

  docsLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      docsOpener = link
      setDocs(true)
      if (location.hash !== '#docs') history.pushState({ docs: true }, '', '#docs')
    })
  })

  $$('[data-docs-close]').forEach((el) => el.addEventListener('click', closeDocs))

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && docsSheet && !docsSheet.hidden) {
      e.preventDefault()
      closeDocs()
    }
  })

  window.addEventListener('hashchange', () => setDocs(location.hash === '#docs'))
  if (location.hash === '#docs') setDocs(true)

  /* -------------------------------------------------------- scroll-spy */
  const spyLinks = $$('[data-spy]')
  if (spyLinks.length > 0) {
    const sections = spyLinks
      .map((link) => document.getElementById(link.dataset.spy))
      .filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          const id = visible[0].target.id
          spyLinks.forEach((link) => {
            if (link.dataset.spy === id) link.setAttribute('aria-current', 'true')
            else link.removeAttribute('aria-current')
          })
        } else if (window.scrollY < 200) {
          spyLinks.forEach((link) => link.removeAttribute('aria-current'))
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.05, 0.2] },
    )
    sections.forEach((section) => io.observe(section))
  }

  /* -------------------------------------------------- reveal on scroll */
  const revealed = $$('[data-reveal]')
  if (revealed.length > 0 && !reducedMotion.matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.revealDelay || 0)
            if (delay) entry.target.style.transitionDelay = `${delay}ms`
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    revealed.forEach((el) => io.observe(el))
  } else {
    revealed.forEach((el) => el.classList.add('is-in'))
  }

  /* ------------------------------------------------------- gallery ---- */
  const slides = $$('.window__img')
  const tabs = $$('[data-gallery-tabs] .showcase__tab')
  const dotsWrap = $('[data-gallery-dots]')
  const capNum = $('[data-gallery-num]')
  const capText = $('[data-gallery-cap]')
  const zoomBtn = $('[data-gallery-zoom]')
  const body = $('[data-gallery-body]')

  /* build the mobile dot controls from the slides */
  const dots = slides.map((slide, i) => {
    const dot = document.createElement('button')
    dot.type = 'button'
    dot.className = 'showcase__dot'
    dot.setAttribute('aria-label', `Go to screenshot ${i + 1}: ${slide.dataset.caption}`)
    dot.addEventListener('click', () => goTo(i))
    dotsWrap.appendChild(dot)
    return dot
  })

  let index = 0

  function goTo(next) {
    index = (next + slides.length) % slides.length
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index)
      slide.setAttribute('aria-hidden', String(i !== index))
    })
    tabs.forEach((tab, i) => {
      tab.classList.toggle('is-active', i === index)
      tab.setAttribute('aria-selected', String(i === index))
      tab.tabIndex = i === index ? 0 : -1
    })
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute('aria-current', 'true')
      else dot.removeAttribute('aria-current')
    })
    const slide = slides[index]
    capNum.textContent = `${pad(index + 1)} / ${pad(slides.length)}`
    capText.textContent = slide.dataset.caption
    zoomBtn.setAttribute('aria-label', `Enlarge screenshot: ${slide.dataset.caption}`)
  }

  const step = (delta) => goTo(index + delta)

  $$('[data-gallery-prev]').forEach((btn) => btn.addEventListener('click', () => step(-1)))
  $$('[data-gallery-next]').forEach((btn) => btn.addEventListener('click', () => step(1)))

  /* desktop tabs: click + roving-tabindex arrow keys */
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => goTo(i))
    tab.addEventListener('keydown', (e) => {
      let next = null
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
      else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = tabs.length - 1
      if (next === null) return
      e.preventDefault()
      goTo(next)
      tabs[next].focus()
    })
  })

  /* swipe on the screenshot (touch / pen) */
  let swipeX = 0
  let swipeY = 0
  let swipeId = null
  let swiped = false

  body.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse') return
      swipeX = e.clientX
      swipeY = e.clientY
      swipeId = e.pointerId
      swiped = false
    },
    { passive: true },
  )

  body.addEventListener(
    'pointermove',
    (e) => {
      if (swipeId === null || e.pointerId !== swipeId) return
      const dx = e.clientX - swipeX
      const dy = e.clientY - swipeY
      if (!swiped && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        step(dx < 0 ? 1 : -1)
        swiped = true
      }
    },
    { passive: true },
  )

  const endSwipe = () => {
    swipeId = null
  }
  body.addEventListener('pointerup', endSwipe)
  body.addEventListener('pointercancel', endSwipe)

  /* click the screenshot to open the lightbox (unless it was a swipe) */
  body.addEventListener('click', () => {
    if (swiped) {
      swiped = false
      return
    }
    openLightbox()
  })

  /* ------------------------------------------------------- lightbox ---- */
  const lightbox = $('#lightbox')
  const lbImg = $('#lb-img')
  const lbNum = $('#lb-num')
  const lbCap = $('#lb-cap')
  const lbClose = $('#lb-close')
  let lbOpener = null

  function syncLightbox() {
    const slide = slides[index]
    lbImg.src = slide.src
    lbImg.alt = slide.alt
    lbNum.textContent = `${pad(index + 1)} / ${pad(slides.length)}`
    lbCap.textContent = slide.dataset.caption
  }

  function openLightbox() {
    lbOpener = document.activeElement
    syncLightbox()
    lightbox.hidden = false
    document.body.style.overflow = 'hidden'
    lbClose.focus()
  }

  function closeLightbox() {
    lightbox.hidden = true
    document.body.style.overflow = ''
    if (lbOpener && lbOpener.focus) lbOpener.focus()
  }

  zoomBtn.addEventListener('click', (e) => {
    e.stopPropagation()
    openLightbox()
  })

  lbClose.addEventListener('click', closeLightbox)
  $('#lb-prev').addEventListener('click', () => {
    step(-1)
    syncLightbox()
  })
  $('#lb-next').addEventListener('click', () => {
    step(1)
    syncLightbox()
  })
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox()
  })

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return
    if (e.key === 'Escape') closeLightbox()
    else if (e.key === 'ArrowRight') {
      step(1)
      syncLightbox()
    } else if (e.key === 'ArrowLeft') {
      step(-1)
      syncLightbox()
    }
  })

  /* --------------------------------------------- workspace hotspots ---- */
  const hotspots = $$('[data-hotspot]')

  function closeHotspots(except = null) {
    hotspots.forEach((dot) => {
      if (dot !== except) {
        dot.classList.remove('is-open')
        dot.setAttribute('aria-expanded', 'false')
      }
    })
  }

  hotspots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation()
      const open = !dot.classList.contains('is-open')
      closeHotspots(dot)
      dot.classList.toggle('is-open', open)
      dot.setAttribute('aria-expanded', String(open))
    })
  })
  document.addEventListener('click', () => closeHotspots())
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeHotspots()
  })

  /* ------------------------------------------------- faq accordion ----- */
  const faqItems = $$('.faq__item')

  faqItems.forEach((item) => {
    const button = $('.faq__button', item)
    const panel = $('.faq__a', item)
    button.addEventListener('click', () => {
      const open = !item.classList.contains('is-open')
      faqItems.forEach((other) => {
        other.classList.remove('is-open')
        $('.faq__button', other).setAttribute('aria-expanded', 'false')
        $('.faq__a', other).hidden = true
      })
      if (open) {
        item.classList.add('is-open')
        button.setAttribute('aria-expanded', 'true')
        panel.hidden = false
      }
    })
  })

  /* --------------------------------------------- platform detection ---- */
  function detectPlatform() {
    if (/Android/i.test(navigator.userAgent)) return 'android'
    const platform = (
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      ''
    ).toLowerCase()
    if (platform.includes('win')) return 'windows'
    return null
  }

  const detected = detectPlatform()
  if (detected) {
    const card = $(`[data-platform-card="${detected}"]`)
    if (card) {
      card.classList.add('is-detected')
      const badge = $('[data-platform-badge]', card)
      if (badge) badge.hidden = false
    }
  }

  /* initial gallery state */
  goTo(0)

  /* -------------------------------------------------- scroll progress */
  const progress = $('.scroll-progress')
  let fxQueued = false

  function onScrollFx() {
    if (fxQueued) return
    fxQueued = true
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      fxQueued = false
    })
  }

  window.addEventListener('scroll', onScrollFx, { passive: true })
  window.addEventListener('resize', onScrollFx, { passive: true })
  onScrollFx()

  /* ------------------------------------------------------- matrix trail */
  const canvas = $('.matrix-trail')
  if (canvas && window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
    const ctx = canvas.getContext('2d')
    const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789<>{}[]/=+*#$;:'
    const particles = []
    const FONT = 15
    const MAX = 260
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0
    let H = 0
    let last = { x: -100, y: -100, t: 0 }
    let hueShift = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const spawn = (x, y, vx, vy) => {
      if (particles.length >= MAX) particles.shift()
      particles.push({
        x,
        y,
        vx,
        vy,
        life: 1,
        decay: 0.03 + Math.random() * 0.02,
        char: GLYPHS[(Math.random() * GLYPHS.length) | 0],
        size: FONT * (0.9 + Math.random() * 0.7),
        flip: 0,
        flipAt: 6 + ((Math.random() * 14) | 0),
      })
    }

    window.addEventListener(
      'pointermove',
      (e) => {
        const now = performance.now()
        const dx = e.clientX - last.x
        const dy = e.clientY - last.y
        const dist = Math.hypot(dx, dy)
        if (dist < 3) return
        const speed = Math.min(dist, 60)
        /* emit a short string of glyphs along the movement segment */
        const steps = Math.min(6, Math.max(1, Math.round(dist / 7)))
        for (let i = 0; i < steps; i++) {
          const t = i / steps
          spawn(
            last.x + dx * t + (Math.random() - 0.5) * 6,
            last.y + dy * t + (Math.random() - 0.5) * 6,
            0,
            0,
          )
        }
        last = { x: e.clientX, y: e.clientY, t: now }
      },
      { passive: true },
    )

    let raf
    const tick = () => {
      ctx.clearRect(0, 0, W, H)
      hueShift += 0.4
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life -= p.decay
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
        p.flip += 1
        if (p.flip > p.flipAt) {
          p.flip = 0
          p.flipAt = 6 + ((Math.random() * 14) | 0)
          p.char = GLYPHS[(Math.random() * GLYPHS.length) | 0]
        }
        const a = p.life
        /* emerald → lime tint shifting subtly with time */
        const hue = 152 + Math.sin((hueShift + p.y) * 0.02) * 10
        ctx.font = `${p.size}px "SF Mono", "Cascadia Code", Consolas, Menlo, monospace`
        ctx.textBaseline = 'middle'
        /* soft glow under the bright core */
        ctx.shadowColor = `hsla(${hue}, 80%, 60%, ${a})`
        ctx.shadowBlur = 6
        ctx.fillStyle = `hsla(${hue}, 90%, ${60 + a * 30}%, ${Math.min(1, a * 1.4)})`
        ctx.fillText(p.char, p.x, p.y)
      }
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(tick)
    }
    tick()
  }

  /* ---------------------------------------------------- showcase tilt → cinema layer below */

  /* --------------------------------------------- terminal typing ------ */
  const typeCmds = $$('.art--terminal [data-type]')
  if (typeCmds.length > 0 && !reducedMotion.matches) {
    const termCard = typeCmds[0].closest('.feature-card')
    const termIo = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        termIo.disconnect()
        const rows = typeCmds.map((cmd) => cmd.closest('.art__term-row'))
        rows.slice(1).forEach((row) => row.classList.add('is-pending'))
        typeCmds.forEach((cmd) => {
          cmd.textContent = ''
        })
        let i = 0
        const typeStep = () => {
          const cmd = typeCmds[i]
          const full = cmd.dataset.type
          cmd.textContent = full.slice(0, cmd.textContent.length + 1)
          if (cmd.textContent.length < full.length) {
            setTimeout(typeStep, 42 + Math.random() * 46)
          } else if (i + 1 < typeCmds.length) {
            i += 1
            rows[i].classList.remove('is-pending')
            setTimeout(typeStep, 380)
          }
        }
        setTimeout(typeStep, 500)
      },
      { threshold: 0.45 },
    )
    termIo.observe(termCard)
  }

  /* -------------------------------------------- agent composer demo --- */
  const agentChips = $$('[data-agent]')
  const agentStatus = $('[data-agent-status]')
  const agentName = $('[data-agent-name]')

  agentChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      agentChips.forEach((c) => {
        c.classList.toggle('is-live', c === chip)
        c.setAttribute('aria-pressed', String(c === chip))
      })
      if (agentStatus) {
        agentStatus.innerHTML = `<b>${chip.dataset.agent}</b> · ${chip.dataset.status}`
        agentStatus.classList.remove('swap')
        void agentStatus.offsetWidth
        agentStatus.classList.add('swap')
      }
      if (agentName) agentName.textContent = chip.dataset.agent
    })
  })

  /* ------------------------------------------------ theme preview ----- */
  const themeHouse = $('[data-theme-demo]')
  if (themeHouse) {
    $$('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        themeHouse.dataset.theme = btn.dataset.setTheme
        $$('[data-set-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      })
    })
  }

  /* -------------------------------------------- viewport preview ------ */
  const vpFrame = $('[data-vp-frame]')
  if (vpFrame) {
    $$('[data-vp]:not([data-vp-frame])').forEach((btn) => {
      btn.addEventListener('click', () => {
        vpFrame.dataset.vp = btn.dataset.vp
        $$('[data-vp]:not([data-vp-frame])').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      })
    })
  }

  /* ================================================ cinema layer ====== */

  /* ------------------------------------------ headline word split ---- */
  const headline = $('[data-split]')
  if (headline && !reducedMotion.matches) {
    const accent = headline.querySelector('.accent')
    const text = Array.from(headline.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent)
      .join('')
      .trim()
    headline.textContent = ''
    const words = text.split(/\s+/)
    words.forEach((word, i) => {
      const wrap = document.createElement('span')
      wrap.className = 'word'
      const inner = document.createElement('span')
      inner.textContent = word
      inner.style.setProperty('--i', i)
      wrap.appendChild(inner)
      headline.appendChild(wrap)
      if (i < words.length - 1) headline.appendChild(document.createTextNode(' '))
    })
    if (accent) {
      /* keep the period glued to the last word */
      const last = headline.lastElementChild.querySelector('span')
      last.appendChild(accent)
    }
  }

  /* -------------------------------------------- stat count-up ------ */
  const counters = $$('[data-count]')
  if (counters.length > 0) {
    const animate = (el) => {
      if (reducedMotion.matches) {
        el.textContent = el.dataset.count
        return
      }
      const target = Number(el.dataset.count)
      const start = performance.now()
      const dur = 1400
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur)
        const eased = 1 - Math.pow(1 - t, 3)
        el.textContent = String(Math.round(target * eased))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target)
            cio.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.6 },
    )
    counters.forEach((el) => cio.observe(el))
  }

  /* ------------------------------------------ spotlight on cards ---- */
  if (window.matchMedia('(pointer: fine)').matches) {
    $$('.feature-card--spot').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
        card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
      })
    })
  }

  /* ------------------------------------------ magnetic buttons ------ */
  if (window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
    $$('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        btn.style.transform = `translate(${dx * 0.12}px, ${dy * 0.18}px)`
      })
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = ''
      })
    })
  }

  /* ------------------------------------------ showcase tilt (new) ---- */
  const cinema = $('[data-tilt]')
  if (cinema && window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
    let raf = null
    cinema.addEventListener('pointermove', (e) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const r = cinema.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        cinema.style.transform = `rotateY(${px * 1.6}deg) rotateX(${py * -1.6}deg)`
        raf = null
      })
    })
    cinema.addEventListener('pointerleave', () => {
      cinema.style.transform = ''
    })
  }

  /* ------------------------------------------ feature toc spy ------ */
  const tocLinks = $$('[data-toc]')
  if (tocLinks.length > 0) {
    const targets = tocLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean)
    const fio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          tocLinks.forEach((a) => {
            if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true')
            else a.removeAttribute('aria-current')
          })
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )
    targets.forEach((t) => fio.observe(t))
  }

  /* ------------------------------------------ composer mock -------- */
  const mock = $('[data-composer-mock]')
  if (mock && !reducedMotion.matches) {
    const textEl = $('[data-cm-text]', mock)
    const statusEl = $('[data-cm-status]', mock)
    const reply = $('[data-cm-reply]', mock)
    const prompts = [
      'Review the landing page for mobile responsiveness.',
      'Explore the codebase and summarize the structure.',
      'Plan a task: add dark mode to the settings page.',
    ]
    let mi = 0
    let inView = false
    let started = false
    const timers = new Set()
    const later = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id)
        fn()
      }, ms)
      timers.add(id)
    }

    const typeLoop = () => {
      if (!inView) return
      const text = prompts[mi % prompts.length]
      mi += 1
      reply.classList.remove('is-on')
      statusEl.textContent = 'Pi · listening'
      textEl.classList.remove('is-done')
      textEl.textContent = ''
      let i = 0
      const step = () => {
        if (!inView) return
        textEl.textContent = text.slice(0, i + 1)
        i += 1
        if (i < text.length) later(step, 28 + Math.random() * 34)
        else {
          textEl.classList.add('is-done')
          statusEl.textContent = 'Pi · working'
          later(() => {
            if (!inView) return
            reply.classList.add('is-on')
            statusEl.textContent = 'Pi · replied'
            later(typeLoop, 3400)
          }, 900)
        }
      }
      later(step, 900)
    }

    const mio = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting
        if (inView && !started) {
          started = true
          typeLoop()
        }
        if (!inView) {
          /* pause cleanly while off-screen */
          timers.forEach((id) => clearTimeout(id))
          timers.clear()
        } else if (started) {
          /* resume from idle if we stopped between loops */
          if (textEl.textContent === '' && !reply.classList.contains('is-on')) typeLoop()
        }
      },
      { threshold: 0.4 },
    )
    mio.observe(mock)

    /* clicking a suggestion restarts the mock with that prompt */
    $$('[data-cm-prompt]', mock).forEach((chip) => {
      chip.addEventListener('click', () => {
        prompts.unshift(chip.dataset.cmPrompt + ' ')
        mi = 0
        timers.forEach((id) => clearTimeout(id))
        timers.clear()
        reply.classList.remove('is-on')
        typeLoop()
      })
    })
  }
})()
