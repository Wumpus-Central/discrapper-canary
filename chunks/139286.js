var i = n(582128),
    r = n(812729),
    c = n.n(r),
    l = n(277057),
    o = n.n(l),
    u = n(613412),
    a = n(73153),
    s = n(964486),
    d = n(734057),
    h = n(309010),
    k = n(967198),
    p = n(129230),
    f = n(149468),
    m = n(686757);
let v = (0, u.trackMaker)({ analyticEventConfigs: p.lG, dispatcher: a.h, TRACK_ACTION_NAME: "TRACK" });
function I(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        { name: i, type: r, properties: c } = e;
    if (e.type === u.ImpressionTypes.MODAL && null == e.name && (0, m.uJ)().some((e) => e._stackContext?.isSlide))
        return;
    n || (0, m.Vm)(e);
    let l = c?.guild_id ?? k.A.getGuildId(),
        o = c?.channel_id ?? h.Ay.getChannelId(l),
        a = (0, p.kk)({
            impression_type: r,
            location: (0, m.g$)(),
            ...(0, f.H$)(l),
            ...(0, f.dI)(d.A.getChannel(o)),
            ...c,
        });
    t ? (0, m.eE)(null, null) : (null != i && null != r && ((0, p.Qe)(i, a), v(i, a)), (0, m.eE)(i, a));
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : { disableTrack: !1, trackOnInitialLoad: !1 },
                n = arguments.length > 2 ? arguments[2] : void 0,
                r = i.useRef(void 0),
                l = i.useRef(void 0),
                u = i.useRef(void 0);
            function a() {
                (u.current?.(), (u.current = void 0));
            }
            function d() {
                let i = !c()(r.current, e);
                i && (r.current = e);
                let s = !c()(l.current, n);
                if ((s && (l.current = n), !i && !s)) return;
                a();
                let d = { ...e, sequenceId: o()("impression_") };
                try {
                    I(d, t.disableTrack, t.omitFromImpressionStack);
                } catch (e) {
                    throw ((0, m.u5)(d), e);
                }
                t.omitFromImpressionStack || (u.current = () => (0, m.u5)(d));
            }
            ((0, s.Ay)(() => {
                t.trackOnInitialLoad && d();
            }),
                i.useEffect(() => {
                    t.trackOnInitialLoad || d();
                }),
                i.useEffect(
                    () => () => {
                        (a(), (r.current = void 0), (l.current = void 0));
                    },
                    [],
                ));
        },
        x: I,
    },
);
