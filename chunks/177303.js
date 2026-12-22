(n.d(t, { A: () => P }), n(321073));
var r = n(477900),
    i = n(582128),
    l = n(404598),
    s = n(855986),
    o = n(793574),
    a = n(688810),
    u = n(139286),
    d = n(594061),
    c = n(495867),
    h = n(661191),
    f = n(942875),
    g = n(796774),
    m = n(209932),
    p = n(316747),
    A = n(933204),
    y = n(805143),
    v = n(435558),
    x = n.n(v),
    w = n(939249);
function E(e, t, n) {
    return (n.y - e.y) * (t.x - e.x) > (t.y - e.y) * (n.x - e.x);
}
function b(e, t, n, r) {
    return E(e, n, r) !== E(t, n, r) && E(e, t, n) !== E(e, t, r);
}
var C = n(146587),
    N = n(229834);
function O(e) {
    let { className: t } = e;
    return (0, r.jsxs)("svg", {
        className: t,
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 48 48",
        children: [
            (0, r.jsx)("g", {
                filter: "url(#a)",
                children: (0, r.jsx)("path", {
                    d: "M30.4 8 24 14.4 17.6 8 16 9.6l6.4 6.4-6.4 6.4 1.6 1.6 6.4-6.4 6.4 6.4 1.6-1.6-6.4-6.4L32 9.6 30.4 8Z",
                    fill: "currentColor",
                }),
            }),
            (0, r.jsx)("defs", {
                children: (0, r.jsxs)("filter", {
                    id: "a",
                    x: "0",
                    y: "0",
                    width: "48",
                    height: "48",
                    filterUnits: "userSpaceOnUse",
                    colorInterpolationFilters: "sRGB",
                    children: [
                        (0, r.jsx)("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                        (0, r.jsx)("feColorMatrix", {
                            in: "SourceAlpha",
                            values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                            result: "hardAlpha",
                        }),
                        (0, r.jsx)("feOffset", { dy: "8" }),
                        (0, r.jsx)("feGaussianBlur", { stdDeviation: "8" }),
                        (0, r.jsx)("feColorMatrix", { values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0" }),
                        (0, r.jsx)("feBlend", { in2: "BackgroundImageFix", result: "effect1_dropShadow_605_72103" }),
                        (0, r.jsx)("feBlend", {
                            in: "SourceGraphic",
                            in2: "effect1_dropShadow_605_72103",
                            result: "shape",
                        }),
                    ],
                }),
            }),
        ],
    });
}
let _ = [
        { x: 0.5, y: 0.05 },
        { x: 0.95, y: 0.2 },
        { x: 1, y: 0.5 },
        { x: 0.95, y: 0.8 },
        { x: 0.5, y: 0.95 },
        { x: 0.05, y: 0.8 },
        { x: 0, y: 0.5 },
        { x: 0.05, y: 0.2 },
    ],
    D = _.length;
function I(e, t, n) {
    let r = e * t;
    return e > 0.5 ? r - n : e < 0.5 ? r : r - n / 2;
}
let S = i.memo(function (e) {
    let {
            wheelWidth: t,
            wheelHeight: n,
            itemWidth: l,
            itemHeight: s,
            showDeadZoneIndicator: o,
            activeItem: a,
            onItemSelect: u,
            onItemAction: d,
            interactive: c = !0,
            onClose: h,
            children: f,
        } = e,
        g = i.useRef(null),
        m = i.useRef([]),
        p = i.useRef(!1),
        A = i.useRef(null),
        [y, E] = i.useState(0),
        [S, j] = i.useState({ x: 0, y: 0 }),
        k = Math.abs(S.x) + Math.abs(S.y) > 0,
        T = i.useMemo(() => x().chunk(f, D), [f]),
        P = i.useCallback(
            (e, t) => {
                null == m.current[y] ? (m.current[y] = []) : (m.current[y][t] = e);
            },
            [y],
        ),
        R = i.useCallback(
            (e, t) => {
                ((A.current = t), u(D * e + t));
            },
            [u],
        ),
        L = i.useCallback(() => {
            ((A.current = null), u(null));
        }, [u]),
        M = i.useCallback(
            (e) => {
                (L(), (p.current = e));
            },
            [L],
        ),
        G = i.useCallback((e, t, n) => {
            let r, i, l;
            if (p.current) return void j({ x: 0, y: 0 });
            let s = { x: e.x - t.x, y: e.y - t.y },
                o = s.x < 0,
                a = s.y < 0,
                u =
                    ((r = Math.abs(s.x)),
                    (i = (180 / Math.PI) * Math.atan2(Math.abs(s.y), r)),
                    {
                        x: Math.max((l = n / 2 - 28.8) * Math.cos((2 * Math.PI * i) / 360), 0),
                        y: Math.max(l * Math.sin((2 * Math.PI * i) / 360), 0),
                    });
            j({
                x: (o ? Math.max(s.x, -u.x) : Math.min(s.x, u.x)) / 2,
                y: (a ? Math.max(s.y, -u.y) : Math.min(s.y, u.y)) / 2,
            });
        }, []),
        U = i.useCallback(
            (e) => {
                null != A.current && (e.preventDefault(), e.stopPropagation(), d?.(D * y + A.current));
            },
            [d, y],
        ),
        K = i.useMemo(
            () =>
                (0, v.throttle)((e) => {
                    var r;
                    let i;
                    if (null == g.current) return;
                    let l = g.current.getBoundingClientRect(),
                        s = { x: l.left + l.width / 2, y: l.top + l.height / 2 },
                        o = { x: e.clientX, y: e.clientY };
                    if ((G(o, s, Math.max(t, n)), p.current)) {
                        null != a && L();
                        return;
                    }
                    let u =
                        ((r = Math.max(t, n)),
                        (i = Math.sqrt(Math.pow(s.x - o.x, 2) + Math.pow(s.y - o.y, 2))),
                        { x: o.x + ((o.x - s.x) / i) * r, y: o.y + ((o.y - s.y) / i) * r });
                    for (let e = 0; e < m.current[y].length; e++) {
                        let t = m.current[y][e];
                        if (
                            null != t &&
                            (function (e, t, n) {
                                let r = { x: n.x, y: n.y },
                                    i = { x: n.x + n.width, y: n.y },
                                    l = { x: n.x, y: n.y + n.height },
                                    s = { x: n.x + n.width, y: n.y + n.height };
                                return b(e, t, r, i) || b(e, t, i, s) || b(e, t, s, l) || b(e, t, l, r);
                            })(s, u, t.getBoundingClientRect())
                        )
                            return void R(y, e);
                    }
                    L();
                }, 16),
            [a, G, L, R, y, n, t],
        ),
        B = i.useCallback(
            (e) => {
                if (!c) return;
                let t = y + (e.deltaY > 0 ? 1 : -1);
                t >= 0 &&
                    t < T.length &&
                    (null != A.current && (T[t].length > A.current ? R(t, A.current) : L()), E(t));
            },
            [c, y, T, R, L],
        ),
        W = i.useMemo(
            () =>
                T[y].map((e, i) => {
                    let o = _[i];
                    if (null == o) throw Error(`Too many items supplied ${f.length} expected max of ${_.length}`);
                    let a = I(o.x, t, l),
                        u = I(o.y, n, s);
                    return (0, r.jsx)(
                        "div",
                        {
                            ref: (e) => P(e, i),
                            className: N.Tj,
                            style: { left: a, top: u, width: l, height: s },
                            children: e,
                        },
                        i,
                    );
                }),
            [T, y, t, l, n, s, f.length, P],
        );
    return (0, r.jsx)(w.D, {
        className: N.Pw,
        onMouseMove: K,
        onWheel: B,
        onClick: U,
        children: (0, r.jsxs)("div", {
            ref: g,
            className: N._$,
            style: { width: t, height: n },
            children: [
                (0, r.jsxs)("svg", {
                    className: N.cA,
                    viewBox: "0 0 288 288",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [
                        (0, r.jsxs)("filter", {
                            id: "soundboard-wheel-background-shadow",
                            x: "0",
                            y: "0",
                            width: "288",
                            height: "288",
                            filterUnits: "userSpaceOnUse",
                            colorInterpolationFilters: "sRGB",
                            children: [
                                (0, r.jsx)("feFlood", { floodOpacity: "0", result: "BackgroundImageFix" }),
                                (0, r.jsx)("feColorMatrix", {
                                    in: "SourceAlpha",
                                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                                    result: "hardAlpha",
                                }),
                                (0, r.jsx)("feOffset", { dy: "8" }),
                                (0, r.jsx)("feGaussianBlur", { stdDeviation: "8" }),
                                (0, r.jsx)("feColorMatrix", { values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0" }),
                                (0, r.jsx)("feBlend", {
                                    in2: "BackgroundImageFix",
                                    result: "effect1_dropShadow_489_60382",
                                }),
                                (0, r.jsx)("feBlend", {
                                    in: "SourceGraphic",
                                    in2: "effect1_dropShadow_489_60382",
                                    result: "shape",
                                }),
                            ],
                        }),
                        (0, r.jsxs)("g", {
                            filter: "url(#soundboard-wheel-background-shadow)",
                            children: [
                                (0, r.jsx)("circle", {
                                    className: N.cA,
                                    cx: "144",
                                    cy: "144",
                                    r: "103.68",
                                    strokeWidth: "40.32",
                                }),
                                o &&
                                    (0, r.jsx)("circle", {
                                        className: N.u1,
                                        onMouseEnter: () => M(!0),
                                        onMouseLeave: () => M(!1),
                                        cx: 144,
                                        cy: 144,
                                        r: 28.8,
                                    }),
                                k && (0, r.jsx)("circle", { className: N.JV, cx: 144 + S.x, cy: 144 + S.y, r: 28.8 }),
                            ],
                        }),
                        o &&
                            (0, r.jsx)("circle", {
                                className: N.u1,
                                onMouseEnter: () => M(!0),
                                onMouseLeave: () => M(!1),
                                cx: 144,
                                cy: 144,
                                r: 28.8,
                                stroke: "none",
                            }),
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: N.gx,
                    children: [
                        o &&
                            (0, r.jsx)(w.D, {
                                className: N.$2,
                                onClick: h,
                                children: (0, r.jsx)(O, { className: N.$2 }),
                            }),
                        c && T.length > 1
                            ? (0, r.jsx)("div", { className: N.YB, children: C.intl.string(C.t["Xy+S02"]) })
                            : null,
                    ],
                }),
                W,
            ],
        }),
    });
});
var j = n(533491),
    k = n(980504),
    T = n(613967);
function P(e) {
    let {
            guildId: t,
            channel: n,
            width: v,
            height: x,
            keepOpen: w,
            interactive: E = !0,
            analyticsSource: b,
            onClose: C,
        } = e,
        N = (function (e) {
            let [t, n] = (0, s.yK)([m.A], () => [m.A.getSounds(), m.A.getFavorites()]);
            return i.useMemo(() => {
                let r = [],
                    i = [...e, "0"];
                function l(e, i) {
                    for (let l of t.get(e)?.sort((e, t) => h.default.compare(e.soundId, t.soundId)) ?? []) {
                        let e = n.has(l.soundId);
                        ((e && i) || (!e && !i)) && l.available && r.push(l);
                    }
                }
                return (i.forEach((e) => l(e, !0)), i.forEach((e) => l(e, !1)), r);
            }, [t, n, e]);
        })((0, y.Y)(n, !0)),
        O = i.useMemo(() => N.some(f.LS), [N]),
        _ = (0, A.T)(),
        D = i.useRef(null),
        [I, P] = i.useState(void 0),
        R = (0, s.bG)([c.A], () => c.A.getMediaSessionId()),
        { analyticsLocations: L } = (0, a.Ay)(o.A.SOUNDBOARD_WHEEL),
        M = i.useCallback(
            (e) => {
                ((0, p.Ak)(e, n.id, L), C());
            },
            [L, n.id, C],
        );
    (i.useEffect(() => {
        (g.E7(), d.bW.loadIfNecessary());
    }, []),
        i.useEffect(() => {
            0 === N.length && 0 === _.length && C();
        }, [N.length, _, C]),
        i.useEffect(
            () => () => {
                let e = D.current;
                w || null == e || M(e);
            },
            [w, M],
        ),
        (0, u.A)(
            {
                type: l.ImpressionTypes.POPOUT,
                name: l.ImpressionNames.SOUNDBOARD_POPOUT,
                properties: {
                    source: b,
                    guild_id: t,
                    media_session_id: R,
                    type: k.c4.WHEEL,
                    premium_default_sounds_shown: O,
                },
            },
            { disableTrack: !E },
        ));
    let G = i.useCallback((e) => {
            ((D.current = e), P(e?.soundId));
        }, []),
        U = i.useCallback(
            (e) => {
                if (null == e) return void G(null);
                let t = N[e];
                null != t && G(t);
            },
            [G, N],
        ),
        K = i.useCallback(
            (e) => {
                if (null == e) return;
                let t = N[e];
                null != t && M(t);
            },
            [N, M],
        ),
        B = i.useMemo(
            () =>
                N.map((e) =>
                    (0, r.jsx)(
                        j.Ay,
                        { interactive: E, className: T.a, sound: e, focused: I === e.soundId, channel: n },
                        e.soundId,
                    ),
                ),
            [I, n, E, N],
        );
    return 0 === N.length
        ? null
        : (0, r.jsx)(a.f5, {
              value: L,
              children: (0, r.jsx)(S, {
                  wheelWidth: v,
                  wheelHeight: x,
                  itemWidth: 96,
                  itemHeight: 52,
                  showDeadZoneIndicator: !w,
                  activeItem: I,
                  onItemSelect: U,
                  onItemAction: K,
                  onClose: C,
                  interactive: E,
                  children: B,
              }),
          });
}
