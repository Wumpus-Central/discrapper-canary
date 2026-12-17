s.d(t, { default: () => g });
var a = s(477900),
    i = s(582128),
    n = s(554146),
    r = s(617020),
    l = s(192308),
    c = s(73153),
    u = s(543862),
    d = s(780964),
    o = s(766075),
    N = s(129230),
    _ = s(899847),
    f = s(695515),
    S = s(191627),
    A = s(652215),
    E = s(49999),
    p = s(564382),
    b = s(146587);
let R = "modal",
    C = n.M.PARENTAL_CONSENT_GRACE_WARNING;
function g(e) {
    let { daysRemaining: t, transitionState: n, onClose: g } = e;
    (0, b.useSyncMessages)(p.messagesLoader);
    let k = i.useRef(!1),
        m = i.useCallback(
            () => !k.current && ((k.current = !0), (0, u.uh)(C, { dismissAction: E.i.USER_DISMISS }), !0),
            [],
        );
    i.useEffect(() => {
        (N.default.track(A.HAw.PARENTAL_CONSENT_WARNING_SURFACE_SHOWN, { surface_type: R, days_remaining: t }),
            c.h.dispatch({ type: "PARENTAL_CONSENT_WARNING_MODAL_SHOWN" }));
    }, []);
    let T = i.useCallback(
            () => (
                m() &&
                    N.default.track(A.HAw.PARENTAL_CONSENT_WARNING_SURFACE_DISMISSED, {
                        surface_type: R,
                        days_remaining: t,
                    }),
                g()
            ),
            [t, g, m],
        ),
        h = i.useCallback(() => {
            if (
                (m(),
                g(),
                Object.values(f.A.getLinkedUsers()).some(
                    (e) => e.link_status === S.Ef.PENDING && e.link_type === S.QM.PARENT,
                ))
            ) {
                (_.Ay.selectTab(S.u9.REQUESTS), (0, o.openUserSettings)(d.WebUserSettings.FAMILY_CENTER_PANEL));
                return;
            }
            (0, l.mM)(async () => {
                let { default: e } = await Promise.all([
                    s.e(562255),
                    s.e(776915),
                    s.e(595429),
                    s.e(370432),
                    s.e(170653),
                    s.e(143549),
                    s.e(154630),
                    s.e(525989),
                    s.e(813036),
                    s.e(735611),
                ]).then(s.bind(s, 207049));
                return (t) => (0, a.jsx)(e, { ...t });
            });
        }, [g, m]),
        y = 0 === t,
        I = y ? b.intl.string(p.default.Zo5YZD) : b.intl.formatToPlainString(p.default.b4sYUn, { count: t }),
        P = y ? b.intl.string(p.default.CRZBSY) : b.intl.formatToPlainString(p.default.mQcGGY, { count: t });
    return (0, a.jsx)(r.k, {
        transitionState: n,
        onClose: T,
        size: "md",
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/f476cb6f746195eb40948b6e306ee343417b7b78be15a0e4f7930f8efdb3d0d4.svg",
            aspectRatio: "16/9",
        },
        title: I,
        subtitle: P,
        actions: [
            { variant: "primary", text: b.intl.string(p.default.Kp7sjX), onClick: h },
            { variant: "secondary", text: b.intl.string(p.default.hST5o8), onClick: T },
        ],
    });
}
