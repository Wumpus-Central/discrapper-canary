var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
Object.defineProperty(t, "__esModule", { value: !0 });
let i = n(r(806531)),
    a = n(r(84578)),
    o = n(r(472683)),
    s = n(r(586965)),
    l = n(r(736929)),
    u = n(r(867562)),
    c = n(r(370647)),
    d = n(r(65743)),
    f = n(r(174516)),
    h = n(r(827952)),
    p = n(r(173503)),
    m = r(550550),
    g = n(r(196333)),
    y = n(r(166452)),
    v = n(r(637730)),
    b = n(r(173215)),
    _ = n(r(629929)),
    w = n(r(296097)),
    E = n(r(693242)),
    x = n(r(483548)),
    T = n(r(913912)),
    C = n(r(19903)),
    P = n(r(637755));
t.default = class {
    createCasualConfiguration(e = !1) {
        let t = this.createConfiguration(!1, e);
        return (
            t.parsers.push(new g.default()),
            t.parsers.push(new y.default()),
            t.parsers.push(new s.default()),
            t.parsers.push(new b.default()),
            t.parsers.push(new w.default()),
            t.refiners.push(new P.default()),
            t
        );
    }
    createConfiguration(e = !0, t = !1) {
        let r = (0, m.includeCommonConfiguration)(
            {
                parsers: [
                    new _.default(t),
                    new i.default(e),
                    new a.default(),
                    new o.default(t),
                    new v.default(),
                    new u.default(),
                    new c.default(e),
                    new d.default(e),
                    new f.default(e),
                ],
                refiners: [new p.default()],
            },
            e,
        );
        return (
            r.parsers.unshift(new l.default(e)),
            r.refiners.unshift(new x.default()),
            r.refiners.unshift(new E.default()),
            r.refiners.unshift(new T.default()),
            r.refiners.push(new p.default()),
            r.refiners.push(new C.default()),
            r.refiners.push(new h.default()),
            r
        );
    }
};
