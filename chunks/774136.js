n.d(t, { A: () => H });
var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(317097),
    o = n(855986),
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
    E = n(654186),
    y = n(182667);
class I {
    senders = new Map();
    accept(e, t) {
        let n = this.senders.get(e);
        return (
            null == n && ((n = new Set()), this.senders.set(e, n)),
            !n.has(t) && (n.add(t), n.size > 256 && n.delete(n.values().next().value), !0)
        );
    }
}
var C = n(289208);
let S = "stream-drawing",
    b = new v.A("StreamDrawing");
class w extends A.A {
    transport;
    userId;
    sentPings = new I();
    receivedPings = new I();
    constructor(e, t) {
        (super(), (this.transport = e), (this.userId = t), e.on(S, this.receive), e.on(E.I.Failure, this.failure));
    }
    receive = (e, t) => {
        (t.kind !== C.bS.Ping || this.receivedPings.accept(e, t.strokeId)) && this.emit(S, e, t);
    };
    failure = (e) => b.error(e);
    sendPoint(e) {
        return (
            (e.kind !== C.bS.Ping || !!this.sentPings.accept(BigInt(this.userId), e.strokeId)) &&
            (this.emit(S, BigInt(this.userId), e), this.transport.send("sendStreamDrawing", e), !0)
        );
    }
    dispose() {
        (this.transport.off(S, this.receive), this.transport.off(E.I.Failure, this.failure));
    }
}
let x = new WeakMap();
var T = n(721326);
n(321073);
var _ = n(382730);
function R(e, t) {
    if (t || e >= 300) return 1;
    let n = Math.max(0, e / 300),
        i = [
            [0, 1],
            [0.35, 1.5],
            [0.7, 0.9],
            [1, 1],
        ];
    for (let e = 1; e < i.length; e++) {
        let [t, r] = i[e],
            [l, s] = i[e - 1];
        if (n <= t) return s + (r - s) * (1 - (1 - (n - l) / (t - l)) ** 3);
    }
    return 1;
}
function k(e) {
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
    constructor(e, t, n = () => !1, i = { current: null }) {
        ((this.canvas = e),
            (this.fit = t),
            (this.getReducedMotion = n),
            (this.imageHostRef = i),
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
        let i = performance.now();
        for (let [e, t] of this.trails) t.points[t.points.length - 1].expiresAt <= i && this.trails.delete(e);
        let r = e.toString() + ":" + t.strokeId,
            l = this.trails.get(r);
        if (null != l && (l.ended || t.sequence <= l.sequence)) return;
        if (null == l) {
            if (t.end) return;
            ((l = {
                sequence: -1,
                points: [],
                color: (0, a.Hl)(t.color),
                ended: !1,
                outlineWhite: t.outlineWhite ?? !1,
            }),
                this.trails.set(r, l));
        }
        for (l.sequence = t.sequence, l.ended = t.end; l.points.length > 1 && l.points[1].expiresAt <= i;)
            l.points.shift();
        let s = l.points[l.points.length - 1];
        if (
            ((t.end && null != s && s.x === t.x && s.y === t.y) ||
                l.points.push({ x: t.x, y: t.y, drawnAt: i, expiresAt: i + 5e3 }),
            t.end)
        )
            for (let e of l.points) e.drawnAt + 5e3 - 600 > i && (e.expiresAt = Math.max(e.expiresAt, i + 1500));
        this.wake();
    }
    addCursor(e, t, n, i, r) {
        null != i ? this.setFrame(i) : (this.frame = { width: t.width, height: t.height });
        let l = this.cursors.get(e);
        if (null == r && l?.point.strokeId === t.strokeId && l.point.sequence >= t.sequence) return;
        let s = (0, _.W)(t.emoji, !this.getReducedMotion()) ?? n,
            a = JSON.stringify(l?.point.emoji) === JSON.stringify(t.emoji) ? (l?.image ?? null) : null;
        (t.end ||
            null != a ||
            null == s ||
            (((a = this.canvas.ownerDocument.createElement("img")).onload = () => this.wake()), (a.src = s)),
            this.cursors.set(e, { point: t, time: performance.now(), image: a, localPosition: r }),
            this.wake());
    }
    addPing(e, t, n, i) {
        null != i ? this.setFrame(i) : (this.frame = { width: t.width, height: t.height });
        let r = this.cursors.get(e),
            l = (0, _.W)(t.emoji, !this.getReducedMotion()) ?? n,
            s = JSON.stringify(r?.point.emoji) === JSON.stringify(t.emoji) ? (r?.image ?? null) : null;
        null == s &&
            null != l &&
            (((s = this.canvas.ownerDocument.createElement("img")).onload = () => this.wake()), (s.src = l));
        let a = `${e}:${t.strokeId}`;
        if (this.pings.has(a)) return;
        let o = [...this.pings]
            .filter((t) => {
                let [, n] = t;
                return n.senderId === e;
            })
            .map((e) => {
                let [t] = e;
                return t;
            });
        (o.length >= 16 && this.pings.delete(o[0]),
            this.pings.set(a, { senderId: e, point: t, time: performance.now(), image: s }),
            this.wake());
    }
    addStamp(e, t, n, i) {
        let r = t.stampSize;
        if (null == r) return;
        let l = this.stampIds.get(e);
        if (l?.has(t.strokeId)) return;
        let s = `${e}:${t.strokeId}`,
            a = this.stamps.get(s);
        if (null != a && t.sequence <= a.point.sequence) return;
        if (t.kind === C.bS.StampGrowing && t.end) {
            (this.rememberStamp(e, t.strokeId), this.removeStamp(s), this.wake());
            return;
        }
        if (t.kind === C.bS.StampGrowing && null != a && null == a.growth) return;
        null != i ? this.setFrame(i) : (this.frame = { width: t.width, height: t.height });
        let o = performance.now(),
            u = this.cursors.get(e);
        null != u && (u.time = o);
        let c = null;
        if (t.kind === C.bS.StampGrowing) {
            if (null == t.stampElapsed) return;
            c = { fromSize: null == a ? 16 : this.getStampSize(a, o), size: r, receivedAt: o, elapsed: t.stampElapsed };
        }
        if (
            (t.kind !== C.bS.StampGrowing && this.rememberStamp(e, t.strokeId), null != a && this.stamps.get(s) === a)
        ) {
            ((a.growth = c),
                (a.size = r),
                (a.point = { ...t, x: a.point.x, y: a.point.y, emoji: a.point.emoji }),
                (a.time = o),
                (a.layer = null),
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
                time: o,
                image: null,
                layer: null,
                fallbackImage: h ? (u?.image ?? null) : null,
                growth: c,
                size: r,
            },
            f = (0, _.W)(t.emoji, !this.getReducedMotion(), 88) ?? n;
        (null != f &&
            ((m.image = this.canvas.ownerDocument.createElement("img")),
            (m.image.onload = () => {
                ((m.layer = null), this.wake());
            }),
            (m.image.src = f)),
            this.stamps.set(s, m),
            this.wake());
    }
    rememberStamp(e, t) {
        let n = this.stampIds.get(e) ?? new Set();
        (n.add(t), n.size > 256 && n.delete(n.values().next().value), this.stampIds.set(e, n));
    }
    getStampSize(e, t) {
        let n = e.growth;
        if (null == n) return e.size;
        let i = Math.min(1, Math.max(0, (t - n.receivedAt) / 60));
        return n.fromSize + (n.size - n.fromSize) * i;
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
            i = this.frame.height * t;
        return { rect: e, width: n, height: i, left: (e.width - n) / 2, top: (e.height - i) / 2 };
    }
    normalize(e, t) {
        let n = this.getBounds();
        if (null == n || n.width <= 0 || n.height <= 0) return null;
        let i = (e - n.rect.left - n.left) / n.width,
            r = (t - n.rect.top - n.top) / n.height;
        return i < 0 || r < 0 || i > 1 || r > 1 ? null : { x: i, y: r };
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
        let i = this.targetWindow.devicePixelRatio > 0 ? this.targetWindow.devicePixelRatio : 1,
            r = Math.round(n.rect.width * i),
            l = Math.round(n.rect.height * i);
        (this.canvas.width !== r && (this.canvas.width = r),
            this.canvas.height !== l && (this.canvas.height = l),
            e.setTransform(i, 0, 0, i, 0, 0),
            e.clearRect(0, 0, n.rect.width, n.rect.height),
            this.strokeCanvas.width !== r && (this.strokeCanvas.width = r),
            this.strokeCanvas.height !== l && (this.strokeCanvas.height = l),
            t.setTransform(i, 0, 0, i, 0, 0),
            (t.lineCap = "round"),
            (t.lineJoin = "round"));
        let s = performance.now();
        for (let [r, l] of this.trails) {
            if (l.points[l.points.length - 1].expiresAt <= s) {
                this.trails.delete(r);
                continue;
            }
            for (; l.points.length > 1 && l.points[1].expiresAt <= s;) l.points.shift();
            let a = l.points[0],
                o = l.points[1],
                u = null != o && a.expiresAt < s ? (s - a.expiresAt) / (o.expiresAt - a.expiresAt) : 0,
                c = a.x + (null != o ? (o.x - a.x) * u : 0),
                d = a.y + (null != o ? (o.y - a.y) * u : 0);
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
                l.points.every((e) => e.x === a.x && e.y === a.y) &&
                    (t.beginPath(),
                    t.arc(n.left + a.x * n.width, n.top + a.y * n.height, 3, 0, 2 * Math.PI),
                    (t.fillStyle = l.outlineWhite ? "#ffffff" : "#000000"),
                    t.fill(),
                    t.beginPath(),
                    t.arc(n.left + a.x * n.width, n.top + a.y * n.height, 1.5, 0, 2 * Math.PI),
                    (t.fillStyle = l.color),
                    t.fill()),
                this.fadeTail(t, l, n, s, i),
                (e.globalAlpha = 1),
                e.drawImage(this.strokeCanvas, 0, 0, n.rect.width, n.rect.height));
        }
        e.globalAlpha = 1;
        let o = new Set();
        for (let [t, r] of this.stamps) {
            null != r.growth &&
                s - r.growth.receivedAt >= 1500 &&
                (this.rememberStamp(r.senderId, r.point.strokeId),
                (r.time = r.growth.receivedAt + 1500),
                (r.size = r.growth.size),
                (r.point = { ...r.point, stampSize: r.size }),
                (r.growth = null),
                (r.layer = null));
            let l = r.time + 5e3 - s;
            if (null == r.growth && l <= 0) {
                this.removeStamp(t);
                continue;
            }
            let a = null != r.growth ? 1 : Math.min(1, l / 600),
                u = n.left + r.point.x * n.width,
                c = n.top + r.point.y * n.height,
                d = this.getStampSize(r, s),
                h = d / 16,
                m = r.image?.complete && r.image.naturalWidth > 0 ? r.image : (r.fallbackImage ?? r.image);
            if (null != r.point.emoji && (!m?.complete || 0 === m.naturalWidth)) continue;
            let f = (null == m || m === r.image) && this.canAnimateEmoji(r.point, r.image);
            if (((e.globalAlpha = a), null != r.growth)) {
                let t = (function (e, t, n, i) {
                    if (i || n <= 16) return { x: 0, y: 0, rotation: 0 };
                    let r = 0;
                    for (let t = 0; t < e.length; t++) r = (31 * r + e.charCodeAt(t)) >>> 0;
                    let l = r % 360,
                        s = Math.min(1, Math.max(0, (n - 16) / 72));
                    return {
                        x: 0.6 * Math.sin(l + (t / 1e3) * Math.PI * 26) * s,
                        y: 0.6 * Math.cos(l + (t / 1e3) * Math.PI * 34) * s,
                        rotation: (Math.PI / 60) * Math.sin(l + (t / 1e3) * Math.PI * 20) * s,
                    };
                })(r.point.strokeId, r.growth.elapsed + s - r.growth.receivedAt, d, this.getReducedMotion());
                f
                    ? this.drawAvatar(e, r.point, m, { x: u + t.x, y: c + t.y, scale: h, rotation: t.rotation })
                    : (e.save(),
                      e.translate(u + t.x, c + t.y),
                      0 !== t.rotation && e.rotate(t.rotation),
                      this.drawAvatar(e, r.point, m, { x: 0, y: 0, scale: h, animate: !1 }),
                      e.restore());
            } else if (f) this.drawAvatar(e, r.point, m, { x: u, y: c, scale: h, opacity: a });
            else {
                let t = Math.ceil(d / 24),
                    n = d + 2 * t,
                    l = Math.ceil(n * i);
                if (null == r.layer || r.layer.width !== l) {
                    ((r.layer = this.canvas.ownerDocument.createElement("canvas")),
                        (r.layer.width = r.layer.height = l));
                    let e = r.layer.getContext("2d");
                    null != e &&
                        (e.setTransform(i, 0, 0, i, 0, 0),
                        this.drawAvatar(e, r.point, m, { x: n / 2, y: n / 2, scale: h, animate: !1 }));
                }
                ((e.globalAlpha = a), e.drawImage(r.layer, u - n / 2, c - n / 2, n, n));
            }
            null != r.growth && (null == r.point.emoji || (m?.complete && m.naturalWidth > 0)) && o.add(r.senderId);
        }
        e.globalAlpha = 1;
        let u = this.getReducedMotion(),
            c = new Map();
        for (let [t, i] of this.pings) {
            let r = (s - i.time) / 600;
            if (r >= 1) {
                this.pings.delete(t);
                continue;
            }
            c.set(i.senderId, i);
            let l = n.left + i.point.x * n.width,
                o = n.top + i.point.y * n.height,
                d = u ? 14 : 8 + 22 * (1 - (1 - r) ** 3);
            ((e.globalAlpha = 1 - r),
                e.beginPath(),
                e.arc(l, o, d, 0, 2 * Math.PI),
                (e.lineWidth = 4),
                (e.strokeStyle = i.point.outlineWhite ? "#ffffff" : "#000000"),
                e.stroke(),
                (e.lineWidth = 2),
                (e.strokeStyle = (0, a.Hl)(i.point.color)),
                e.stroke());
        }
        for (let [t, i] of ((e.globalAlpha = 1), this.cursors)) {
            if (null == i.localPosition && s - i.time >= 2500) {
                this.cursors.delete(t);
                continue;
            }
            if (i.point.end || o.has(t)) continue;
            let r = i.localPosition?.x ?? n.left + i.point.x * n.width,
                l = i.localPosition?.y ?? n.top + i.point.y * n.height,
                a = c.get(t),
                d = null != a ? R(s - a.time, u) : 1;
            (this.drawAvatar(e, a?.point ?? i.point, null != a ? a.image : i.image, {
                x: r,
                y: l,
                scale: d,
                opacity: null == a && null != i.point.emoji ? 0.66 : 1,
            }),
                c.delete(t));
        }
        for (let t of c.values())
            this.drawAvatar(e, t.point, t.image, {
                x: n.left + t.point.x * n.width,
                y: n.top + t.point.y * n.height,
                scale: R(s - t.time, u),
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
    drawAvatar(e, t, n, i) {
        let { x: r, y: l, scale: s } = i,
            o = (t.emoji, 16 * s);
        if (!1 !== i.animate && this.canAnimateEmoji(t, n) && null != n && null != this.imageHost) {
            (this.animatedImages.has(n) || this.imageHost.append(n),
                this.animatedImages.add(n),
                (n.className = P.oG),
                (n.alt = ""),
                n.setAttribute("aria-hidden", "true"),
                (n.hidden = !1),
                (n.style.opacity = String(i.opacity ?? 1)),
                n.style.setProperty("--custom-stream-drawing-emoji-rotation", `${i.rotation ?? 0}rad`));
            let e = "fixed" === this.targetWindow.getComputedStyle(this.canvas).position;
            n.classList.toggle(P.nz, e);
            let t = this.canvas.getBoundingClientRect();
            (n.style.setProperty("--custom-stream-drawing-emoji-x", `${(e ? t.left : this.canvas.offsetLeft) + r}px`),
                n.style.setProperty("--custom-stream-drawing-emoji-y", `${(e ? t.top : this.canvas.offsetTop) + l}px`),
                n.style.setProperty("--custom-stream-drawing-emoji-size", `${o}px`));
            return;
        }
        if (null != t.emoji) {
            n?.complete &&
                n.naturalWidth > 0 &&
                (e.save(), (e.globalAlpha *= i.opacity ?? 1), e.drawImage(n, r - o / 2, l - o / 2, o, o), e.restore());
            return;
        }
        (e.save(),
            e.beginPath(),
            e.arc(r, l, o / 2, 0, 2 * Math.PI),
            (e.fillStyle = (0, a.Hl)(t.color)),
            e.fill(),
            e.clip(),
            n?.complete && n.naturalWidth > 0 && e.drawImage(n, r - o / 2, l - o / 2, o, o),
            e.restore(),
            e.beginPath(),
            e.arc(r, l, o / 2, 0, 2 * Math.PI),
            (e.lineWidth = o / 12),
            (e.strokeStyle = t.outlineWhite ? "#ffffff" : "#000000"),
            e.stroke());
    }
    fadeTail(e, t, n, i, r) {
        let l = i + 600;
        if (t.points[0].expiresAt >= l) return;
        let s = t.points.map((e) => ({ x: n.left + e.x * n.width, y: n.top + e.y * n.height, expiresAt: e.expiresAt }));
        if (s.length > 1 && s[0].expiresAt < i) {
            let e = s[0],
                t = s[1],
                n = (i - e.expiresAt) / (t.expiresAt - e.expiresAt);
            s[0] = { x: e.x + (t.x - e.x) * n, y: e.y + (t.y - e.y) * n, expiresAt: i };
        }
        let a = s.filter((e) => e.expiresAt <= l),
            o = s[a.length],
            u = a[a.length - 1];
        if (null != o && null != u) {
            let e = (l - u.expiresAt) / (o.expiresAt - u.expiresAt);
            a.push({ x: u.x + (o.x - u.x) * e, y: u.y + (o.y - u.y) * e, expiresAt: l });
        }
        let c = Math.max(0, Math.floor(Math.min(...a.map((e) => e.x)) - 4)),
            d = Math.max(0, Math.floor(Math.min(...a.map((e) => e.y)) - 4)),
            h = Math.min(n.rect.width, Math.ceil(Math.max(...a.map((e) => e.x)) + 4)),
            m = Math.min(n.rect.height, Math.ceil(Math.max(...a.map((e) => e.y)) + 4));
        if (h <= c || m <= d) return;
        let f = Math.min(r, 512 / (h - c), 512 / (m - d)),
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
            let t = Math.round(255 * Math.max(0, Math.min(1, (e - i) / 600)));
            return `rgb(${t}, ${t}, ${t})`;
        };
        for (let e = 0; e < s.length; e++) {
            let t = s[e];
            if (t.expiresAt >= l) {
                for (let n of ((A.strokeStyle = "#ffffff"), A.beginPath(), A.moveTo(t.x, t.y), s.slice(e + 1)))
                    A.lineTo(n.x, n.y);
                A.stroke();
                break;
            }
            let n = s[e + 1] ?? t,
                i = A.createLinearGradient(t.x, t.y, n.x, n.y);
            (i.addColorStop(0, v(t.expiresAt)),
                t.expiresAt < l &&
                    n.expiresAt > l &&
                    i.addColorStop((l - t.expiresAt) / (n.expiresAt - t.expiresAt), "#ffffff"),
                i.addColorStop(1, v(n.expiresAt)),
                (A.strokeStyle = i),
                A.beginPath(),
                A.moveTo(t.x, t.y),
                A.lineTo(n.x, n.y),
                t.x === n.x && t.y === n.y
                    ? ((A.fillStyle = v(n.expiresAt)), A.arc(n.x, n.y, A.lineWidth / 2, 0, 2 * Math.PI), A.fill())
                    : A.stroke());
        }
        let E = A.getImageData(0, 0, p, g);
        for (let e = 0; e < E.data.length; e += 4)
            ((E.data[e + 3] = E.data[e]), (E.data[e] = E.data[e + 1] = E.data[e + 2] = 255));
        (A.putImageData(E, 0, 0),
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
let z = new I(),
    G = "mention2";
function W(e) {
    let t = e / 255;
    return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function V(e) {
    if (null == e || e.readyState < 2 || 0 === e.videoWidth || 0 === e.videoHeight) return !1;
    try {
        let t = e.ownerDocument.createElement("canvas");
        ((t.width = 16), (t.height = 16));
        let n = t.getContext("2d", { willReadFrequently: !0 });
        if (null == n) return !1;
        n.drawImage(e, 0, 0, 16, 16);
        let { data: i } = n.getImageData(0, 0, 16, 16),
            r = 0;
        for (let e = 0; e < i.length; e += 4) r += 0.2126 * W(i[e]) + 0.7152 * W(i[e + 1]) + 0.0722 * W(i[e + 2]);
        return r / 256 < 0.179;
    } catch {
        return !1;
    }
}
var F = n(461571),
    q = n(146587);
let H = r.memo(function (e) {
    let t = (0, g.BC)(e.streamKey),
        n = (0, o.bG)([O.A], () => O.A.isStreamDrawingAllowed(e.streamKey), [e.streamKey]);
    return t && n ? (0, i.jsx)(B, { ...e }) : null;
});
function B(e) {
    let { streamKey: t, dimensions: n, fit: l = "contain", overlay: A = !1, visible: v = !0, videoRef: E } = e,
        b = r.useRef(null),
        _ = r.useRef(null),
        R = r.useRef(() => {}),
        W = r.useRef(null),
        H = r.useRef(null),
        B = r.useRef(null),
        K = r.useRef(null),
        X = r.useRef(null),
        Y = r.useRef(null),
        $ = r.useRef(null),
        J = r.useRef(new I()),
        Z = r.useRef(null),
        Q = r.useRef(null),
        ee = r.useRef(n),
        et = r.useRef(null),
        { rtc: en, user: ei } = (0, o.cf)([m.A, p.default], () => ({
            rtc: m.A.isConnected() ? m.A.getRTCConnection() : null,
            user: p.default.getCurrentUser(),
        })),
        er = ei?.id,
        el = (0, o.bG)([O.A], () => O.A.getSelectedTool()),
        es = (0, o.bG)([O.A], () => O.A.getEmoji()),
        ea = (0, o.bG)([O.A], () => O.A.getColor()),
        eo = "stamp" === el ? es : void 0,
        eu = (0, o.bG)([O.A], () => O.A.getActiveStreamKey()),
        ec = v && !A && eu === t,
        ed = r.useRef(v);
    r.useLayoutEffect(() => {
        ((ed.current = v), K.current?.setVisible(v));
    }, [v]);
    let eh = (0, h.Ay)(ei?.getAvatarURL(null, 80), "#ffffff", !1),
        em = ea ?? (0, a.LX)(eh);
    (r.useEffect(() => {
        ee.current = n;
        let e = Y.current;
        ((Y.current = null),
            null != et.current && (et.current.window.clearInterval(et.current.id), (et.current = null)));
        let t = B.current;
        (null != e && t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId),
            K.current?.setFrame(n));
    }, [n]),
        r.useEffect(() => {
            var e;
            let n,
                i,
                r = B.current;
            if (null == r || null == en || null == er) return;
            let s = null,
                a = null,
                o = new Set(),
                c = () => {
                    for (let e of o) f.A.isBlockedOrIgnored(e.toString()) && (s?.removeSender(e), o.delete(e));
                },
                h = (e, n) => {
                    if (null == s || n.streamKey !== t || !(0, g.EG)(t) || f.A.isBlockedOrIgnored(e.toString())) return;
                    o.add(e);
                    let i = p.default.getUser(e.toString());
                    switch (n.kind) {
                        case C.bS.Stamp:
                        case C.bS.StampGrowing:
                            s.addStamp(e, n, i?.getAvatarURL(null, 32) ?? null, ee.current);
                            break;
                        case C.bS.Ping:
                            var r;
                            (s.addPing(e, n, i?.getAvatarURL(null, 32) ?? null, ee.current),
                                ed.current &&
                                    !A &&
                                    ((r = n.strokeId),
                                    !z.accept(e, r) ||
                                        j.Ay.isSelfDeaf() ||
                                        L.A.isSoundDisabled(G) ||
                                        (0, N.Ak)(G, 0.14, void 0, void 0, { outputChannel: U.a.VOICE })));
                            break;
                        case C.bS.Cursor:
                            if (e.toString() === er && !A) return;
                            s.addCursor(e, n, i?.getAvatarURL(null, 32) ?? null, ee.current);
                            break;
                        case C.bS.Stroke:
                            s.add(e, n, ee.current);
                    }
                },
                m = () => {
                    (f.A.removeChangeListener(c),
                        a?.off(S, h),
                        s?.destroy(),
                        (s = null),
                        (a = null),
                        (K.current = null),
                        (X.current = null),
                        o.clear());
                },
                v =
                    ((e = {
                        onConnection: (e) => {
                            (m(),
                                (s = new M(r, l, () => d.Ay.useReducedMotion, H)).setVisible(ed.current),
                                s.setFrame(ee.current),
                                (K.current = s),
                                (a = e),
                                (X.current = e),
                                f.A.addChangeListener(c),
                                e.on(S, h));
                        },
                        onDisconnect: (e) => {
                            let n = Y.current?.pointerId ?? $.current?.pointerId ?? Z.current?.pointerId;
                            ((Y.current = null),
                                ($.current = null),
                                (Z.current = null),
                                (Q.current = null),
                                null != et.current &&
                                    (et.current.window.clearInterval(et.current.id), (et.current = null)),
                                null != W.current && (W.current.hidden = !0),
                                null != n && r.hasPointerCapture(n) && r.releasePointerCapture(n),
                                m(),
                                A ||
                                    O.A.getActiveStreamKey() !== t ||
                                    ((0, T.w3)(null),
                                    (0, u.P0)({
                                        text: q.intl.string(e ? F.default.nDG2bK : F.default.qMPZVd),
                                        variant: "critical",
                                        toastKey: "stream-drawing-connection",
                                    })));
                        },
                    }),
                    (n = null),
                    {
                        retry: (i = (0, y.x)(en, er, {
                            onConnection(t) {
                                let i, r;
                                (n?.release(),
                                    null == (i = x.get(t)) && ((i = { adapter: new w(t, er), users: 0 }), x.set(t, i)),
                                    i.users++,
                                    (r = i),
                                    (n = {
                                        connection: i.adapter,
                                        release() {
                                            0 == --r.users && (r.adapter.dispose(), x.delete(t));
                                        },
                                    }),
                                    e.onConnection(n.connection));
                            },
                            onDisconnect(t) {
                                (e.onDisconnect(t), n?.release(), (n = null));
                            },
                        })).retry,
                        release() {
                            (i.release(), n?.release(), (n = null));
                        },
                    });
            return (
                (b.current = v),
                () => {
                    b.current = null;
                    let e = $.current;
                    (($.current = null),
                        e?.growing && a?.sendPoint({ ...e.point, sequence: e.point.sequence + 1, end: !0 }));
                    let t = Q.current;
                    (null == t || t.point.end || a?.sendPoint({ ...t.point, sequence: t.point.sequence + 1, end: !0 }),
                        (Q.current = null));
                    let n = Y.current;
                    (null != n && a?.sendPoint({ ...n.point, sequence: n.point.sequence + 1, end: !0 }),
                        (Y.current = null),
                        null != et.current && (et.current.window.clearInterval(et.current.id), (et.current = null)),
                        m(),
                        v.release());
                }
            );
        }, [en, er, t, l, A]),
        r.useEffect(() => {
            A || eu !== t || null != X.current || (O.A.getActiveStreamKey() === eu && b.current?.retry());
        }, [eu, A, t, en, er, l]));
    let ef = r.useCallback((e) => {
            X.current?.sendPoint(e) === !0 && O.A.getSession(e.streamKey)?.recordPoint(e);
        }, []),
        ep = r.useCallback(() => {
            (null != W.current && (W.current.hidden = !0), null != er && K.current?.hideLocalCursor(BigInt(er)));
            let e = Q.current;
            null == e ||
                e.point.end ||
                ((e.point = { ...e.point, sequence: e.point.sequence + 1, end: !0 }), ef(e.point));
        }, [ef, er]);
    function eg(e, i) {
        let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (((_.current = { x: e, y: i }), !ec || null == n || null == er || null != $.current)) return;
        let l = K.current?.normalize(e, i);
        null == l && ep();
        let s = Q.current,
            a = performance.now(),
            o = {
                streamKey: t,
                strokeId: s?.point.strokeId ?? (0, C.Uh)(),
                sequence: (s?.point.sequence ?? -1) + 1,
                ...(l ?? { x: 0, y: 0 }),
                ...n,
                color: em,
                kind: C.bS.Cursor,
                emoji: eo,
                end: !1,
                outlineWhite: Y.current?.point.outlineWhite ?? s?.point.outlineWhite ?? V(E?.current ?? null),
            },
            u = B.current?.getBoundingClientRect();
        null != u &&
            K.current?.addCursor(BigInt(er), o, ei?.getAvatarURL(null, 32) ?? null, n, {
                x: e - u.left + 12 * ("pencil" === el),
                y: i - u.top + 12 * ("pencil" === el),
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
                    `${(B.current?.offsetTop ?? 0) + i - u.top}px`,
                )),
            null != l)
        ) {
            if (!r && null != s && !s.point.end && (a - s.sentAt < 40 || (s.point.x === l.x && s.point.y === l.y)))
                return;
            ((Q.current = { point: o, sentAt: a }), ef(o));
        }
    }
    (r.useLayoutEffect(() => {
        R.current = () => {
            let e = _.current;
            null != e && Q.current?.point.end === !1 && eg(e.x, e.y, !0);
        };
    }),
        r.useEffect(() => {
            R.current();
        }, [el, eo]));
    let eA = r.useCallback(
        function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                t = arguments.length > 1 ? arguments[1] : void 0,
                n = $.current;
            $.current = null;
            let i = Y.current,
                r = Z.current;
            ((Z.current = null),
                null != et.current && (et.current.window.clearInterval(et.current.id), (et.current = null)),
                (Y.current = null),
                null != i && ef({ ...i.point, sequence: i.point.sequence + 1, end: !0 }),
                null != n &&
                    (e
                        ? ef({
                              ...n.point,
                              sequence: n.point.sequence + 1,
                              kind: C.bS.Stamp,
                              stampSize: k(t ?? performance.now() - n.startedAt),
                              stampElapsed: void 0,
                          })
                        : n.growing && ef({ ...n.point, sequence: n.point.sequence + 1, end: !0 })));
            let l = i?.pointerId ?? r?.pointerId ?? n?.pointerId,
                s = B.current;
            null != l && s?.hasPointerCapture(l) && s.releasePointerCapture(l);
        },
        [ef],
    );
    function ev(e, t) {
        let n = Y.current;
        if (null == n) return;
        let i = K.current?.normalize(e, t);
        null != i && (n.point = { ...n.point, ...i });
    }
    return (
        r.useEffect(() => {
            eA(!1, void 0);
        }, [el, ea, n, eA]),
        r.useEffect(() => {
            if (!ec) return;
            let e = B.current?.ownerDocument.defaultView;
            if (null == e) return;
            let n = (e) => {
                    "Alt" === e.key && e.preventDefault();
                },
                i = (e) => {
                    "Escape" === e.key && (eA(!1, void 0), (0, T.w3)(null));
                },
                r = (e) => {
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
                    let i = B.current,
                        r = _.current;
                    if (
                        null == i ||
                        null == r ||
                        null == X.current ||
                        i.ownerDocument.elementFromPoint(r.x, r.y) !== i ||
                        K.current?.normalize(r.x, r.y) == null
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
                            ? T.vZ.dispatch("OPEN_STAMP_PICKER", { streamKey: t, ownerDocument: i.ownerDocument })
                            : (0, T.cW)(t, { tool: l.tool }));
                },
                l = () => {
                    ((_.current = null), eA(!1, void 0), ep());
                },
                s = (e) => {
                    let t = $.current;
                    t?.captureLost &&
                        e.pointerId === t.pointerId &&
                        0 === e.button &&
                        (eA(!0, e.timeStamp - t.pressedAt), (_.current = { x: e.clientX, y: e.clientY }), R.current());
                };
            return (
                e.addEventListener("pointerup", s, !0),
                e.addEventListener("blur", l),
                e.addEventListener("keydown", i),
                e.addEventListener("keydown", r, !0),
                e.addEventListener("keydown", n, !0),
                e.addEventListener("keyup", n, !0),
                () => {
                    (e.removeEventListener("pointerup", s, !0),
                        e.removeEventListener("blur", l),
                        e.removeEventListener("keydown", i),
                        e.removeEventListener("keydown", r, !0),
                        e.removeEventListener("keydown", n, !0),
                        e.removeEventListener("keyup", n, !0),
                        eA(!1, void 0),
                        ep());
                }
            );
        }, [ec, eA, ep, t]),
        r.useEffect(() => {
            let e = B.current;
            if (!ec || null == e) return;
            function t(e) {
                0 === e.button && (e.preventDefault(), e.stopPropagation());
            }
            let n = ["mousedown", "mouseup", "click", "dblclick"];
            for (let i of n) e.addEventListener(i, t);
            return () => {
                for (let i of n) e.removeEventListener(i, t);
                e.ownerDocument.activeElement === e && e.blur();
            };
        }, [ec]),
        (0, i.jsxs)("div", {
            ref: H,
            className: P.qd,
            children: [
                (0, i.jsx)("canvas", {
                    ref: B,
                    hidden: !v,
                    "aria-hidden": !ec,
                    "aria-label": q.intl.string(F.default.SdXXOA),
                    tabIndex: -1,
                    className: s()(P.Ji, { [P.pW]: ec, [P.Lw]: A }),
                    onPointerDown: (e) => {
                        if (
                            !ec ||
                            0 !== e.button ||
                            (e.currentTarget.focus({ preventScroll: !0 }),
                            null != Y.current || null != Z.current || null != $.current || null == n)
                        )
                            return;
                        (e.preventDefault(), e.stopPropagation());
                        let i = K.current;
                        if (null == i) return;
                        let r = i.normalize(e.clientX, e.clientY);
                        if (null == r || null == X.current) return;
                        if (e.altKey || "ping" === el) {
                            ((Z.current = { pointerId: e.pointerId }),
                                e.currentTarget.setPointerCapture(e.pointerId),
                                (function (e, i, r) {
                                    if (!ec || null == er || null == n) return;
                                    let l = K.current?.normalize(e, i);
                                    null != l &&
                                        J.current.accept(BigInt(er), r) &&
                                        ef({
                                            streamKey: t,
                                            strokeId: r,
                                            sequence: 0,
                                            ...l,
                                            ...n,
                                            color: em,
                                            end: !1,
                                            kind: C.bS.Ping,
                                            emoji: eo,
                                            outlineWhite: V(E?.current ?? null),
                                        });
                                })(e.clientX, e.clientY, (0, C.Uh)()));
                            return;
                        }
                        if ("stamp" === el) {
                            if (null == eo) return;
                            let i = performance.now(),
                                l = {
                                    streamKey: t,
                                    strokeId: (0, C.Uh)(),
                                    sequence: 0,
                                    ...r,
                                    ...n,
                                    color: em,
                                    end: !1,
                                    kind: C.bS.StampGrowing,
                                    stampSize: 16,
                                    stampElapsed: 0,
                                    emoji: eo,
                                };
                            (eg(e.clientX, e.clientY, !0),
                                ($.current = {
                                    point: l,
                                    pointerId: e.pointerId,
                                    startedAt: i,
                                    pressedAt: e.nativeEvent.timeStamp,
                                    sentAt: i,
                                    growing: !1,
                                }),
                                e.currentTarget.setPointerCapture(e.pointerId));
                            let s = e.currentTarget.ownerDocument.defaultView;
                            (null != s &&
                                (et.current = {
                                    window: s,
                                    id: s.setInterval(() => {
                                        let e = $.current;
                                        if (null == e) return;
                                        let t = performance.now(),
                                            n = Math.max(0, Math.round(t - e.startedAt));
                                        if (n <= 150) return;
                                        let i = k(n);
                                        (e.growing && i === e.point.stampSize && t - e.sentAt < 500) ||
                                            ((e.growing = !0),
                                            (e.point = {
                                                ...e.point,
                                                sequence: e.point.sequence + 1,
                                                stampSize: i,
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
                            kind: C.bS.Stroke,
                            streamKey: t,
                            strokeId: (0, C.Uh)(),
                            sequence: 0,
                            ...r,
                            ...n,
                            color: em,
                            outlineWhite: V(E?.current ?? null),
                            end: !1,
                        };
                        (e.currentTarget.setPointerCapture(e.pointerId),
                            (Y.current = { point: l, pointerId: e.pointerId }),
                            ef(l));
                        let s = e.currentTarget.ownerDocument.defaultView;
                        (null != s &&
                            (et.current = {
                                window: s,
                                id: s.setInterval(() => {
                                    let e = Y.current;
                                    null != e &&
                                        ((e.point = { ...e.point, sequence: e.point.sequence + 1 }), ef(e.point));
                                }, C.Lr),
                            }),
                            eg(e.clientX, e.clientY));
                    },
                    onPointerEnter: (e) => {
                        eg(e.clientX, e.clientY);
                    },
                    onPointerLeave: () => {
                        ((_.current = null), ep());
                    },
                    onPointerMove: (e) => {
                        if (
                            (eg(e.clientX, e.clientY),
                            Z.current?.pointerId === e.pointerId || $.current?.pointerId === e.pointerId)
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
                                Z.current?.pointerId !== e.pointerId &&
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
                    (0, i.jsx)("span", {
                        ref: W,
                        className: P.OF,
                        hidden: !0,
                        "aria-hidden": !0,
                        children: (0, i.jsx)(c.PencilIcon, { size: "md", color: "currentColor" }),
                    }),
            ],
        })
    );
}
