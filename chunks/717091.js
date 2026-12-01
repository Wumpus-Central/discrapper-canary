var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.GB = t.strict = t.casual = void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = C),
    (t.createConfiguration = T));
let i = n(r(223255)),
    a = n(r(435798)),
    o = n(r(243039)),
    s = n(r(945921)),
    l = n(r(445772)),
    u = n(r(379694)),
    c = n(r(745259)),
    d = n(r(542835)),
    f = n(r(965392)),
    p = n(r(962251)),
    h = n(r(611143)),
    m = r(550550),
    g = n(r(858081)),
    y = n(r(466344)),
    v = n(r(776998)),
    b = n(r(111051)),
    w = r(329454),
    _ = n(r(629929)),
    E = n(r(861797)),
    x = n(r(104796));
function C(e = !1) {
    let t = T(!1, e);
    return (
        t.parsers.unshift(new g.default()),
        t.parsers.unshift(new y.default()),
        t.parsers.unshift(new s.default()),
        t.parsers.unshift(new b.default()),
        t.parsers.unshift(new E.default()),
        t
    );
}
function T(e = !0, t = !1) {
    return (0, m.includeCommonConfiguration)(
        {
            parsers: [
                new _.default(t),
                new i.default(),
                new a.default(),
                new o.default(),
                new v.default(),
                new l.default(),
                new u.default(),
                new c.default(e),
                new d.default(e),
                new f.default(e),
            ],
            refiners: [new x.default(), new h.default(), new p.default()],
        },
        e,
    );
}
((t.casual = new w.Chrono(C(!1))), (t.strict = new w.Chrono(T(!0, !1))), (t.GB = new w.Chrono(T(!1, !0))));
