let i;
var l = n(31728),
    r = n(272355),
    s = n(869146),
    a = n(734057),
    u = n(186111),
    o = n(334463),
    d = n(495867),
    c = n(309010),
    h = n(967198),
    g = n(977997),
    f = n(646865),
    A = n(933958),
    I = n(969151),
    E = n(594007),
    m = n(227042),
    S = n(652215);
function _(e) {
    let t = e ?? i;
    null != t && o.A.isOpen(t) && l.jD(t);
}
function p(e) {
    let t = e ?? i;
    null != t && o.A.isOpen(t) && l.WU(t);
}
function C() {
    let e = A.Ay.getConnectedActivityLocation(),
        t = null != e ? A.Ay.getSelfEmbeddedActivityForLocation(e) : null,
        n = (0, I.H)(e),
        r = a.A.getChannel(n);
    if (null == t || null == r || !0 === t.renderInFramePool) {
        let e;
        return void (null != (e = i) && o.A.isOpen(e) && (l.VN(e), (i = null)));
    }
    {
        let e = (0, E.A)(t.location.id, t.applicationId);
        return (
            !((0, f.f)() || o.A.isOpen(e)) &&
            (null != i && l.VN(i), l.ho(e, S.o1q.ACTIVITY, { channel: r }), void (i = e))
        );
    }
}
function N() {
    return (0, m.A)({ LayerStore: u.A, PopoutWindowStore: s.A }) ? _() : p();
}
class T extends r.A {
    _initialize() {
        (c.Ay.addChangeListener(C),
            h.A.addChangeListener(C),
            d.A.addChangeListener(C),
            g.A.addChangeListener(C),
            s.A.addChangeListener(C),
            A.Ay.addChangeListener(C),
            u.A.addChangeListener(N));
    }
    _terminate() {
        (c.Ay.removeChangeListener(C),
            h.A.removeChangeListener(C),
            d.A.removeChangeListener(C),
            g.A.removeChangeListener(C),
            s.A.removeChangeListener(C),
            A.Ay.removeChangeListener(C),
            u.A.removeChangeListener(N));
    }
}
let v = new T();
n.d(t, {}, { Ay: v, bK: _, cK: p });
