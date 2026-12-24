n.d(t, { A: () => H });
var r = n(477900),
    i = n(582128),
    l = n(503698),
    a = n.n(l),
    o = n(317097),
    s = n(855986),
    u = n(858899),
    c = n(22231),
    d = n(775602),
    h = n(654107),
    m = n(495867),
    f = n(994500),
    p = n(287809),
    g = n(174100),
    A = n(972347),
    v = n(626584),
    b = n(654186),
    E = n(182667);
class y {
    senders = new Map();
    accept(e, t) {
        let n = this.senders.get(e);
        return (
            null == n && ((n = new Set()), this.senders.set(e, n)),
            !n.has(t) && (n.add(t), n.size > 256 && n.delete(n.values().next().value), !0)
        );
    }
}
var I = n(289208);
let C = "stream-drawing",
    S = new v.A("StreamDrawing");
class x extends A.A {
    transport;
    userId;
    sentPings = new y();
    receivedPings = new y();
    constructor(e, t) {
        (super(), (this.transport = e), (this.userId = t), e.on(C, this.receive), e.on(b.I.Failure, this.failure));
    }
    receive = (e, t) => {
        (t.kind !== I.bS.Ping || this.receivedPings.accept(e, t.strokeId)) && this.emit(C, e, t);
    };
    failure = (e) => S.error(e);
    sendPoint(e) {
        return (
            (e.kind !== I.bS.Ping || !!this.sentPings.accept(BigInt(this.userId), e.strokeId)) &&
            (this.emit(C, BigInt(this.userId), e), this.transport.send("sendStreamDrawing", e), !0)
        );
    }
    dispose() {
        (this.transport.off(C, this.receive), this.transport.off(b.I.Failure, this.failure));
    }
}
let w = new WeakMap();
var T = n(721326);
n(321073);
var k = n(382730);
function _(e, t) {
    if (t || e >= 300) return 1;
    let n = Math.max(0, e / 300),
        r = [
            [0, 1],
            [0.35, 1.5],
            [0.7, 0.9],
            [1, 1],
        ];
    for (let e = 1; e < r.length; e++) {
        let [t, i] = r[e],
            [l, a] = r[e - 1];
        if (n <= t) return a + (i - a) * (1 - (1 - (n - l) / (t - l)) ** 3);
    }
    return 1;
}
function R(e) {
    return Math.round(16 + 72 * Math.min(1, Math.max(0, (e - 150) / 1850)));
}
var P = n(269049);
class M {
    canvas;
    fit;
    getReducedMotion;
    imageHostRef;
    stamps = new Map();
    stampIds = new Map();
    pings = new Map();
    animatedImages = new Set();
    trails = new Map();
    cursors = new Map();
    frame = null;
    animation = null;
    destroyed = !1;
    visible = !0;
    targetWindow;
    strokeCanvas;
    maskCanvas;
    constructor(e, t, n = () => !1, r = { current: null }) {
        ((this.canvas = e),
            (this.fit = t),
            (this.getReducedMotion = n),
            (this.imageHostRef = r),
            (this.targetWindow = e.ownerDocument.defaultView ?? window),
            (this.strokeCanvas = e.ownerDocument.createElement("canvas")),
            (this.maskCanvas = e.ownerDocument.createElement("canvas")));
    }
    get imageHost() {
        return this.imageHostRef.current;
    }
    setVisible(e) {
        if (this.visible !== e)
            if (((this.visible = e), e)) this.wake();
            else
                for (let e of (null != this.animation && this.targetWindow.cancelAnimationFrame(this.animation),
                (this.animation = null),
                this.animatedImages))
                    e.hidden = !0;
    }
    setFrame(e) {
        null == e ||
            e.width <= 0 ||
            e.height <= 0 ||
            ((this.frame?.width !== e.width || this.frame?.height !== e.height) &&
                (this.trails.clear(),
                this.cursors.clear(),
                this.pings.clear(),
                this.clearStamps(),
                (this.frame = e),
                this.wake()));
    }
    add(e, t, n) {
        null != n ? this.setFrame(n) : (this.frame = { width: t.width, height: t.height });
        let r = performance.now();
        for (let [e, t] of this.trails) t.points[t.points.length - 1].expiresAt <= r && this.trails.delete(e);
        let i = e.toString() + ":" + t.strokeId,
            l = this.trails.get(i);
        if (null != l && (l.ended || t.sequence <= l.sequence)) return;
        if (null == l) {
            if (t.end) return;
            ((l = {
                sequence: -1,
                points: [],
                color: (0, o.Hl)(t.color),
                ended: !1,
                outlineWhite: t.outlineWhite ?? !1,
            }),
                this.trails.set(i, l));
        }
        for (l.sequence = t.sequence, l.ended = t.end; l.points.length > 1 && l.points[1].expiresAt <= r;)
            l.points.shift();
        let a = l.points[l.points.length - 1];
        if (
            ((t.end && null != a && a.x === t.x && a.y === t.y) ||
                l.points.push({ x: t.x, y: t.y, drawnAt: r, expiresAt: r + 5e3 }),
            t.end)
        )
            for (let e of l.points) e.drawnAt + 5e3 - 600 > r && (e.expiresAt = Math.max(e.expiresAt, r + 1500));
        this.wake();
    }
    addCursor(e, t, n, r, i) {
        null != r ? this.setFrame(r) : (this.frame = { width: t.width, height: t.height });
        let l = this.cursors.get(e);
        if (null == i && l?.point.strokeId === t.strokeId && l.point.sequence >= t.sequence) return;
        let a = (0, k.W)(t.emoji, !this.getReducedMotion()) ?? n,
            o = JSON.stringify(l?.point.emoji) === JSON.stringify(t.emoji) ? (l?.image ?? null) : null;
        (t.end ||
            null != o ||
            null == a ||
            (((o = this.canvas.ownerDocument.createElement("img")).onload = () => this.wake()), (o.src = a)),
            this.cursors.set(e, { point: t, time: performance.now(), image: o, localPosition: i }),
            this.wake());
    }
    addPing(e, t, n, r) {
        null != r ? this.setFrame(r) : (this.frame = { width: t.width, height: t.height });
        let i = this.cursors.get(e),
            l = (0, k.W)(t.emoji, !this.getReducedMotion()) ?? n,
            a = JSON.stringify(i?.point.emoji) === JSON.stringify(t.emoji) ? (i?.image ?? null) : null;
        null == a &&
            null != l &&
            (((a = this.canvas.ownerDocument.createElement("img")).onload = () => this.wake()), (a.src = l));
        let o = `${e}:${t.strokeId}`;
        if (this.pings.has(o)) return;
        let s = [...this.pings]
            .filter((t) => {
                let [, n] = t;
                return n.senderId === e;
            })
            .map((e) => {
                let [t] = e;
                return t;
            });
        (s.length >= 16 && this.pings.delete(s[0]),
            this.pings.set(o, { senderId: e, point: t, time: performance.now(), image: a }),
            this.wake());
    }
    addStamp(e, t, n, r) {
        let i = t.stampSize;
        if (null == i) return;
        let l = this.stampIds.get(e);
        if (l?.has(t.strokeId)) return;
        let a = `${e}:${t.strokeId}`,
            o = this.stamps.get(a);
        if (null != o && t.sequence <= o.point.sequence) return;
        if (t.kind === I.bS.StampGrowing && t.end) {
            (this.rememberStamp(e, t.strokeId), this.removeStamp(a), this.wake());
            return;
        }
        if (t.kind === I.bS.StampGrowing && null != o && null == o.growth) return;
        null != r ? this.setFrame(r) : (this.frame = { width: t.width, height: t.height });
        let s = performance.now(),
            u = this.cursors.get(e);
        null != u && (u.time = s);
        let c = null;
        if (t.kind === I.bS.StampGrowing) {
            if (null == t.stampElapsed) return;
            c = { fromSize: null == o ? 16 : this.getStampSize(o, s), size: i, receivedAt: s, elapsed: t.stampElapsed };
        }
        if (
            (t.kind !== I.bS.StampGrowing && this.rememberStamp(e, t.strokeId), null != o && this.stamps.get(a) === o)
        ) {
            ((o.growth = c),
                (o.size = i),
                (o.point = { ...t, x: o.point.x, y: o.point.y, emoji: o.point.emoji }),
                (o.time = s),
                (o.layer = null),
                this.wake());
            return;
        }
        let d = [...this.stamps]
            .filter((t) => {
                let [, n] = t;
                return n.senderId === e;
            })
            .map((e) => {
                let [t] = e;
                return t;
            });
        d.length >= 32 && this.removeStamp(d[0]);
        let h = JSON.stringify(u?.point.emoji) === JSON.stringify(t.emoji),
            m = {
                senderId: e,
                point: t,
                time: s,
                image: null,
                layer: null,
                fallbackImage: h ? (u?.image ?? null) : null,
                growth: c,
                size: i,
            },
            f = (0, k.W)(t.emoji, !this.getReducedMotion(), 88) ?? n;
        (null != f &&
            ((m.image = this.canvas.ownerDocument.createElement("img")),
            (m.image.onload = () => {
                ((m.layer = null), this.wake());
            }),
            (m.image.src = f)),
            this.stamps.set(a, m),
            this.wake());
    }
    rememberStamp(e, t) {
        let n = this.stampIds.get(e) ?? new Set();
        (n.add(t), n.size > 256 && n.delete(n.values().next().value), this.stampIds.set(e, n));
    }
    getStampSize(e, t) {
        let n = e.growth;
        if (null == n) return e.size;
        let r = Math.min(1, Math.max(0, (t - n.receivedAt) / 60));
        return n.fromSize + (n.size - n.fromSize) * r;
    }
    removeStamp(e) {
        let t = this.stamps.get(e);
        (t?.image != null && ((t.image.onload = null), t.image.remove(), this.animatedImages.delete(t.image)),
            this.stamps.delete(e));
    }
    clearStamps() {
        for (let e of this.stamps.keys()) this.removeStamp(e);
    }
    removeSender(e) {
        let t = `${e}:`;
        for (let e of this.trails.keys()) e.startsWith(t) && this.trails.delete(e);
        for (let [t, n] of this.stamps) n.senderId === e && this.removeStamp(t);
        for (let [t, n] of this.pings) n.senderId === e && this.pings.delete(t);
        (this.cursors.delete(e), this.stampIds.delete(e), this.wake());
    }
    hideLocalCursor(e) {
        this.cursors.get(e)?.localPosition != null && (this.cursors.delete(e), this.wake());
    }
    getBounds() {
        let e = this.canvas.getBoundingClientRect();
        if (null == this.frame) return null;
        let t = ("cover" === this.fit ? Math.max : Math.min)(e.width / this.frame.width, e.height / this.frame.height),
            n = this.frame.width * t,
            r = this.frame.height * t;
        return { rect: e, width: n, height: r, left: (e.width - n) / 2, top: (e.height - r) / 2 };
    }
    normalize(e, t) {
        let n = this.getBounds();
        if (null == n || n.width <= 0 || n.height <= 0) return null;
        let r = (e - n.rect.left - n.left) / n.width,
            i = (t - n.rect.top - n.top) / n.height;
        return r < 0 || i < 0 || r > 1 || i > 1 ? null : { x: r, y: i };
    }
    wake() {
        !this.destroyed &&
            this.visible &&
            null == this.animation &&
            (this.animation = this.targetWindow.requestAnimationFrame(this.draw));
    }
    draw = () => {
        for (let e of ((this.animation = null), this.animatedImages)) e.hidden = !0;
        let e = this.canvas.getContext("2d"),
            t = this.strokeCanvas.getContext("2d"),
            n = this.getBounds();
        if (null == e || null == t || null == n) return;
        let r = this.targetWindow.devicePixelRatio > 0 ? this.targetWindow.devicePixelRatio : 1,
            i = Math.round(n.rect.width * r),
            l = Math.round(n.rect.height * r);
        (this.canvas.width !== i && (this.canvas.width = i),
            this.canvas.height !== l && (this.canvas.height = l),
            e.setTransform(r, 0, 0, r, 0, 0),
            e.clearRect(0, 0, n.rect.width, n.rect.height),
            this.strokeCanvas.width !== i && (this.strokeCanvas.width = i),
            this.strokeCanvas.height !== l && (this.strokeCanvas.height = l),
            t.setTransform(r, 0, 0, r, 0, 0),
            (t.lineCap = "round"),
            (t.lineJoin = "round"));
        let a = performance.now();
        for (let [i, l] of this.trails) {
            if (l.points[l.points.length - 1].expiresAt <= a) {
                this.trails.delete(i);
                continue;
            }
            for (; l.points.length > 1 && l.points[1].expiresAt <= a;) l.points.shift();
            let o = l.points[0],
                s = l.points[1],
                u = null != s && o.expiresAt < a ? (a - o.expiresAt) / (s.expiresAt - o.expiresAt) : 0,
                c = o.x + (null != s ? (s.x - o.x) * u : 0),
                d = o.y + (null != s ? (s.y - o.y) * u : 0);
            for (let e of (t.clearRect(0, 0, n.rect.width, n.rect.height),
            t.beginPath(),
            t.moveTo(n.left + c * n.width, n.top + d * n.height),
            l.points.slice(1)))
                t.lineTo(n.left + e.x * n.width, n.top + e.y * n.height);
            ((t.lineWidth = 6),
                (t.strokeStyle = l.outlineWhite ? "#ffffff" : "#000000"),
                t.stroke(),
                (t.lineWidth = 3),
                (t.strokeStyle = l.color),
                t.stroke(),
                l.points.every((e) => e.x === o.x && e.y === o.y) &&
                    (t.beginPath(),
                    t.arc(n.left + o.x * n.width, n.top + o.y * n.height, 3, 0, 2 * Math.PI),
                    (t.fillStyle = l.outlineWhite ? "#ffffff" : "#000000"),
                    t.fill(),
                    t.beginPath(),
                    t.arc(n.left + o.x * n.width, n.top + o.y * n.height, 1.5, 0, 2 * Math.PI),
                    (t.fillStyle = l.color),
                    t.fill()),
                this.fadeTail(t, l, n, a, r),
                (e.globalAlpha = 1),
                e.drawImage(this.strokeCanvas, 0, 0, n.rect.width, n.rect.height));
        }
        e.globalAlpha = 1;
        let s = new Set();
        for (let [t, i] of this.stamps) {
            null != i.growth &&
                a - i.growth.receivedAt >= 1500 &&
                (this.rememberStamp(i.senderId, i.point.strokeId),
                (i.time = i.growth.receivedAt + 1500),
                (i.size = i.growth.size),
                (i.point = { ...i.point, stampSize: i.size }),
                (i.growth = null),
                (i.layer = null));
            let l = i.time + 5e3 - a;
            if (null == i.growth && l <= 0) {
                this.removeStamp(t);
                continue;
            }
            let o = null != i.growth ? 1 : Math.min(1, l / 600),
                u = n.left + i.point.x * n.width,
                c = n.top + i.point.y * n.height,
                d = this.getStampSize(i, a),
                h = d / 16,
                m = i.image?.complete && i.image.naturalWidth > 0 ? i.image : (i.fallbackImage ?? i.image);
            if (null != i.point.emoji && (!m?.complete || 0 === m.naturalWidth)) continue;
            let f = (null == m || m === i.image) && this.canAnimateEmoji(i.point, i.image);
            if (((e.globalAlpha = o), null != i.growth)) {
                let t = (function (e, t, n, r) {
                    if (r || n <= 16) return { x: 0, y: 0, rotation: 0 };
                    let i = 0;
                    for (let t = 0; t < e.length; t++) i = (31 * i + e.charCodeAt(t)) >>> 0;
                    let l = i % 360,
                        a = Math.min(1, Math.max(0, (n - 16) / 72));
                    return {
                        x: 0.6 * Math.sin(l + (t / 1e3) * Math.PI * 26) * a,
                        y: 0.6 * Math.cos(l + (t / 1e3) * Math.PI * 34) * a,
                        rotation: (Math.PI / 60) * Math.sin(l + (t / 1e3) * Math.PI * 20) * a,
                    };
                })(i.point.strokeId, i.growth.elapsed + a - i.growth.receivedAt, d, this.getReducedMotion());
                f
                    ? this.drawAvatar(e, i.point, m, { x: u + t.x, y: c + t.y, scale: h, rotation: t.rotation })
                    : (e.save(),
                      e.translate(u + t.x, c + t.y),
                      0 !== t.rotation && e.rotate(t.rotation),
                      this.drawAvatar(e, i.point, m, { x: 0, y: 0, scale: h, animate: !1 }),
                      e.restore());
            } else if (f) this.drawAvatar(e, i.point, m, { x: u, y: c, scale: h, opacity: o });
            else {
                let t = Math.ceil(d / 24),
                    n = d + 2 * t,
                    l = Math.ceil(n * r);
                if (null == i.layer || i.layer.width !== l) {
                    ((i.layer = this.canvas.ownerDocument.createElement("canvas")),
                        (i.layer.width = i.layer.height = l));
                    let e = i.layer.getContext("2d");
                    null != e &&
                        (e.setTransform(r, 0, 0, r, 0, 0),
                        this.drawAvatar(e, i.point, m, { x: n / 2, y: n / 2, scale: h, animate: !1 }));
                }
                ((e.globalAlpha = o), e.drawImage(i.layer, u - n / 2, c - n / 2, n, n));
            }
            null != i.growth && (null == i.point.emoji || (m?.complete && m.naturalWidth > 0)) && s.add(i.senderId);
        }
        e.globalAlpha = 1;
        let u = this.getReducedMotion(),
            c = new Map();
        for (let [t, r] of this.pings) {
            let i = (a - r.time) / 600;
            if (i >= 1) {
                this.pings.delete(t);
                continue;
            }
            c.set(r.senderId, r);
            let l = n.left + r.point.x * n.width,
                s = n.top + r.point.y * n.height,
                d = u ? 14 : 8 + 22 * (1 - (1 - i) ** 3);
            ((e.globalAlpha = 1 - i),
                e.beginPath(),
                e.arc(l, s, d, 0, 2 * Math.PI),
                (e.lineWidth = 4),
                (e.strokeStyle = r.point.outlineWhite ? "#ffffff" : "#000000"),
                e.stroke(),
                (e.lineWidth = 2),
                (e.strokeStyle = (0, o.Hl)(r.point.color)),
                e.stroke());
        }
        for (let [t, r] of ((e.globalAlpha = 1), this.cursors)) {
            if (null == r.localPosition && a - r.time >= 2500) {
                this.cursors.delete(t);
                continue;
            }
            if (r.point.end || s.has(t)) continue;
            let i = r.localPosition?.x ?? n.left + r.point.x * n.width,
                l = r.localPosition?.y ?? n.top + r.point.y * n.height,
                o = c.get(t),
                d = null != o ? _(a - o.time, u) : 1;
            (this.drawAvatar(e, o?.point ?? r.point, null != o ? o.image : r.image, {
                x: i,
                y: l,
                scale: d,
                opacity: null == o && null != r.point.emoji ? 0.66 : 1,
            }),
                c.delete(t));
        }
        for (let t of c.values())
            this.drawAvatar(e, t.point, t.image, {
                x: n.left + t.point.x * n.width,
                y: n.top + t.point.y * n.height,
                scale: _(a - t.time, u),
            });
        for (let e of this.animatedImages) !0 === e.hidden && (e.remove(), this.animatedImages.delete(e));
        (this.stamps.size > 0 ||
            this.pings.size > 0 ||
            this.trails.size > 0 ||
            Array.from(this.cursors.values()).some((e) => null == e.localPosition)) &&
            this.wake();
    };
    canAnimateEmoji(e, t) {
        return (
            !this.getReducedMotion() &&
            null != this.imageHost &&
            null != t &&
            null != e.emoji &&
            "id" in e.emoji &&
            e.emoji.animated
        );
    }
    drawAvatar(e, t, n, r) {
        let { x: i, y: l, scale: a } = r,
            s = (t.emoji, 16 * a);
        if (!1 !== r.animate && this.canAnimateEmoji(t, n) && null != n && null != this.imageHost) {
            (this.animatedImages.has(n) || this.imageHost.append(n),
                this.animatedImages.add(n),
                (n.className = P.oG),
                (n.alt = ""),
                n.setAttribute("aria-hidden", "true"),
                (n.hidden = !1),
                (n.style.opacity = String(r.opacity ?? 1)),
                n.style.setProperty("--custom-stream-drawing-emoji-rotation", `${r.rotation ?? 0}rad`));
            let e = "fixed" === this.targetWindow.getComputedStyle(this.canvas).position;
            n.classList.toggle(P.nz, e);
            let t = this.canvas.getBoundingClientRect();
            (n.style.setProperty("--custom-stream-drawing-emoji-x", `${(e ? t.left : this.canvas.offsetLeft) + i}px`),
                n.style.setProperty("--custom-stream-drawing-emoji-y", `${(e ? t.top : this.canvas.offsetTop) + l}px`),
                n.style.setProperty("--custom-stream-drawing-emoji-size", `${s}px`));
            return;
        }
        if (null != t.emoji) {
            n?.complete &&
                n.naturalWidth > 0 &&
                (e.save(), (e.globalAlpha *= r.opacity ?? 1), e.drawImage(n, i - s / 2, l - s / 2, s, s), e.restore());
            return;
        }
        (e.save(),
            e.beginPath(),
            e.arc(i, l, s / 2, 0, 2 * Math.PI),
            (e.fillStyle = (0, o.Hl)(t.color)),
            e.fill(),
            e.clip(),
            n?.complete && n.naturalWidth > 0 && e.drawImage(n, i - s / 2, l - s / 2, s, s),
            e.restore(),
            e.beginPath(),
            e.arc(i, l, s / 2, 0, 2 * Math.PI),
            (e.lineWidth = s / 12),
            (e.strokeStyle = t.outlineWhite ? "#ffffff" : "#000000"),
            e.stroke());
    }
    fadeTail(e, t, n, r, i) {
        let l = r + 600;
        if (t.points[0].expiresAt >= l) return;
        let a = t.points.map((e) => ({ x: n.left + e.x * n.width, y: n.top + e.y * n.height, expiresAt: e.expiresAt }));
        if (a.length > 1 && a[0].expiresAt < r) {
            let e = a[0],
                t = a[1],
                n = (r - e.expiresAt) / (t.expiresAt - e.expiresAt);
            a[0] = { x: e.x + (t.x - e.x) * n, y: e.y + (t.y - e.y) * n, expiresAt: r };
        }
        let o = a.filter((e) => e.expiresAt <= l),
            s = a[o.length],
            u = o[o.length - 1];
        if (null != s && null != u) {
            let e = (l - u.expiresAt) / (s.expiresAt - u.expiresAt);
            o.push({ x: u.x + (s.x - u.x) * e, y: u.y + (s.y - u.y) * e, expiresAt: l });
        }
        let c = Math.max(0, Math.floor(Math.min(...o.map((e) => e.x)) - 4)),
            d = Math.max(0, Math.floor(Math.min(...o.map((e) => e.y)) - 4)),
            h = Math.min(n.rect.width, Math.ceil(Math.max(...o.map((e) => e.x)) + 4)),
            m = Math.min(n.rect.height, Math.ceil(Math.max(...o.map((e) => e.y)) + 4));
        if (h <= c || m <= d) return;
        let f = Math.min(i, 512 / (h - c), 512 / (m - d)),
            p = Math.ceil((h - c) * f),
            g = Math.ceil((m - d) * f);
        ((this.maskCanvas.width = p), (this.maskCanvas.height = g));
        let A = this.maskCanvas.getContext("2d", { willReadFrequently: !0 });
        if (null == A) return;
        (A.setTransform(f, 0, 0, f, -c * f, -d * f),
            (A.fillStyle = "#000000"),
            A.fillRect(c, d, h - c, m - d),
            (A.globalCompositeOperation = "lighten"),
            (A.lineCap = "round"),
            (A.lineJoin = "round"),
            (A.lineWidth = Math.max(8, 4 / f)));
        let v = (e) => {
            let t = Math.round(255 * Math.max(0, Math.min(1, (e - r) / 600)));
            return `rgb(${t}, ${t}, ${t})`;
        };
        for (let e = 0; e < a.length; e++) {
            let t = a[e];
            if (t.expiresAt >= l) {
                for (let n of ((A.strokeStyle = "#ffffff"), A.beginPath(), A.moveTo(t.x, t.y), a.slice(e + 1)))
                    A.lineTo(n.x, n.y);
                A.stroke();
                break;
            }
            let n = a[e + 1] ?? t,
                r = A.createLinearGradient(t.x, t.y, n.x, n.y);
            (r.addColorStop(0, v(t.expiresAt)),
                t.expiresAt < l &&
                    n.expiresAt > l &&
                    r.addColorStop((l - t.expiresAt) / (n.expiresAt - t.expiresAt), "#ffffff"),
                r.addColorStop(1, v(n.expiresAt)),
                (A.strokeStyle = r),
                A.beginPath(),
                A.moveTo(t.x, t.y),
                A.lineTo(n.x, n.y),
                t.x === n.x && t.y === n.y
                    ? ((A.fillStyle = v(n.expiresAt)), A.arc(n.x, n.y, A.lineWidth / 2, 0, 2 * Math.PI), A.fill())
                    : A.stroke());
        }
        let b = A.getImageData(0, 0, p, g);
        for (let e = 0; e < b.data.length; e += 4)
            ((b.data[e + 3] = b.data[e]), (b.data[e] = b.data[e + 1] = b.data[e + 2] = 255));
        (A.putImageData(b, 0, 0),
            e.save(),
            e.beginPath(),
            e.rect(c, d, h - c, m - d),
            e.clip(),
            (e.globalCompositeOperation = "destination-in"),
            e.drawImage(this.maskCanvas, c, d, p / f, g / f),
            e.restore());
    }
    destroy() {
        for (let e of ((this.destroyed = !0), this.clearStamps(), this.stampIds.clear(), this.animatedImages))
            e.remove();
        for (let e of (this.animatedImages.clear(),
        null != this.animation && this.targetWindow.cancelAnimationFrame(this.animation),
        this.trails.clear(),
        this.cursors.values()))
            null != e.image && (e.image.onload = null);
        for (let e of this.pings.values()) null != e.image && (e.image.onload = null);
        (this.pings.clear(),
            this.cursors.clear(),
            this.canvas.getContext("2d")?.clearRect(0, 0, this.canvas.width, this.canvas.height));
    }
}
var O = n(466754),
    D = n(524942),
    N = n(400492),
    j = n(24898),
    L = n(803224),
    U = n(257645);
let z = new y(),
    G = "mention2";
function W(e) {
    let t = e / 255;
    return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function F(e) {
    if (null == e || e.readyState < 2 || 0 === e.videoWidth || 0 === e.videoHeight) return !1;
    try {
        let t = e.ownerDocument.createElement("canvas");
        ((t.width = 16), (t.height = 16));
        let n = t.getContext("2d", { willReadFrequently: !0 });
        if (null == n) return !1;
        n.drawImage(e, 0, 0, 16, 16);
        let { data: r } = n.getImageData(0, 0, 16, 16),
            i = 0;
        for (let e = 0; e < r.length; e += 4) i += 0.2126 * W(r[e]) + 0.7152 * W(r[e + 1]) + 0.0722 * W(r[e + 2]);
        return i / 256 < 0.179;
    } catch {
        return !1;
    }
}
var V = n(774775),
    q = n(146587);
let H = i.memo(function (e) {
    let t = (0, g.BC)(e.streamKey),
        n = (0, s.bG)([O.A], () => O.A.isStreamDrawingAllowed(e.streamKey), [e.streamKey]);
    return t && n ? (0, r.jsx)(B, { ...e }) : null;
});
function B(e) {
    let { streamKey: t, dimensions: n, fit: l = "contain", overlay: A = !1, visible: v = !0, videoRef: b } = e,
        S = i.useRef(null),
        k = i.useRef(null),
        _ = i.useRef(() => {}),
        W = i.useRef(null),
        H = i.useRef(null),
        B = i.useRef(null),
        K = i.useRef(null),
        X = i.useRef(null),
        Y = i.useRef(null),
        $ = i.useRef(null),
        J = i.useRef(new y()),
        Q = i.useRef(null),
        Z = i.useRef(null),
        ee = i.useRef(n),
        et = i.useRef(null),
        { rtc: en, user: er } = (0, s.cf)([m.A, p.default], () => ({
            rtc: m.A.isConnected() ? m.A.getRTCConnection() : null,
            user: p.default.getCurrentUser(),
        })),
        ei = er?.id,
        el = (0, s.bG)([O.A], () => O.A.getSelectedTool()),
        ea = (0, s.bG)([O.A], () => O.A.getEmoji()),
        eo = (0, s.bG)([O.A], () => O.A.getColor()),
        es = "stamp" === el ? ea : void 0,
        eu = (0, s.bG)([O.A], () => O.A.getActiveStreamKey()),
        ec = v && !A && eu === t,
        ed = i.useRef(v);
    i.useLayoutEffect(() => {
        ((ed.current = v), K.current?.setVisible(v));
    }, [v]);
    let eh = (0, h.Ay)(er?.getAvatarURL(null, 80), "#ffffff", !1),
        em = eo ?? (0, o.LX)(eh);
    (i.useEffect(() => {
        ee.current = n;
        let e = Y.current;
        ((Y.current = null),
            null != et.current && (et.current.window.clearInterval(et.current.id), (et.current = null)));
        let t = B.current;
        (null != e && t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId),
            K.current?.setFrame(n));
    }, [n]),
        i.useEffect(() => {
            var e;
            let n,
                r,
                i = B.current;
            if (null == i || null == en || null == ei) return;
            let a = null,
                o = null,
                s = new Set(),
                c = () => {
                    for (let e of s) f.A.isBlockedOrIgnored(e.toString()) && (a?.removeSender(e), s.delete(e));
                },
                h = (e, n) => {
                    if (null == a || n.streamKey !== t || !(0, g.EG)(t) || f.A.isBlockedOrIgnored(e.toString())) return;
                    s.add(e);
                    let r = p.default.getUser(e.toString());
                    switch (n.kind) {
                        case I.bS.Stamp:
                        case I.bS.StampGrowing:
                            a.addStamp(e, n, r?.getAvatarURL(null, 32) ?? null, ee.current);
                            break;
                        case I.bS.Ping:
                            var i;
                            (a.addPing(e, n, r?.getAvatarURL(null, 32) ?? null, ee.current),
                                ed.current &&
                                    !A &&
                                    ((i = n.strokeId),
                                    !z.accept(e, i) ||
                                        j.Ay.isSelfDeaf() ||
                                        L.A.isSoundDisabled(G) ||
                                        (0, N.Ak)(G, 0.14, void 0, void 0, { outputChannel: U.a.VOICE })));
                            break;
                        case I.bS.Cursor:
                            if (e.toString() === ei && !A) return;
                            a.addCursor(e, n, r?.getAvatarURL(null, 32) ?? null, ee.current);
                            break;
                        case I.bS.Stroke:
                            a.add(e, n, ee.current);
                    }
                },
                m = () => {
                    (f.A.removeChangeListener(c),
                        o?.off(C, h),
                        a?.destroy(),
                        (a = null),
                        (o = null),
                        (K.current = null),
                        (X.current = null),
                        s.clear());
                },
                v =
                    ((e = {
                        onConnection: (e) => {
                            (m(),
                                (a = new M(i, l, () => d.Ay.useReducedMotion, H)).setVisible(ed.current),
                                a.setFrame(ee.current),
                                (K.current = a),
                                (o = e),
                                (X.current = e),
                                f.A.addChangeListener(c),
                                e.on(C, h));
                        },
                        onDisconnect: (e) => {
                            let n = Y.current?.pointerId ?? $.current?.pointerId ?? Q.current?.pointerId;
                            ((Y.current = null),
                                ($.current = null),
                                (Q.current = null),
                                (Z.current = null),
                                null != et.current &&
                                    (et.current.window.clearInterval(et.current.id), (et.current = null)),
                                null != W.current && (W.current.hidden = !0),
                                null != n && i.hasPointerCapture(n) && i.releasePointerCapture(n),
                                m(),
                                A ||
                                    O.A.getActiveStreamKey() !== t ||
                                    ((0, T.w3)(null),
                                    (0, u.P0)({
                                        text: q.intl.string(e ? V.default.nDG2bK : V.default.qMPZVd),
                                        variant: "critical",
                                        toastKey: "stream-drawing-connection",
                                    })));
                        },
                    }),
                    (n = null),
                    {
                        retry: (r = (0, E.x)(en, ei, {
                            onConnection(t) {
                                let r, i;
                                (n?.release(),
                                    null == (r = w.get(t)) && ((r = { adapter: new x(t, ei), users: 0 }), w.set(t, r)),
                                    r.users++,
                                    (i = r),
                                    (n = {
                                        connection: r.adapter,
                                        release() {
                                            0 == --i.users && (i.adapter.dispose(), w.delete(t));
                                        },
                                    }),
                                    e.onConnection(n.connection));
                            },
                            onDisconnect(t) {
                                (e.onDisconnect(t), n?.release(), (n = null));
                            },
                        })).retry,
                        release() {
                            (r.release(), n?.release(), (n = null));
                        },
                    });
            return (
                (S.current = v),
                () => {
                    S.current = null;
                    let e = $.current;
                    (($.current = null),
                        e?.growing && o?.sendPoint({ ...e.point, sequence: e.point.sequence + 1, end: !0 }));
                    let t = Z.current;
                    (null == t || t.point.end || o?.sendPoint({ ...t.point, sequence: t.point.sequence + 1, end: !0 }),
                        (Z.current = null));
                    let n = Y.current;
                    (null != n && o?.sendPoint({ ...n.point, sequence: n.point.sequence + 1, end: !0 }),
                        (Y.current = null),
                        null != et.current && (et.current.window.clearInterval(et.current.id), (et.current = null)),
                        m(),
                        v.release());
                }
            );
        }, [en, ei, t, l, A]),
        i.useEffect(() => {
            A || eu !== t || null != X.current || (O.A.getActiveStreamKey() === eu && S.current?.retry());
        }, [eu, A, t, en, ei, l]));
    let ef = i.useCallback((e) => {
            X.current?.sendPoint(e) === !0 && O.A.getSession(e.streamKey)?.recordPoint(e);
        }, []),
        ep = i.useCallback(() => {
            (null != W.current && (W.current.hidden = !0), null != ei && K.current?.hideLocalCursor(BigInt(ei)));
            let e = Z.current;
            null == e ||
                e.point.end ||
                ((e.point = { ...e.point, sequence: e.point.sequence + 1, end: !0 }), ef(e.point));
        }, [ef, ei]);
    function eg(e, r) {
        let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (((k.current = { x: e, y: r }), !ec || null == n || null == ei || null != $.current)) return;
        let l = K.current?.normalize(e, r);
        null == l && ep();
        let a = Z.current,
            o = performance.now(),
            s = {
                streamKey: t,
                strokeId: a?.point.strokeId ?? (0, I.Uh)(),
                sequence: (a?.point.sequence ?? -1) + 1,
                ...(l ?? { x: 0, y: 0 }),
                ...n,
                color: em,
                kind: I.bS.Cursor,
                emoji: es,
                end: !1,
                outlineWhite: Y.current?.point.outlineWhite ?? a?.point.outlineWhite ?? F(b?.current ?? null),
            },
            u = B.current?.getBoundingClientRect();
        null != u &&
            K.current?.addCursor(BigInt(ei), s, er?.getAvatarURL(null, 32) ?? null, n, {
                x: e - u.left + 12 * ("pencil" === el),
                y: r - u.top + 12 * ("pencil" === el),
            });
        let c = W.current;
        if (
            (null != c &&
                null != u &&
                ((c.hidden = !1),
                c.style.setProperty(
                    "--custom-stream-drawing-pencil-x",
                    `${(B.current?.offsetLeft ?? 0) + e - u.left}px`,
                ),
                c.style.setProperty(
                    "--custom-stream-drawing-pencil-y",
                    `${(B.current?.offsetTop ?? 0) + r - u.top}px`,
                )),
            null != l)
        ) {
            if (!i && null != a && !a.point.end && (o - a.sentAt < 40 || (a.point.x === l.x && a.point.y === l.y)))
                return;
            ((Z.current = { point: s, sentAt: o }), ef(s));
        }
    }
    (i.useLayoutEffect(() => {
        _.current = () => {
            let e = k.current;
            null != e && Z.current?.point.end === !1 && eg(e.x, e.y, !0);
        };
    }),
        i.useEffect(() => {
            _.current();
        }, [el, es]));
    let eA = i.useCallback(
        function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                t = arguments.length > 1 ? arguments[1] : void 0,
                n = $.current;
            $.current = null;
            let r = Y.current,
                i = Q.current;
            ((Q.current = null),
                null != et.current && (et.current.window.clearInterval(et.current.id), (et.current = null)),
                (Y.current = null),
                null != r && ef({ ...r.point, sequence: r.point.sequence + 1, end: !0 }),
                null != n &&
                    (e
                        ? ef({
                              ...n.point,
                              sequence: n.point.sequence + 1,
                              kind: I.bS.Stamp,
                              stampSize: R(t ?? performance.now() - n.startedAt),
                              stampElapsed: void 0,
                          })
                        : n.growing && ef({ ...n.point, sequence: n.point.sequence + 1, end: !0 })));
            let l = r?.pointerId ?? i?.pointerId ?? n?.pointerId,
                a = B.current;
            null != l && a?.hasPointerCapture(l) && a.releasePointerCapture(l);
        },
        [ef],
    );
    function ev(e, t) {
        let n = Y.current;
        if (null == n) return;
        let r = K.current?.normalize(e, t);
        null != r && (n.point = { ...n.point, ...r });
    }
    return (
        i.useEffect(() => {
            eA(!1, void 0);
        }, [el, eo, n, eA]),
        i.useEffect(() => {
            if (!ec) return;
            let e = B.current?.ownerDocument.defaultView;
            if (null == e) return;
            let n = (e) => {
                    "Alt" === e.key && e.preventDefault();
                },
                r = (e) => {
                    "Escape" === e.key && (eA(!1, void 0), (0, T.w3)(null));
                },
                i = (e) => {
                    if (
                        e.defaultPrevented ||
                        e.isComposing ||
                        e.repeat ||
                        e.altKey ||
                        e.ctrlKey ||
                        e.metaKey ||
                        e.shiftKey
                    )
                        return;
                    let n = e.target;
                    if (n?.isContentEditable || n?.closest?.('input, textarea, select, [role="textbox"]') != null)
                        return;
                    let r = B.current,
                        i = k.current;
                    if (
                        null == r ||
                        null == i ||
                        null == X.current ||
                        r.ownerDocument.elementFromPoint(i.x, i.y) !== r ||
                        K.current?.normalize(i.x, i.y) == null
                    )
                        return;
                    let l = D.U.find((t) => {
                        let { hotkey: n } = t;
                        return n === e.key.toLowerCase();
                    });
                    null != l &&
                        (e.preventDefault(),
                        e.stopPropagation(),
                        "stamp" === l.tool && null == O.A.getEmoji()
                            ? T.vZ.dispatch("OPEN_STAMP_PICKER", { streamKey: t, ownerDocument: r.ownerDocument })
                            : (0, T.cW)(t, { tool: l.tool }));
                },
                l = () => {
                    ((k.current = null), eA(!1, void 0), ep());
                },
                a = (e) => {
                    let t = $.current;
                    t?.captureLost &&
                        e.pointerId === t.pointerId &&
                        0 === e.button &&
                        (eA(!0, e.timeStamp - t.pressedAt), (k.current = { x: e.clientX, y: e.clientY }), _.current());
                };
            return (
                e.addEventListener("pointerup", a, !0),
                e.addEventListener("blur", l),
                e.addEventListener("keydown", r),
                e.addEventListener("keydown", i, !0),
                e.addEventListener("keydown", n, !0),
                e.addEventListener("keyup", n, !0),
                () => {
                    (e.removeEventListener("pointerup", a, !0),
                        e.removeEventListener("blur", l),
                        e.removeEventListener("keydown", r),
                        e.removeEventListener("keydown", i, !0),
                        e.removeEventListener("keydown", n, !0),
                        e.removeEventListener("keyup", n, !0),
                        eA(!1, void 0),
                        ep());
                }
            );
        }, [ec, eA, ep, t]),
        i.useEffect(() => {
            let e = B.current;
            if (!ec || null == e) return;
            function t(e) {
                0 === e.button && (e.preventDefault(), e.stopPropagation());
            }
            let n = ["mousedown", "mouseup", "click", "dblclick"];
            for (let r of n) e.addEventListener(r, t);
            return () => {
                for (let r of n) e.removeEventListener(r, t);
                e.ownerDocument.activeElement === e && e.blur();
            };
        }, [ec]),
        (0, r.jsxs)("div", {
            ref: H,
            className: P.qd,
            children: [
                (0, r.jsx)("canvas", {
                    ref: B,
                    hidden: !v,
                    "aria-hidden": !ec,
                    "aria-label": q.intl.string(V.default.SdXXOA),
                    tabIndex: -1,
                    className: a()(P.Ji, { [P.pW]: ec, [P.Lw]: A }),
                    onPointerDown: (e) => {
                        if (
                            !ec ||
                            0 !== e.button ||
                            (e.currentTarget.focus({ preventScroll: !0 }),
                            null != Y.current || null != Q.current || null != $.current || null == n)
                        )
                            return;
                        (e.preventDefault(), e.stopPropagation());
                        let r = K.current;
                        if (null == r) return;
                        let i = r.normalize(e.clientX, e.clientY);
                        if (null == i || null == X.current) return;
                        if (e.altKey || "ping" === el) {
                            ((Q.current = { pointerId: e.pointerId }),
                                e.currentTarget.setPointerCapture(e.pointerId),
                                (function (e, r, i) {
                                    if (!ec || null == ei || null == n) return;
                                    let l = K.current?.normalize(e, r);
                                    null != l &&
                                        J.current.accept(BigInt(ei), i) &&
                                        ef({
                                            streamKey: t,
                                            strokeId: i,
                                            sequence: 0,
                                            ...l,
                                            ...n,
                                            color: em,
                                            end: !1,
                                            kind: I.bS.Ping,
                                            emoji: es,
                                            outlineWhite: F(b?.current ?? null),
                                        });
                                })(e.clientX, e.clientY, (0, I.Uh)()));
                            return;
                        }
                        if ("stamp" === el) {
                            if (null == es) return;
                            let r = performance.now(),
                                l = {
                                    streamKey: t,
                                    strokeId: (0, I.Uh)(),
                                    sequence: 0,
                                    ...i,
                                    ...n,
                                    color: em,
                                    end: !1,
                                    kind: I.bS.StampGrowing,
                                    stampSize: 16,
                                    stampElapsed: 0,
                                    emoji: es,
                                };
                            (eg(e.clientX, e.clientY, !0),
                                ($.current = {
                                    point: l,
                                    pointerId: e.pointerId,
                                    startedAt: r,
                                    pressedAt: e.nativeEvent.timeStamp,
                                    sentAt: r,
                                    growing: !1,
                                }),
                                e.currentTarget.setPointerCapture(e.pointerId));
                            let a = e.currentTarget.ownerDocument.defaultView;
                            (null != a &&
                                (et.current = {
                                    window: a,
                                    id: a.setInterval(() => {
                                        let e = $.current;
                                        if (null == e) return;
                                        let t = performance.now(),
                                            n = Math.max(0, Math.round(t - e.startedAt));
                                        if (n <= 150) return;
                                        let r = R(n);
                                        (e.growing && r === e.point.stampSize && t - e.sentAt < 500) ||
                                            ((e.growing = !0),
                                            (e.point = {
                                                ...e.point,
                                                sequence: e.point.sequence + 1,
                                                stampSize: r,
                                                stampElapsed: n,
                                            }),
                                            (e.sentAt = t),
                                            ef(e.point));
                                    }, 60),
                                }),
                                eg(e.clientX, e.clientY));
                            return;
                        }
                        let l = {
                            kind: I.bS.Stroke,
                            streamKey: t,
                            strokeId: (0, I.Uh)(),
                            sequence: 0,
                            ...i,
                            ...n,
                            color: em,
                            outlineWhite: F(b?.current ?? null),
                            end: !1,
                        };
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (Y.current = { point: l, pointerId: e.pointerId }),
                            ef(l));
                        let a = e.currentTarget.ownerDocument.defaultView;
                        (null != a &&
                            (et.current = {
                                window: a,
                                id: a.setInterval(() => {
                                    let e = Y.current;
                                    null != e &&
                                        ((e.point = { ...e.point, sequence: e.point.sequence + 1 }), ef(e.point));
                                }, I.Lr),
                            }),
                            eg(e.clientX, e.clientY));
                    },
                    onPointerEnter: (e) => {
                        eg(e.clientX, e.clientY);
                    },
                    onPointerLeave: () => {
                        ((k.current = null), ep());
                    },
                    onPointerMove: (e) => {
                        if (
                            (eg(e.clientX, e.clientY),
                            Q.current?.pointerId === e.pointerId || $.current?.pointerId === e.pointerId)
                        ) {
                            (e.preventDefault(), e.stopPropagation());
                            return;
                        }
                        let t = Y.current;
                        if (null == t || e.pointerId !== t.pointerId) return;
                        (e.preventDefault(), e.stopPropagation());
                        let n = e.nativeEvent.getCoalescedEvents?.();
                        if (null != n && n.length > 0) for (let e of n) ev(e.clientX, e.clientY);
                        else ev(e.clientX, e.clientY);
                    },
                    onPointerUp: (e) => {
                        if (
                            0 !== e.button ||
                            (Y.current?.pointerId !== e.pointerId &&
                                Q.current?.pointerId !== e.pointerId &&
                                $.current?.pointerId !== e.pointerId)
                        )
                            return;
                        (e.preventDefault(), e.stopPropagation(), ev(e.clientX, e.clientY));
                        let t = $.current;
                        (eA(!0, null == t ? void 0 : e.nativeEvent.timeStamp - t.pressedAt),
                            null != t && eg(e.clientX, e.clientY, !0));
                    },
                    onPointerCancel: (e) => {
                        let t = $.current;
                        (null == t || t.pointerId === e.pointerId) &&
                            (eA(!1, void 0), null != t && eg(e.clientX, e.clientY, !0));
                    },
                    onLostPointerCapture: (e) => {
                        let t = $.current;
                        if (null == t || t.pointerId === e.pointerId) {
                            if (null != t && 0 === e.buttons) {
                                t.captureLost = !0;
                                return;
                            }
                            (eA(!1, void 0), null != t && eg(e.clientX, e.clientY, !0));
                        }
                    },
                }),
                ec &&
                    "pencil" === el &&
                    (0, r.jsx)("span", {
                        ref: W,
                        className: P.OF,
                        hidden: !0,
                        "aria-hidden": !0,
                        children: (0, r.jsx)(c.PencilIcon, { size: "md", color: "currentColor" }),
                    }),
            ],
        })
    );
}
