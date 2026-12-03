s.d(t, { yh: () => I, rF: () => h, yC: () => g, V1: () => v });
var n,
    r,
    a,
    i,
    l = s(477900),
    o = s(582128),
    c = s(503698),
    u = s.n(c),
    d = s(156150),
    E = s(615300),
    m = s(544048),
    _ = s(844222),
    N = s(384494),
    A = s(837508),
    p =
        (((n = p || {}).NORMAL = "normal"),
        (n.SPEED_START = "speed_start"),
        (n.SPEED_LOOP = "speed_loop"),
        (n.FINISH = "finish"),
        (n.IDLE = "idle"),
        n);
let T = {
    normal: { BEG: 0, END: 600, shouldForcePlayAfter: !0 },
    speed_start: { BEG: 601, END: 636 },
    speed_loop: { BEG: 637, END: 668 },
    finish: { BEG: 669, END: 870 },
    idle: { BEG: 871, END: 878 },
};
class I extends o.PureComponent {
    static Scenes = p;
    static getNextScene(e) {
        switch (e) {
            case I.Scenes.SPEED_START:
                return I.Scenes.SPEED_LOOP;
            case I.Scenes.FINISH:
                return I.Scenes.IDLE;
            default:
                return e;
        }
    }
    importDefault() {
        return s
            .e(678503)
            .then(s.t.bind(s, 635489, 19))
            .then((e) => {
                let { default: t } = e;
                return t;
            });
    }
    render() {
        let {
            className: e,
            nextScene: t,
            onScenePlay: s,
            onSceneComplete: n,
            pause: r,
            pauseWhileUnfocused: a,
        } = this.props;
        return (0, l.jsx)(m.t, {
            className: u()(A.AI, e),
            importData: this.importDefault,
            nextScene: r ? "idle" : t,
            sceneSegments: T,
            onScenePlay: s,
            onSceneComplete: n,
            pauseWhileUnfocused: a,
            pause: r,
        });
    }
}
var S =
    (((r = S || {}).NORMAL = "normal"),
    (r.SPEED_START = "speed_start"),
    (r.SPEED_LOOP = "speed_loop"),
    (r.FINISH = "finish"),
    (r.IDLE = "idle"),
    r);
let L = {
    normal: { BEG: 0, END: 600, shouldForcePlayAfter: !0 },
    speed_start: { BEG: 601, END: 636 },
    speed_loop: { BEG: 637, END: 668 },
    finish: { BEG: 669, END: 870 },
    idle: { BEG: 871, END: 878 },
};
class h extends o.PureComponent {
    static Scenes = S;
    static getNextScene(e) {
        switch (e) {
            case h.Scenes.SPEED_START:
                return h.Scenes.SPEED_LOOP;
            case h.Scenes.FINISH:
                return h.Scenes.IDLE;
            default:
                return e;
        }
    }
    importDefault() {
        return s
            .e(119898)
            .then(s.t.bind(s, 262546, 19))
            .then((e) => {
                let { default: t } = e;
                return t;
            });
    }
    render() {
        let {
            className: e,
            nextScene: t,
            onScenePlay: s,
            onSceneComplete: n,
            pause: r,
            pauseWhileUnfocused: a,
        } = this.props;
        return (0, l.jsx)(m.t, {
            className: u()(A.AI, e),
            importData: this.importDefault,
            nextScene: r ? "idle" : t,
            sceneSegments: L,
            onScenePlay: s,
            onSceneComplete: n,
            pauseWhileUnfocused: a,
            pause: r,
        });
    }
}
var f =
    (((a = f || {}).IDLE_ENTRY = "idle_entry"),
    (a.IDLE_LOOP = "idle_loop"),
    (a.BOOST_START = "boost_start"),
    (a.BOOST_LOOP = "boost_loop"),
    (a.BOOST_END = "boost_end"),
    (a.VICTORY = "victory"),
    (a.ERROR = "error"),
    a);
let C = {
    idle_entry: { BEG: 0, END: 50 },
    idle_loop: { BEG: 50, END: 230, shouldForcePlayAfter: !0 },
    boost_start: { BEG: 230, END: 275 },
    boost_loop: { BEG: 275, END: 290 },
    boost_end: { BEG: 386, END: 455 },
    victory: { BEG: 470, END: 525 },
    error: { BEG: 290, END: 375 },
};
class R extends o.PureComponent {
    getStyle(e) {
        let { animation: t } = this.props;
        return {
            transform: [
                {
                    translateX: t.x.interpolate({
                        inputRange: [0, 1],
                        outputRange: e ? ["100%", "0%"] : ["0%", "-100%"],
                    }),
                },
                { translateY: t.y.interpolate({ inputRange: [0, 1], outputRange: ["100%", "0%"] }) },
            ],
        };
    }
    render() {
        let { className: e } = this.props;
        return (0, l.jsxs)("div", {
            className: A.I5,
            children: [
                (0, l.jsx)(E.A.div, { className: e, style: this.getStyle(!1) }),
                (0, l.jsx)(E.A.div, { className: e, style: this.getStyle(!0) }),
            ],
        });
    }
}
let x = Object.freeze({
    IDLE_ENTRY: { toValue: 1, duration: 1500 },
    IDLE_LOOP: { toValue: 1, duration: 6e3, easing: E.A.Easing.linear },
    BOOST_START: { toValue: 0, duration: 2e3, delay: 500 },
    ERROR: { toValue: 1, duration: 1500, delay: 1e3 },
});
class g extends o.PureComponent {
    static Scenes = f;
    static getNextScene(e) {
        switch (e) {
            case g.Scenes.IDLE_ENTRY:
                return g.Scenes.IDLE_LOOP;
            case g.Scenes.BOOST_START:
                return g.Scenes.BOOST_LOOP;
            case g.Scenes.BOOST_END:
                return g.Scenes.VICTORY;
            case g.Scenes.VICTORY:
                return g.Scenes.IDLE_ENTRY;
            case g.Scenes.ERROR:
                return g.Scenes.IDLE_LOOP;
            default:
                return e;
        }
    }
    backgroundAnimation = new E.A.ValueXY({ x: 0, y: 0 });
    foregroundAnimation = new E.A.ValueXY({ x: 0, y: 0 });
    didUnmount = !1;
    componentWillUnmount() {
        this.didUnmount = !0;
    }
    importData() {
        return s
            .e(869421)
            .then(s.t.bind(s, 548375, 19))
            .then((e) => {
                let { default: t } = e;
                return t;
            });
    }
    animateEntry(e) {
        E.A.parallel([
            E.A.timing(this.foregroundAnimation.y, { toValue: e.toValue, duration: e.duration, delay: e.delay || 0 }),
            E.A.timing(this.backgroundAnimation.y, {
                toValue: e.toValue,
                duration: 1.2 * e.duration,
                delay: e.delay || 0,
            }),
        ]).start();
    }
    animateIdleEntry() {
        this.animateEntry(x.IDLE_ENTRY);
    }
    animateError() {
        this.animateEntry(x.ERROR);
    }
    animateIdleLoop() {
        (this.animateIdleLoopBackground(), this.animateIdleLoopForeground());
    }
    animateIdleLoopBackground = () => {
        this.didUnmount ||
            (this.backgroundAnimation.x.setValue(0),
            E.A.timing(this.backgroundAnimation.x, {
                toValue: x.IDLE_LOOP.toValue,
                duration: 1.2 * x.IDLE_LOOP.duration,
                easing: E.A.Easing.linear,
            }).start(this.animateIdleLoopBackground));
    };
    animateIdleLoopForeground = () => {
        this.didUnmount ||
            (this.foregroundAnimation.x.setValue(0),
            E.A.timing(this.foregroundAnimation.x, {
                toValue: x.IDLE_LOOP.toValue,
                duration: x.IDLE_LOOP.duration,
                easing: x.IDLE_LOOP.easing,
            }).start(this.animateIdleLoopForeground));
    };
    animateBoostStart() {
        E.A.parallel([
            E.A.timing(this.foregroundAnimation.y, {
                toValue: x.BOOST_START.toValue,
                duration: x.BOOST_START.duration,
                delay: x.BOOST_START.delay,
            }),
            E.A.timing(this.backgroundAnimation.y, {
                toValue: x.BOOST_START.toValue,
                duration: 1.2 * x.BOOST_START.duration,
                delay: x.BOOST_START.delay,
            }),
        ]).start();
    }
    handleScenePlay = (e) => {
        switch (e) {
            case "idle_entry":
                (this.animateIdleEntry(), this.animateIdleLoop());
                break;
            case "error":
                this.animateError();
                break;
            case "boost_start":
                this.animateBoostStart();
        }
        let { onScenePlay: t } = this.props;
        null != t && t(e);
    };
    render() {
        let { className: e, nextScene: t, pause: s, onSceneComplete: n } = this.props;
        return (0, l.jsxs)("div", {
            className: u()(A.nv, e),
            children: [
                s
                    ? (0, l.jsxs)("div", {
                          className: A.I5,
                          children: [(0, l.jsx)("div", { className: A.RK }), (0, l.jsx)("div", { className: A.aM })],
                      })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)(R, { className: A.RK, animation: this.backgroundAnimation }),
                              (0, l.jsx)(R, { className: A.aM, animation: this.foregroundAnimation }),
                          ],
                      }),
                (0, l.jsx)(m.t, {
                    className: A.AI,
                    importData: this.importData,
                    nextScene: s ? "idle_loop" : t,
                    sceneSegments: C,
                    onScenePlay: this.handleScenePlay,
                    onSceneComplete: n,
                    pauseWhileUnfocused: !1,
                    pause: s,
                }),
            ],
        });
    }
}
var D =
    (((i = D || {}).ENTRY = "entry"),
    (i.IDLE = "idle"),
    (i.STARS = "stars"),
    (i.ERROR = "error"),
    (i.SUCCESS = "success"),
    i);
let y = {
        entry: { BEG: 0, END: 180 },
        idle: { BEG: 180, END: 360, shouldForcePlayAfter: !0 },
        stars: { BEG: 180, END: 360, shouldForcePlayAfter: !0 },
        error: { BEG: 360, END: 540 },
        success: { BEG: 540, END: 778 },
    },
    j = Object.freeze({ WHITE: "#ebf0f7", PINK: "#fa6ef6" }),
    O = [
        { left: 29, top: 100, color: j.WHITE },
        { left: 245, top: 11, color: j.PINK },
        { left: 393, top: 22, color: j.WHITE },
        { left: 74, top: 30, color: j.PINK },
        { left: 188, top: 9, color: j.WHITE },
        { left: 379, top: 97, color: j.PINK },
    ],
    P = Object.freeze({
        SCALE_INITIAL: 0,
        SCALE_MIDDLE: 1,
        SCALE_END: 0,
        ROTATE_INITIAL: 0,
        ROTATE_MIDDLE: 180,
        ROTATE_END: 360,
        DELAY_MIN: 200,
        DELAY_MAX: 500,
        DELAY_STAGGER: 200,
        DURATION_MIDDLE: 400,
        DURATION_END: 250,
        SIZE_MIN: 7,
        SIZE_MAX: 15,
        EASING_MIDDLE: E.A.Easing.bezier(0.3, 0.01, 0, 0.99),
        EASING_END: E.A.Easing.bezier(0, -0.01, 0.99, 0),
    });
function M(e) {
    let { animate: t } = e,
        [s, n] = o.useState(0),
        r = (function (e, t) {
            let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "respect-motion-settings",
                n = arguments.length > 3 ? arguments[3] : void 0,
                r = o.useContext(_.C).reducedMotion.enabled,
                a = t;
            "animate-always" !== s &&
                ("respect-motion-settings" !== s || r) &&
                (a = "function" == typeof t ? (e, s) => ({ ...t(e, s), ...N.W }) : t.map((e) => ({ ...e, ...N.W })));
            let i = "function" == typeof a,
                [l, c, u] = (0, d.useSprings)(e, a, n);
            return i || 4 == arguments.length ? [l, c, u] : l;
        })(
            O.length,
            O.map((e, r) => {
                let a = r > 0 ? P.DELAY_STAGGER * r + Math.random() * (P.DELAY_MAX - P.DELAY_MIN) + P.DELAY_MIN : 0,
                    i = Math.random() * (P.SIZE_MAX - P.SIZE_MIN) + P.SIZE_MIN;
                return {
                    from: {
                        scale: P.SCALE_INITIAL,
                        rotate: P.ROTATE_INITIAL,
                        top: e.top,
                        left: e.left,
                        width: i,
                        height: i,
                    },
                    to: async (e) => {
                        t
                            ? (await e({
                                  scale: P.SCALE_MIDDLE,
                                  rotate: P.ROTATE_MIDDLE,
                                  delay: a,
                                  config: { duration: P.DURATION_MIDDLE, easing: P.EASING_MIDDLE },
                              }),
                              await e({
                                  scale: P.SCALE_END,
                                  rotate: P.ROTATE_END,
                                  config: { duration: P.DURATION_END, easing: P.EASING_END },
                              }),
                              await e({ scale: P.SCALE_INITIAL, rotate: P.ROTATE_INITIAL, immediate: !0 }),
                              r === O.length - 1 && n(s + 1))
                            : await e({ scale: P.SCALE_INITIAL, rotate: P.ROTATE_INITIAL });
                    },
                };
            }),
        );
    return (0, l.jsx)(l.Fragment, {
        children: r.map((e, t) => {
            let s = O[t];
            return (0, l.jsx)(
                d.animated.svg,
                {
                    style: e,
                    className: A.Sw,
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 12.14 12.24",
                    children: (0, l.jsx)("path", {
                        d: "M5.62 10.22l-4 1.9a1.17 1.17 0 01-1.5-.5 1.7 1.7 0 010-1l1.9-4a.91.91 0 000-1l-1.9-4a1.14 1.14 0 01.5-1.5 1.39 1.39 0 01.9 0l4 1.9a.91.91 0 001 0l4-1.9a1.14 1.14 0 011.5.5 1.39 1.39 0 010 .9l-1.9 4a.91.91 0 000 1l1.9 4a1.17 1.17 0 01-.5 1.5 1.7 1.7 0 01-1 0l-4-1.9a1 1 0 00-.9.1z",
                        fill: s.color,
                    }),
                },
                t,
            );
        }),
    });
}
class v extends o.PureComponent {
    static Scenes = D;
    static getNextScene(e) {
        switch (e) {
            case "entry":
            case "error":
            case "success":
                return "idle";
            default:
                return e;
        }
    }
    importData() {
        return s
            .e(945870)
            .then(s.t.bind(s, 738503, 19))
            .then((e) => {
                let { default: t } = e;
                return t;
            });
    }
    render() {
        let {
            className: e,
            nextScene: t,
            pause: s,
            onScenePlay: n,
            onSceneComplete: r,
            pauseWhileUnfocused: a,
        } = this.props;
        return (0, l.jsxs)("div", {
            className: u()(A.JL, e),
            children: [
                (0, l.jsx)(m.t, {
                    className: A.i_,
                    importData: this.importData,
                    nextScene: s ? "idle" : t,
                    sceneSegments: y,
                    onScenePlay: n,
                    onSceneComplete: r,
                    pauseWhileUnfocused: a,
                    pause: s,
                }),
                (0, l.jsx)(M, { animate: !s && "stars" === t }),
            ],
        });
    }
}
